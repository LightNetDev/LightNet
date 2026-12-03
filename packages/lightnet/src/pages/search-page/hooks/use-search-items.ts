import { useEffect, useState } from "react"

import type { SearchItem, SearchResponse } from "../api/search-response"

const SEARCH_API_PATH = "/api/internal/search.json"

// Cached per page load (until it fails), so remounting the island does not fetch the index again.
let request: Promise<SearchItem[]> | undefined

/**
 * Load the search index. `items` stays undefined while
 * loading or when the index could not be loaded.
 */
export function useSearchItems() {
  const [items, setItems] = useState<SearchItem[]>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    request ??= fetch(SEARCH_API_PATH).then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Was not able to load search results from ${SEARCH_API_PATH}.`,
        )
      }
      const { items }: SearchResponse = await response.json()
      return items
    })
    // Forget a failed request so the next mount tries again.
    request.catch(() => {
      request = undefined
    })
    request
      .then((items) => active && setItems(items))
      .catch((error) => console.error(error))
      .finally(() => active && setIsLoading(false))
    return () => {
      active = false
    }
  }, [])

  return { items, isLoading }
}
