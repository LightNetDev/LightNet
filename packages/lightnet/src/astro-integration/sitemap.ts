/// <reference path="./sitemap-hooks.d.ts" />
import astroSitemap from "@astrojs/sitemap"
import type { AstroConfig, AstroIntegration } from "astro"

import type { ExtendedLightnetConfig } from "./config"

const collectExcludedRoutes = ({ integrations }: AstroConfig) => {
  const excludedRoutes = new Set<string>()
  for (const { hooks } of integrations) {
    hooks["lightnet:sitemap:setup"]?.({
      excludeRoute: (pattern) => excludedRoutes.add(trimSlashes(pattern)),
    })
  }
  return excludedRoutes
}

const trimSlashes = (pattern: string) => pattern.replace(/^\/+|\/+$/g, "")

export const sitemap = (
  lightnetConfig: ExtendedLightnetConfig,
  astroConfig: AstroConfig,
): AstroIntegration[] => {
  if (
    astroConfig.integrations.some(({ name }) => name === "@astrojs/sitemap")
  ) {
    return []
  }

  if (lightnetConfig.disallowSearchIndexing) {
    return []
  }

  const isTranslatedDetailsPage =
    createTranslatedDetailsPageMatcher(lightnetConfig)
  let excludedRoutePatterns: RegExp[] = []

  return [
    {
      name: "lightnet/sitemap-exclusions",
      hooks: {
        "astro:routes:resolved": ({ routes }) => {
          const excludedRoutes = collectExcludedRoutes(astroConfig)
          excludedRoutePatterns = routes
            .filter(({ pattern }) => excludedRoutes.has(trimSlashes(pattern)))
            .map(({ patternRegex }) => patternRegex)
        },
      },
    },
    astroSitemap({
      filter: (page) => {
        const { pathname } = new URL(page)
        return (
          !isTranslatedDetailsPage(pathname) &&
          !excludedRoutePatterns.some((pattern) => pattern.test(pathname))
        )
      },
      i18n: {
        defaultLocale: lightnetConfig.defaultLocale,
        locales: Object.fromEntries(
          lightnetConfig.locales.map((locale) => [locale, locale]),
        ),
      },
    }),
  ]
}

/**
 * Search engines expect sitemaps to list only canonical URLs, and translated
 * details pages are not canonical.
 */
const createTranslatedDetailsPageMatcher = ({
  defaultLocale,
  locales,
}: ExtendedLightnetConfig) => {
  const translatedLocales = new Set(
    locales.filter((locale) => locale !== defaultLocale),
  )
  return (pathname: string) => {
    const [, locale, media, id, ...rest] = pathname.split("/")
    return (
      translatedLocales.has(locale) &&
      media === "media" &&
      !!id &&
      rest.join("") === ""
    )
  }
}
