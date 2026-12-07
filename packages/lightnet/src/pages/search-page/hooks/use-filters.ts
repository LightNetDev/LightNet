import { useMemo } from "react"

import type { SearchItem } from "../api/search-response"
import {
  availableFilterOptions,
  type Filter,
  type FilterOption,
} from "../utils/available-filter-options"
import {
  CATEGORY,
  LANGUAGE,
  type SearchQuery,
  TYPE,
} from "../utils/search-query"

export interface FilterField {
  id: Filter
  label: string
  allLabel: string
  /** All options of the filter, alphabetically. */
  options: FilterOption[]
  /** The options that match the other filters. */
  availableOptions: FilterOption[]
  value: string | undefined
}

const FILTERS = [
  { id: LANGUAGE, label: "ln.language", allLabel: "ln.search.all-languages" },
  { id: TYPE, label: "ln.type", allLabel: "ln.search.all-types" },
  { id: CATEGORY, label: "ln.category", allLabel: "ln.search.all-categories" },
] as const

/**
 * The filters to show, in display order. Only filters with options
 * in `options` are shown.
 */
export function useFilters(
  items: SearchItem[] | undefined,
  { language, type, category }: SearchQuery,
  options: Partial<Record<Filter, FilterOption[]>>,
  t: (key: string) => string,
): FilterField[] {
  // Leaves out the search, so typing a search does not rescan the index.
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
          items,
          query,
          id,
        ),
        value: query[id],
      }
    })
  }, [items, language, type, category, options, t])
}
