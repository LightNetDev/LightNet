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
  options: FilterOption[]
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

export function availableFilterOptions(
  options: FilterOption[],
  items: FilterItem[] | undefined,
  query: SearchQuery,
  filter: Filter,
): FilterOption[] {
  if (!items) {
    return options
  }

  const available = new Set<string>()
  for (const item of items) {
    if (matchesFilters(item, query, filter)) {
      values(item, filter).forEach((value) => available.add(value))
    }
  }

  return options.filter(({ id }) => available.has(id) || id === query[filter])
}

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
