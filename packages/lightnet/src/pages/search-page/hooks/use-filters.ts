import { useMemo } from "react"

import type { SearchItem } from "../api/search-response"
import {
  CATEGORY,
  LANGUAGE,
  type SearchQuery,
  TYPE,
} from "../utils/search-query"
import { type Filter, type FilterItem, matchesFilters } from "./use-search"

export type FilterOption = {
  id: string
  labelText: string
}

export interface FilterField {
  id: Filter
  label: string
  allLabel: string
  /** All options of the filter, alphabetically. */
  options: FilterOption[]
  /** The options that match the text search and the other filters. */
  availableOptions: FilterOption[]
  value: string | undefined
}

const FILTERS = [
  { id: LANGUAGE, label: "ln.language", allLabel: "ln.search.all-languages" },
  { id: TYPE, label: "ln.type", allLabel: "ln.search.all-types" },
  { id: CATEGORY, label: "ln.category", allLabel: "ln.search.all-categories" },
] as const

const values = (item: FilterItem, filter: Filter) =>
  filter === "category" ? (item.categories ?? []) : [item[filter]]

/**
 * Limit the options of a filter to values matching the other filters.
 * The filter's own selection is ignored, so users can still switch it.
 */
export function availableFilterOptions(
  options: FilterOption[],
  items: FilterItem[] | undefined,
  query: SearchQuery,
  filter: Filter,
): FilterOption[] {
  // Keep the original options while loading, or if the index could not load.
  if (!items) {
    return options
  }

  const available = new Set<string>()
  for (const item of items) {
    if (matchesFilters(item, query, filter)) {
      values(item, filter).forEach((value) => available.add(value))
    }
  }

  // Keep the current selection, even when incompatible, so it can be cleared.
  return options.filter(({ id }) => available.has(id) || id === query[filter])
}

/**
 * The filters to show, in display order. Only filters with options
 * in `options` are shown. `searchMatches` are the items matching the
 * text search, so options that would lead to no results are left out.
 */
export function useFilters(
  searchMatches: SearchItem[] | undefined,
  { language, type, category }: SearchQuery,
  options: Partial<Record<Filter, FilterOption[]>>,
  t: (key: string) => string,
): FilterField[] {
  return useMemo(() => {
    const query = { language, type, category }
    return FILTERS.flatMap(({ id, label, allLabel }) => {
      const filterOptions = options[id]
      if (!filterOptions) {
        return []
      }
      return {
        id,
        label: t(label),
        allLabel: t(allLabel),
        options: filterOptions,
        availableOptions: availableFilterOptions(
          filterOptions,
          searchMatches,
          query,
          id,
        ),
        value: query[id],
      }
    })
  }, [searchMatches, language, type, category, options, t])
}
