import { useCallback, useEffect, useState } from "react"

import {
  readSearchQuery,
  type SearchQuery,
  type SearchQueryParam,
  writeSearchQuery,
} from "../utils/search-query"

export function useSearchQuery(initialLanguage?: string) {
  const [query, setQuery] = useState<SearchQuery>({ language: initialLanguage })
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
