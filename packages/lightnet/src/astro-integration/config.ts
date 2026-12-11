import { z } from "astro/zod"

import { isBcp47 } from "../i18n/bcp-47"
import { translationMapSchema } from "../i18n/translation-map-schema"
import { validateLanguages } from "./validators/validate-languages"

const linkSchema = z.object({
  /**
   * Address this should link to.
   * Can either be a path like "/about" or a full
   * url, like "https://your-ministry.com".
   */
  href: z.string(),
  /**
   * Must define a value for the default site locale.
   * Other configured site locales are optional.
   */
  label: translationMapSchema,
  /**
   * If this is set to true the currentLocale will be appended to
   * the href path. Eg. for href="/about"
   * the resolved value will be "/en/about" if the current locale is "en".
   *
   * This option will be ignored if the path is a external url.
   *
   * Default is true.
   */
  requiresLocale: z.boolean().default(true),
})

const bcp47Schema = z.string().refine(isBcp47, {
  message: "Invalid BCP-47 language code",
})

const languageSchema = z
  .object({
    /**
     * BCP-47 code for this language.
     */
    code: bcp47Schema,
    label: translationMapSchema,
    /**
     * Whether this language should be exposed as a site UI language.
     */
    isSiteLanguage: z.boolean().default(false),
    isDefaultSiteLanguage: z.boolean().default(false),
    /**
     * Ordered fallback language codes used when a translation key is missing.
     */
    fallbackLanguages: z.array(bcp47Schema).default([]),
  })
  .transform((language) => ({
    ...language,
    isSiteLanguage: language.isDefaultSiteLanguage || language.isSiteLanguage,
  }))

const absolutePath = (path: string) =>
  `${path.startsWith("/") ? "" : "/"}${path}`

/**
 * Favicon link with standard HTML attributes. The `type` attribute is
 * inferred from the `href` file extension.
 *
 * @see https://en.wikipedia.org/wiki/Favicon
 */
const faviconSchema = z.object({
  /**
   * Reference the favicon. This must be a path to an image in the `public/` directory.
   *
   * @example "/favicon.svg"
   */
  href: z.string().transform(absolutePath),
  rel: z.enum(["icon", "apple-touch-icon"]).default("icon"),
  sizes: z.string().optional(),
})

export const configSchema = z.object({
  title: translationMapSchema,
  languages: z.array(languageSchema).min(1).superRefine(validateLanguages),
  favicon: faviconSchema.array().optional(),
  /**
   * Set to true to add a `noindex` robots meta tag, so search engines leave
   * every page of this media library out of their results.
   */
  disallowSearchIndexing: z.boolean().optional(),
  /**
   * Disable Open Graph image generation and use media cover images for
   * Open Graph and Twitter previews instead. Generation is enabled by default.
   */
  disableOpenGraphImages: z.boolean().default(false),
  /**
   * Link to manifest file within public/ folder
   */
  manifest: z.string().transform(absolutePath).optional(),
  /**
   * Logo to be used for the header.
   */
  logo: z
    .object({
      /**
       * Path to a logo based in the /src/assets folder.
       * We recommend a size of at least 150x150px. The logo
       * will be optimized for performance.
       *
       * @example "/src/assets/your-logo.png"
       */
      src: z.string(),
      /**
       * Alt attribute to add for screen reader etc.
       * Must define a value for the default site locale.
       * Other configured site locales are optional.
       */
      alt: translationMapSchema.optional(),
      /**
       * Size in px to use for the logo on the header bar.
       * The size will be applied to the shorter side of your logo image.
       *
       * Default is 28 px.
       */
      size: z.number().default(28),
      /**
       * Do not show the site title next to the logo.
       * Set this to `true` if your logo already contains the title.
       */
      replacesTitle: z.boolean().default(false),
    })
    .optional(),
  mainMenu: z.array(linkSchema).min(1).optional(),
  /**
   * Domain names to treat as internal, so links to them skip external-link
   * handling. Domains are matched exactly; wildcard and regex patterns are not
   * supported.
   */
  internalDomains: z.array(z.string()).default([]),
  /**
   * Path to an Astro component to be added into the HTML head element of all pages.
   * For example use this if you need to add an analytics script to every page.
   *
   * @deprecated Use `inject.head` instead.
   *
   * @example "./src/components/MyHeadTag.astro"
   */
  headComponent: z.string().optional(),
  /**
   * Inject custom components into designated locations on all pages.
   */
  inject: z
    .object({
      /**
       * Path to an Astro component to add inside the HTML head element.
       *
       * @example "./src/components/MyHeadTag.astro"
       */
      head: z.string().optional(),
    })
    .optional(),
  /**
   * Enable displaying a “Powered by LightNet” link in your site’s footer.
   */
  credits: z.boolean().default(false),
  /**
   * Optional localized text to display in your site's footer.
   *
   * Use `{{year}}` to render the current calendar year.
   *
   * @example { en: "Copyright {{year}} LightNet" }
   */
  footerText: translationMapSchema.optional(),
  footerLinks: z.array(linkSchema).optional(),
  /**
   * Path to an Astro component to be added at the bottom of all pages.
   *
   * @deprecated Use `override.footer` instead.
   *
   * @example "./src/components/MyFooter.astro"
   */
  footerComponent: z.string().optional(),
  /**
   * Replace built-in components with custom components.
   */
  override: z
    .object({
      /**
       * Path to an Astro component to replace the footer on all pages.
       *
       * @example "./src/components/MyFooter.astro"
       */
      footer: z.string().optional(),
    })
    .optional(),
  searchPage: z
    .object({
      /**
       * Set this to true, to initially filter search results by current site language.
       * The filter will only be set when there is any media item in the site language.
       */
      filterByLocale: z.boolean().default(false),
      /**
       * Set this to true, to remove the search magnifier icon from the header bar.
       */
      hideHeaderSearchIcon: z.boolean().default(false),
    })
    .optional(),
  /**
   * Experimental features. Subject to change with any release.
   */
  experimental: z.object({}).optional(),
})

export const extendedConfigSchema = configSchema.transform((parsedConfig) => {
  const { headComponent, footerComponent, ...config } = parsedConfig
  const locales = config.languages
    .filter((language) => language.isSiteLanguage)
    .map((language) => language.code)
  const defaultLocale =
    config.languages.find((language) => language.isDefaultSiteLanguage)?.code ??
    ""
  return {
    ...config,
    inject: {
      ...config.inject,
      head: config.inject?.head ?? headComponent,
    },
    override: {
      ...config.override,
      footer: config.override?.footer ?? footerComponent,
    },
    locales,
    defaultLocale,
  }
})

export type Link = z.input<typeof linkSchema>
export type Language = z.input<typeof languageSchema>

export type LightnetConfig = z.input<typeof configSchema>
export type ExtendedLightnetConfig = z.output<typeof extendedConfigSchema>
