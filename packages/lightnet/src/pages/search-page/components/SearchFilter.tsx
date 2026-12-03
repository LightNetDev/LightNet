import SlidersHorizontalIcon from "lucide-react/icons/sliders-horizontal"
import XIcon from "lucide-react/icons/x"
import { useId, useMemo, useRef, useState } from "react"

import { useI18n } from "../../../i18n/react/use-i18n"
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
  setSearchQueryParam,
  TYPE,
} from "../utils/search-query"
import RadioList from "./RadioList"
import SearchInput from "./SearchInput"
import Select from "./Select"

// Filters with up to this many options show them as a list, longer ones use a select.
// Decided on all options, not the available ones, so a filter never switches control.
const MAX_LIST_OPTIONS = 20

interface Props {
  query: SearchQuery
  /** The search index, undefined while loading or if it could not load. */
  items: SearchItem[] | undefined
  /** Number of results, undefined while loading. */
  resultCount: number | undefined
  categories: FilterOption[]
  mediaTypes: FilterOption[]
  languages: FilterOption[]
  languageFilterEnabled: boolean
  typesFilterEnabled: boolean
  categoriesFilterEnabled: boolean
  onClearAll: () => void
}

/**
 * Renders the search input, the filters and the active filter chips.
 * The elements are placed into the grid areas `search`, `filters`
 * and `chips` defined by Search.astro.
 */
