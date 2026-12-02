import { useEffect, useState } from "react"

import {
  getSearchQueryParam,
  type SearchQueryParam,
  setSearchQueryParam,
  UPDATE_QUERY_EVENT,
} from "../utils/search-query"

export function useSearchQueryParam(
  paramName: SearchQueryParam,
  initialValue?: string,
) {
  const [state, updateState] = useState(initialValue)
  const updateParam = (value: string) => {
    setSearchQueryParam(paramName, value)
    updateState(value)
  }
  // sync with url query param
  useEffect(() => {
    // Other islands can change the url too, e.g. "Clear all" in the results.
    const syncState = () => {
      const value = getSearchQueryParam(paramName)
      if (value !== undefined) {
        updateState(value)
      }
    }
    document.addEventListener(UPDATE_QUERY_EVENT, syncState)
    // if there is already a parameter set on the url
    // override the initial state
    if (getSearchQueryParam(paramName) !== undefined) {
      syncState()
    } else if (initialValue !== undefined) {
      setSearchQueryParam(paramName, initialValue)
    }
    return () => document.removeEventListener(UPDATE_QUERY_EVENT, syncState)
  }, [])
  return [state, updateParam] as const
}
