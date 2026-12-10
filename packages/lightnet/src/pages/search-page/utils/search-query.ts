/**
 * An empty string means the user cleared the value, undefined that it was
 * never set. E.g. a default language filter must not override the user's
 * choice of "All languages".
 */
export type SearchQuery = {
  search?: string
  category?: string
  language?: string
  type?: string
}

// URL search parameter names
export const SEARCH = "search"
export const LANGUAGE = "language"
export const TYPE = "type"
export const CATEGORY = "category"

export type SearchQueryParam =
  typeof SEARCH | typeof LANGUAGE | typeof TYPE | typeof CATEGORY

const PARAMS = [SEARCH, LANGUAGE, TYPE, CATEGORY] as const

export function readSearchQuery(): SearchQuery {
  const searchParams = new URLSearchParams(window.location.search)
  return Object.fromEntries(
    PARAMS.map((param) => [param, searchParams.get(param) ?? undefined]),
  )
}

/**
 * Keeps the query in the url, so it can be shared and survives a reload.
 * Replaces the history entry, so the back button leaves the search page
 * instead of stepping through every change.
 */
export function writeSearchQuery(query: SearchQuery) {
  const url = new URL(window.location.href)
  for (const param of PARAMS) {
    const value = query[param]
    if (value === undefined) {
      url.searchParams.delete(param)
    } else {
      url.searchParams.set(param, value)
    }
  }
  if (url.href !== window.location.href) {
    history.replaceState({ ...history.state }, "", url)
  }
}