export default function SearchFilter({
  query: { search, language, type, category },
  items,
  resultCount,
  categories,
  mediaTypes,
  languages,
  languageFilterEnabled,
  typesFilterEnabled,
  categoriesFilterEnabled,
  onClearAll,
}: Props) {
  const { t } = useI18n()
  // Options only depend on the filters, so typing a search does not rescan the index.
  const availableOptions = useMemo(() => {
    const query = { language, type, category }
    return {
      language: availableFilterOptions(languages, items, query, LANGUAGE),
      type: availableFilterOptions(mediaTypes, items, query, TYPE),
      category: availableFilterOptions(categories, items, query, CATEGORY),
    }
  }, [items, language, type, category, languages, mediaTypes, categories])

  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const filtersId = useId()
  const searchRow = useRef<HTMLDivElement | null>(null)
  // Scrolls after the filters have collapsed, so the search row, the chips
  // and the first results start at the top of the viewport.
  const showResults = () => {
    setFiltersExpanded(false)
    requestAnimationFrame(() =>
      searchRow.current?.scrollIntoView({ block: "start" }),
    )
  }

  const filters: {
    id: Filter
    enabled: boolean
    label: string
    allLabel: string
    options: FilterOption[]
    value: string | undefined
    setValue: (value: string) => void
  }[] = [
    {
      id: LANGUAGE,
      enabled: languageFilterEnabled,
      label: t("ln.language"),
      allLabel: t("ln.search.all-languages"),
      options: languages,
      value: language,
      setValue: (value) => setSearchQueryParam(LANGUAGE, value),
    },
    {
      id: TYPE,
      enabled: typesFilterEnabled,
      label: t("ln.type"),
      allLabel: t("ln.search.all-types"),
      options: mediaTypes,
      value: type,
      setValue: (value) => setSearchQueryParam(TYPE, value),
    },
    {
      id: CATEGORY,
      enabled: categoriesFilterEnabled,
      label: t("ln.category"),
      allLabel: t("ln.search.all-categories"),
      options: categories,
      value: category,
      setValue: (value) => setSearchQueryParam(CATEGORY, value),
    },
  ]
  const enabledFilters = filters.filter(({ enabled }) => enabled)
  const activeFilters = enabledFilters.filter(({ value }) => value)
  const hasFilters = enabledFilters.length > 0

  return (
    <>
      <div
        ref={searchRow}
        // Keeps the row clear of the fixed header (`h-14 sm:h-20`) when scrolled into view.
        // With filters, the sidebar holds the search input in wide layouts.
        className={`flex scroll-mt-16 items-stretch gap-2 px-4 [grid-area:search] sm:scroll-mt-24 md:px-8 ${hasFilters ? "@4xl:hidden" : ""}`}
      >
        <SearchInput
          label={t("ln.search.title")}
          placeholder={t("ln.search.placeholder")}
          value={search}
          className="grow"
        />
        {hasFilters && (
          <button
            type="button"
            aria-expanded={filtersExpanded}
            aria-controls={filtersId}
            onClick={() => setFiltersExpanded((expanded) => !expanded)}
            className="flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-gray-300 bg-white px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 aria-expanded:border-gray-400 aria-expanded:bg-gray-100 @4xl:hidden"
          >
            <SlidersHorizontalIcon size={20} aria-hidden="true" />
            {t("ln.search.filters")}
          </button>
        )}
      </div>

      {hasFilters && (
        <div
          id={filtersId}
          // `top-20` matches the fixed header (`sm:h-20`), where the sidebar
          // already starts, so it stays still while the results scroll.
          className={`mt-3 px-4 [grid-area:filters] @4xl:sticky @4xl:top-20 @4xl:-mt-4 @4xl:block @4xl:self-start @4xl:!pe-12 md:px-8 ${filtersExpanded ? "" : "hidden"}`}
        >
          <div
            // In the sidebar, long filter lists scroll inside this panel. Its
            // spacing is padding, so the scrollbar spans from the header down.
            // -mx-3/px-3 keep focus rings, the set filter highlight, and the wider
            // search input from being clipped by the scroll box.
            // -me-4/pe-4 move the scrollbar into the column gap instead of
            // narrowing the filters.
            // The panel stays 9rem shorter than the space below the header, so
            // its end stays in view while the page title is still above it, and
            // the footer does not push it under the header at the end of the page.
            className="rounded-2xl border border-gray-200 bg-gray-50 p-4 @4xl:-mx-3 @4xl:-me-4 @4xl:max-h-[calc(100dvh_-_14rem)] @4xl:overflow-y-auto @4xl:overscroll-y-contain @4xl:rounded-none @4xl:border-0 @4xl:bg-transparent @4xl:px-3 @4xl:pb-6 @4xl:pe-4 @4xl:pt-6"
          >
            {/*
              "Clear all" is invisible rather than removed, so selecting the first
              filter does not shift the options. Narrow layouts leave it out to
              keep the chip row short; the chips remove filters one by one.
            */}
            <div className="@4xl:mb-6 @4xl:flex @4xl:items-baseline @4xl:justify-between @4xl:gap-4">
              <h2 className="sr-only font-bold text-gray-900 @4xl:not-sr-only">
                {t("ln.search.filters")}
              </h2>
              <button
                type="button"
                onClick={onClearAll}
                className={`hidden rounded-sm text-sm text-gray-600 underline-offset-4 hover:text-gray-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-500 @4xl:block ${activeFilters.length > 0 || search ? "" : "invisible"}`}
              >
                {t("ln.search.clear-filters")}
              </button>
            </div>
            <div // Narrow layouts have taller, tappable options, so groups need a larger gap to read as separate.
              className="grid grid-cols-1 gap-8 @xl:grid-cols-3 @4xl:grid-cols-1 @4xl:gap-6"
            >
              <SearchInput
                label={t("ln.search.title")}
                placeholder={t("ln.search.placeholder")}
                value={search}
                compact
                className="hidden @4xl:block"
              />
              {enabledFilters.map(
                ({ id, label, allLabel, options, value, setValue }) => {
                  const allOption = { id: "", labelText: allLabel }
                  return options.length <= MAX_LIST_OPTIONS ? (
                    <RadioList
                      key={id}
                      label={label}
                      value={value ?? ""}
                      onChange={setValue}
                      allOption={allOption}
                      options={options}
                      showAllLabel={`${t("ln.search.show-all")} (${options.length})`}
                      showLessLabel={t("ln.search.show-less")}
                      availableIds={
                        new Set(["", ...availableOptions[id].map((o) => o.id)])
                      }
                    />
                  ) : (
                    <Select
                      key={id}
                      label={label}
                      value={value ?? ""}
                      onChange={setValue}
                      options={[allOption, ...availableOptions[id]]}
                    />
                  )
                },
              )}
            </div>
            {/*
              Narrow layouts show the filters above the results, so choosing an
              option changes results out of view. This button leads to them.
            */}
            <div className="sticky bottom-0 -mx-4 -mb-4 rounded-b-2xl bg-gray-50 px-4 pb-4 pt-4 @4xl:hidden">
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

      {activeFilters.length > 0 && (
        <ul
          className={`mx-4 mt-4 flex-wrap gap-2 [grid-area:chips] @4xl:hidden md:mx-8 ${filtersExpanded ? "hidden" : "flex"}`}
        >
          {activeFilters.map(({ id, label, options, value, setValue }) => {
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
                  onClick={() => setValue("")}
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
    </>
  )
}
