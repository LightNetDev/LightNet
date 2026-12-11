import astroSitemap from "@astrojs/sitemap"
import type { AstroConfig, AstroIntegration } from "astro"

import type { ExtendedLightnetConfig } from "./config"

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
  let adminRoutePatterns: RegExp[] = []

  return [
    {
      name: "lightnet/sitemap-exclusions",
      hooks: {
        "astro:routes:resolved": ({ routes }) => {
          // Astro resolves the package entrypoint to its source file, including
          // workspace paths when the admin package is linked locally.
          adminRoutePatterns = routes
            .filter(({ entrypoint }) =>
              /(?:^|\/)sveltia-admin\/src\/Admin\.astro$/.test(entrypoint),
            )
            .map(({ patternRegex }) => patternRegex)
        },
      },
    },
    astroSitemap({
      filter: (page) => {
        const { pathname } = new URL(page)
        return (
          !isTranslatedDetailsPage(pathname) &&
          !adminRoutePatterns.some((pattern) => pattern.test(pathname))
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
