import type { Env } from "./env"

const exampleAllowedOrigin = "https://example.com"

const parseAllowedOrigins = (allowedOrigins?: string) =>
  (allowedOrigins ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => (origin.includes("://") ? origin : `https://${origin}`))

const isCanonicalHttpsOrigin = (origin: string) => {
  try {
    const url = new URL(origin)
    return (
      url.protocol === "https:" &&
      !url.hostname.includes("*") &&
      !url.username &&
      !url.password &&
      origin === url.origin
    )
  } catch {
    return false
  }
}

export const getAllowedOrigins = (allowedOrigins?: string) => {
  const origins = parseAllowedOrigins(allowedOrigins)
  return origins.every(isCanonicalHttpsOrigin) ? origins : []
}

export const hasConfiguredAllowedOrigins = (allowedOrigins?: string) => {
  const origins = getAllowedOrigins(allowedOrigins)
  return (
    origins.length > 0 &&
    !origins.some((origin) => origin === exampleAllowedOrigin)
  )
}

export const isAllowedSiteId = (
  siteId: string | undefined,
  allowedOrigins?: string,
) => {
  if (!siteId) {
    return false
  }

  return getAllowedOrigins(allowedOrigins).some(
    (origin) => new URL(origin).hostname === siteId,
  )
}

export const withDefaultAllowedOrigins = (request: Request, env: Env): Env =>
  env.ALLOWED_ORIGINS?.trim()
    ? env
    : { ...env, ALLOWED_ORIGINS: new URL(request.url).origin }
