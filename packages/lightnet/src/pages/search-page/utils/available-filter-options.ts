import type { SearchItem } from "../api/search-response"
import type { SearchQuery } from "./search-query"

export type FilterOption = {
  id: string
  labelText: string
  /** Number of media items using this option. Used to rank listed options. */
  itemCount?: number
}
export type Filter = "language" | "type" | "category"
type FilterItem = Pick<SearchItem, "language" | "type" | "categories">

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
  if (!items) return options

  const available = new Set<string>()
  for (const item of items) {
    if (matchesFilters(item, query, filter)) {
      values(item, filter).forEach((value) => available.add(value))
    }
  }

  // Keep the current selection, even when incompatible, so it can be cleared.
  return options.filter(({ id }) => available.has(id) || id === query[filter])
}
