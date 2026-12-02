import Fuse from "fuse.js"
import { useMemo } from "react"

import type { SearchItem } from "../api/search-response"
import { matchesFilters } from "../utils/available-filter-options"
import type { SearchQuery } from "../utils/search-query"

type Labels = Record<string, { labelText: string }>

interface Context {
  categories: Labels
  mediaTypes: Labels
  languages: Labels
}

const SEARCH_KEYS = [
  { name: "title", weight: 3 },
  { name: "authors", weight: 2 },
  { name: "translatedCategories", weight: 2 },
  { name: "translatedType", weight: 2 },
  { name: "translatedLanguage", weight: 2 },
  { name: "description", weight: 1 },
  { name: "id", weight: 1 },
]

/**
 * Returns the items matching the query. Fuse only ranks the text search.
 * The filters are exact and applied afterwards, so changing a filter
 * does not rerun the text search.
 */
export function useSearch(
  items: SearchItem[] | undefined,
  { search, language, type, category }: SearchQuery,
  { categories, mediaTypes, languages }: Context,
): SearchItem[] {
  const fuse = useMemo(() => {
    if (!items) {
      return undefined
    }
    const enrichedItems = items.map((item) => ({
      ...item,
      translatedCategories: item.categories?.map(
        (categoryId) => categories[categoryId]?.labelText,
      ),
      translatedType: mediaTypes[item.type].labelText,
      translatedLanguage: languages[item.language].labelText,
    }))
    return new Fuse(enrichedItems, {
      keys: SEARCH_KEYS,
      useExtendedSearch: true,
      threshold: 0.3,
      ignoreLocation: true,
    })
  }, [items, categories, mediaTypes, languages])

  const searchMatches = useMemo(() => {
    if (!fuse || !search) {
      return items ?? []
    }
    return fuse
      .search({ $or: SEARCH_KEYS.map(({ name }) => ({ [name]: search })) })
      .map(({ item }) => item)
  }, [items, fuse, search])

  return useMemo(
    () =>
      searchMatches.filter((item) =>
        matchesFilters(item, { language, type, category }),
      ),
    [searchMatches, language, type, category],
  )
}
