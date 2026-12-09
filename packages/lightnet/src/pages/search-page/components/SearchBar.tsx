import SlidersHorizontalIcon from "lucide-react/icons/sliders-horizontal"
import XIcon from "lucide-react/icons/x"
import { useId, useRef, useState } from "react"

import { useI18n } from "../../../i18n/react/use-i18n"
import type { FilterField } from "../hooks/use-filters"
import { SEARCH, type SearchQueryParam } from "../utils/search-query"
import FilterControl from "./FilterControl"
import SearchInput from "./SearchInput"

interface Props {
  filters: FilterField[]
  search: string | undefined
  /** Number of results, undefined while loading. */
  resultCount: number | undefined
  onQueryChange: (param: SearchQueryParam, value: string) => void
  className?: string
}

/**
 * The search input for narrow layouts. Filters open in a panel above the
 * results, and set filters show as chips.
 */
export default function SearchBar({
  filters,
  search,
  resultCount,
  onQueryChange,
  className = "",
}: Props) {
  const { t } = useI18n()
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const filtersId = useId()
  const searchRow = useRef<HTMLDivElement | null>(null)
  const activeFilters = filters.filter(({ value }) => value)
  const hasFilters = filters.length > 0

  // Scrolls after the filters have collapsed, so the search row, the chips
  // and the first results start at the top of the viewport.
  const showResults = () => {
    setFiltersExpanded(false)
    requestAnimationFrame(() =>
      searchRow.current?.scrollIntoView({ block: "start" }),
    )
  }

  return (
    <div className={className}>
      <div
        ref={searchRow}
        // Keeps the row clear of the fixed header (`h-14 sm:h-20`) when scrolled into view.
        className="flex scroll-mt-16 items-stretch gap-2 px-4 sm:scroll-mt-24 md:px-8"
      >
        <SearchInput
          label={t("ln.search.title")}
          placeholder={t("ln.search.placeholder")}
          value={search}
          onChange={(value) => onQueryChange(SEARCH, value)}
          className="grow"
        />
        {hasFilters && (
          <button
            type="button"
            aria-expanded={filtersExpanded}
            aria-controls={filtersId}
            onClick={() => setFiltersExpanded((expanded) => !expanded)}
            className="flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-gray-300 bg-white px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 aria-expanded:border-gray-400 aria-expanded:bg-gray-100"
          >
            <SlidersHorizontalIcon size={20} aria-hidden="true" />
            {t("ln.search.filters")}
          </button>
        )}
      </div>

      {hasFilters && (
        <div
          id={filtersId}
          className={`mt-3 px-4 md:px-8 ${filtersExpanded ? "" : "hidden"}`}
        >
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <h2 className="sr-only">{t("ln.search.filters")}</h2>
            <div className="grid grid-cols-1 gap-8 @xl:grid-cols-3">
              {filters.map((filter) => (
                <FilterControl
                  key={filter.id}
                  filter={filter}
                  onChange={(value) => onQueryChange(filter.id, value)}
                />
              ))}
            </div>
            {/*
              The filters sit above the results, so choosing an option changes
              results out of view. This button leads to them.
              The key replaces the footer when the count changes: iOS 26 Safari
              can keep showing the old count in the stuck footer until the page
              scrolls, and a new element is always painted from scratch.
            */}
            <div
              key={resultCount}
              className="sticky bottom-0 -mx-4 -mb-4 rounded-b-2xl bg-gray-50 p-4"
            >
              <button
                type="button"
                onClick={showResults}
                className="flex w-full items-center justify-center rounded-2xl bg-gray-800 px-6 py-3 font-bold text-gray-100 shadow-sm hover:bg-gray-950 hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              >
                {resultCount === undefined
                  ? t("ln.search.results")
                  : `${t("ln.search.results")} (${resultCount})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeFilters.length > 0 && !filtersExpanded && (
        // Chips remove filters one by one, so there is no "Clear all" to keep the row short.
        <ul className="mx-4 mt-4 flex flex-wrap gap-2 md:mx-8">
          {activeFilters.map(({ id, label, options, value }) => {
            // The chip only shows the value, which is clear on its own and keeps
            // chips short on small screens. The label is part of the accessible name.
            // A pressed toggle announces that pressing it removes the filter,
            // without a separate "Remove filter" translation.
            const valueText =
              options.find((option) => option.id === value)?.labelText ?? value
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onQueryChange(id, "")}
                  aria-pressed="true"
                  aria-label={`${label}: ${valueText}`}
                  className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
                >
                  {valueText}
                  <XIcon size={16} className="shrink-0" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
