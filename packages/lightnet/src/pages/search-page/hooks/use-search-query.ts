import { useEffect, useState } from "react"

import {
  getSearchQueryParam,
  LANGUAGE,
  observeSearchQuery,
  type SearchQuery,
  setSearchQueryParam,
} from "../utils/search-query"

/**
 * The search query from the url. Change it with `setSearchQueryParam`.
 * `initialLanguage` only applies while the url has no language,
 * so it never overrides a user's choice, not even "All languages".
 */
export function useSearchQuery(initialLanguage?: string) {
  const [query, setQuery] = useState<SearchQuery>({ language: initialLanguage })
  useEffect(() => {
    if (initialLanguage && getSearchQueryParam(LANGUAGE) === undefined) {
      setSearchQueryParam(LANGUAGE, initialLanguage)
    }
    return observeSearchQuery(setQuery)
  }, [initialLanguage])
  return query
}
