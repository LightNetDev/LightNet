import { useEffect, useState } from "react"

import {
  SEARCH_INDEX_PATH,
  type SearchItem,
  type SearchResponse,
} from "../api/search-response"

let pageLoadSearchItemsCache: Promise<SearchItem[]> | undefined

function loadSearchItemsOncePerPageLoad() {
  pageLoadSearchItemsCache ??= fetchSearchItems()
  pageLoadSearchItemsCache.catch(clearSearchItemsCache)
  return pageLoadSearchItemsCache
}

function clearSearchItemsCache() {
  pageLoadSearchItemsCache = undefined
}

async function fetchSearchItems() {
  const response = await fetch(SEARCH_INDEX_PATH)
  if (!response.ok) {
    throw new Error(
      `Was not able to load search results from ${SEARCH_INDEX_PATH}.`,
    )
  }
  const { items }: SearchResponse = await response.json()
  return items
}

export function useSearchItems() {
  const [items, setItems] = useState<SearchItem[]>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    loadSearchItemsOncePerPageLoad()
      .then((items) => active && setItems(items))
      .catch((error) => console.error(error))
      .finally(() => active && setIsLoading(false))
    return () => {
      active = false
    }
  }, [])

  return { items, isLoading }
}
