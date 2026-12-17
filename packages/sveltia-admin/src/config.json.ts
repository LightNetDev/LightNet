import type { APIRoute } from "astro"
import { AstroError } from "astro/errors"
import config from "virtual:lightnet/config"
import adminConfig from "virtual:lightnet/sveltiaAdminConfig"

import { createConfig } from "./sveltia.config"

export const GET: APIRoute = () => {
  assertSummaryLocaleIsSiteLanguage()
  return new Response(JSON.stringify(createConfig()))
}

const assertSummaryLocaleIsSiteLanguage = () => {
  const { summaryLocale } = adminConfig.experimental
  if (summaryLocale && !config.locales.includes(summaryLocale)) {
    throw new AstroError(
      "Invalid summaryLocale",
      `summaryLocale must match one of your site languages: ${JSON.stringify(config.locales)}.`,
    )
  }
}
