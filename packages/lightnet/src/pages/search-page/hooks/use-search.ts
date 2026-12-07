import Fuse from "fuse.js"
import { useMemo } from "react"

import type { SearchItem } from "../api/search-response"
import type { SearchQuery } from "../utils/search-query"

export type Filter = "language" | "type" | "category"
export type FilterItem = Pick<SearchItem, "language" | "type" | "categories">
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

const FILTERS: Filter[] = ["language", "type", "category"]

const matches = (item: FilterItem, filter: Filter, value: string) =>
  filter === "category"
    ? !!item.categories?.includes(value)
    : item[filter] === value

/** Whether the item matches every filter set in the query, except `ignored`. */
export const matchesFilters = (
  item: FilterItem,
  query: SearchQuery,
  ignored?: Filter,
) =>
  FILTERS.every((filter) => {
    const value = query[filter]
    return filter === ignored || !value || matches(item, filter, value)
  })

/**
 * Splits the search into terms, keeping quoted phrases together. Every term
 * must match, each in any field, so a search can combine an author with a
 * title word. A quoted phrase has to match within one field.
 */
const searchTerms = (search: string) => search.match(/"[^"]*"|\S+/g) ?? []

/** Returns a text search over the items, ranked by relevance. */
export function createTextSearch(
  items: SearchItem[],
  { categories, mediaTypes, languages }: Context,
) {
  const enrichedItems = items.map((item) => ({
    ...item,
    translatedCategories: item.categories?.map(
      (categoryId) => categories[categoryId]?.labelText,
    ),
    translatedType: mediaTypes[item.type].labelText,
    translatedLanguage: languages[item.language].labelText,
  }))
  // Extended search makes Fuse group quoted phrases instead of splitting them.
  const fuse = new Fuse(enrichedItems, {
    keys: SEARCH_KEYS,
    useExtendedSearch: true,
    threshold: 0.3,
    ignoreLocation: true,
  })
  return (search: string): SearchItem[] => {
    const terms = searchTerms(search)
    if (!terms.length) {
      return items
    }
    return fuse
      .search({
        $and: terms.map((term) => ({
          $or: SEARCH_KEYS.map(({ name }) => ({ [name]: term })),
        })),
      })
      .map(({ item }) => item)
  }
}

/**
 * Returns the items matching the query, and the items matching only its text
 * search. Fuse only ranks the text search. The filters are exact and applied
 * afterwards, so changing a filter does not rerun the text search.
 */
export function useSearch(
  items: SearchItem[] | undefined,
  { search, language, type, category }: SearchQuery,
  context: Context,
): { results: SearchItem[]; searchMatches: SearchItem[] | undefined } {
  const textSearch = useMemo(
    () => items && createTextSearch(items, context),
    [items, context],
  )

  const searchMatches = useMemo(
    () => textSearch?.(search ?? ""),
    [textSearch, search],
  )

  const results = useMemo(
    () =>
      (searchMatches ?? []).filter((item) =>
        matchesFilters(item, { language, type, category }),
      ),
    [searchMatches, language, type, category],
  )

  return { results, searchMatches }
}
