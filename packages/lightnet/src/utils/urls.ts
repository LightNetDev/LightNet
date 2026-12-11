const looksLikeHost = (value: string) =>
  /^(localhost(?::\d+)?|[^/\s]+\.[^/\s]+)(?:[/?#]|$)/.test(value)

export function parseUrl(url: string) {
  try {
    return new URL(url)
  } catch {
    if (looksLikeHost(url)) {
      return new URL(`https://${url}`)
    }

    return null
  }
}

export function isAbsoluteUrl(url: string) {
  return !!parseUrl(url)
}
