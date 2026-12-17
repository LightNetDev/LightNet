import { useCallback, useEffect, useState } from "react"

import {
  CLEARED,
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
    const languageNeverSet = urlQuery.language === undefined
    setQuery(
      languageNeverSet ? { ...urlQuery, language: initialLanguage } : urlQuery,
    )
    setHasReadUrl(true)
  }, [initialLanguage])

  useEffect(() => {
    if (hasReadUrl) {
      writeSearchQuery(query)
    }
  }, [query, hasReadUrl])

  const setParam = useCallback((param: SearchQueryParam, value: string) => {
    setQuery((query) =>
      (query[param] ?? CLEARED) === value
        ? query
        : { ...query, [param]: value },
    )
  }, [])

  const clearAll = useCallback(() => {
    setQuery((query) =>
      Object.fromEntries(
        Object.entries(query).map(([param, value]) => [
          param,
          value === undefined ? undefined : CLEARED,
        ]),
      ),
    )
  }, [])

  return { query, setParam, clearAll }
}
