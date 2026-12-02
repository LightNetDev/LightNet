import { useEffect, useState } from "react"

import type { SearchItem } from "../api/search-response"
import { loadSearchItems } from "../utils/load-search-items"

/**
 * Load the search index. `items` stays undefined while
 * loading or when the index could not be loaded.
 */
export function useSearchItems() {
  const [items, setItems] = useState<SearchItem[]>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    loadSearchItems()
      .then((items) => active && setItems(items))
      .catch((error) => console.error(error))
      .finally(() => active && setIsLoading(false))
    return () => {
      active = false
    }
  }, [])

  return { items, isLoading }
}
