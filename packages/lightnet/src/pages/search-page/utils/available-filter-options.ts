import type { SearchItem } from "../api/search-response"
import type { SearchQuery } from "./search-query"

export type FilterOption = { id: string; labelText: string }
export type Filter = "language" | "type" | "category"
type FilterItem = Pick<SearchItem, "language" | "type" | "categories">

const fields: Record<
  Filter,
  {
    matches: (item: FilterItem, value: string) => boolean
    values: (item: FilterItem) => string[]
  }
> = {
  language: {
    matches: (item, value) => item.language === value,
    values: (item) => [item.language],
  },
  type: {
    matches: (item, value) => item.type === value,
    values: (item) => [item.type],
  },
  category: {
    matches: (item, value) => !!item.categories?.includes(value),
    values: (item) => item.categories ?? [],
  },
}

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
  if (!items) return options

  const otherFilters = (Object.keys(fields) as Filter[]).filter(
    (other) => other !== filter && query[other],
  )
  const available = new Set<string>()
  for (const item of items) {
    if (
      otherFilters.every((other) => fields[other].matches(item, query[other]!))
    ) {
      fields[filter].values(item).forEach((value) => available.add(value))
    }
  }

  // Keep the current selection, even when incompatible, so it can be cleared.
  return options.filter(({ id }) => available.has(id) || id === query[filter])
}
