import { useCallback, useEffect, useState } from "react"

import {
  readSearchQuery,
  type SearchQuery,
  type SearchQueryParam,
  writeSearchQuery,
} from "../utils/search-query"

/**
 * The search query, kept in sync with the url.
 * `initialLanguage` only applies while the url has no language,
 * so it never overrides a user's choice, not even "All languages".
 */
export function useSearchQuery(initialLanguage?: string) {
  const [query, setQuery] = useState<SearchQuery>({ language: initialLanguage })
  // The server cannot see the url, so it is read after hydration. Writing
  // waits for it, so the server's query does not replace the url's.
  const [hasReadUrl, setHasReadUrl] = useState(false)

  useEffect(() => {
    const urlQuery = readSearchQuery()
    setQuery({ ...urlQuery, language: urlQuery.language ?? initialLanguage })
    setHasReadUrl(true)
  }, [initialLanguage])

  useEffect(() => {
    if (hasReadUrl) {
      writeSearchQuery(query)
    }
  }, [query, hasReadUrl])

  /** Use an empty string to clear a value. */
  const setParam = useCallback((param: SearchQueryParam, value: string) => {
    // An unset value counts as empty, so clearing it keeps it out of the url.
    setQuery((query) =>
      (query[param] ?? "") === value ? query : { ...query, [param]: value },
    )
  }, [])

  const clearAll = useCallback(() => {
    setQuery((query) =>
      Object.fromEntries(
        Object.entries(query).map(([param, value]) => [
          param,
          value === undefined ? undefined : "",
        ]),
      ),
    )
  }, [])

  return { query, setParam, clearAll }
}
