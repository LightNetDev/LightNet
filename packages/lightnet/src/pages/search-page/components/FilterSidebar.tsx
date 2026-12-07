import { useI18n } from "../../../i18n/react/use-i18n"
import type { FilterField } from "../hooks/use-filters"
import { SEARCH, type SearchQueryParam } from "../utils/search-query"
import FilterControl from "./FilterControl"
import SearchInput from "./SearchInput"

interface Props {
  filters: FilterField[]
  search: string | undefined
  onQueryChange: (param: SearchQueryParam, value: string) => void
  onClearAll: () => void
  className?: string
}

/**
 * The search input and filters for wide layouts, in a sidebar that sticks
 * next to the results.
 */
export default function FilterSidebar({
  filters,
  search,
  onQueryChange,
  onClearAll,
  className = "",
}: Props) {
  const { t } = useI18n()
  const hasQuery = !!search || filters.some(({ value }) => value)

  return (
    <div
      // `top-20` matches the fixed header (`sm:h-20`), where the sidebar
      // already starts, so it stays still while the results scroll.
      className={`sticky top-20 -mt-4 self-start pe-12 ps-8 ${className}`}
    >
      <div
        // Long filter lists scroll inside this panel. Its spacing is padding,
        // so the scrollbar spans from the header down.
        // -mx-3/px-3 keep focus rings, the set filter highlight, and the wider
        // search input from being clipped by the scroll box.
        // -me-4/pe-4 move the scrollbar into the column gap instead of
        // narrowing the filters.
        // The panel stays 9rem shorter than the space below the header, so
        // its end stays in view while the page title is still above it, and
        // the footer does not push it under the header at the end of the page.
        className="-mx-3 -me-4 max-h-[calc(100dvh_-_14rem)] overflow-y-auto overscroll-y-contain px-3 pb-6 pe-4 pt-6"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-bold text-gray-900">{t("ln.search.filters")}</h2>
          {/* Invisible rather than removed, so setting the first filter does not shift the options. */}
          <button
            type="button"
            onClick={onClearAll}
            className={`rounded-sm text-sm text-gray-600 underline-offset-4 hover:text-gray-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-500 ${hasQuery ? "" : "invisible"}`}
          >
            {t("ln.search.clear-filters")}
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6">
          <SearchInput
            label={t("ln.search.title")}
            placeholder={t("ln.search.placeholder")}
            value={search}
            onChange={(value) => onQueryChange(SEARCH, value)}
            compact
          />
          {filters.map((filter) => (
            <FilterControl
              key={filter.id}
              filter={filter}
              onChange={(value) => onQueryChange(filter.id, value)}
              compact
            />
          ))}
        </div>
      </div>
    </div>
  )
}
