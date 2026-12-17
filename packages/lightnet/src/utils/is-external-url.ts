import config from "virtual:lightnet/config"

import { parseUrl } from "./urls"

export function isExternalUrl(url: string) {
  const parsedUrl = parseUrl(url)
  if (!parsedUrl) {
    return false
  }

  if (config.internalDomains.includes(parsedUrl.hostname)) {
    return false
  }

  const { SITE: site } = import.meta.env
  if (!site) {
    return true
  }

  const parsedSiteUrl = parseUrl(site)
  if (!parsedSiteUrl) {
    return true
  }

  return !parsedUrl.href.startsWith(parsedSiteUrl.href)
}
