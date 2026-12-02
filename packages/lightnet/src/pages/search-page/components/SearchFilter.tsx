import SearchIcon from "lucide-react/icons/search"
import SlidersHorizontalIcon from "lucide-react/icons/sliders-horizontal"
import XIcon from "lucide-react/icons/x"
import { useId, useMemo, useRef, useState } from "react"

import { createI18n, type I18nConfig } from "../../../i18n/react/i18n-context"
import { useDebounce } from "../hooks/use-debounce"
import { useSearch } from "../hooks/use-search"
import { useSearchItems } from "../hooks/use-search-items"
import { useSearchQueryParam } from "../hooks/use-search-query-param"
import {
  availableFilterOptions,
  type Filter,
  type FilterOption,
} from "../utils/available-filter-options"
import { CATEGORY, LANGUAGE, SEARCH, TYPE } from "../utils/search-query"
import RadioList from "./RadioList"
import Select from "./Select"

// Filters with up to this many options show them as a list, longer ones use a select.
// Decided on all options, not the available ones, so a filter never switches control.
const MAX_LIST_OPTIONS = 20

interface Props {
  categories: FilterOption[]
  mediaTypes: FilterOption[]
  languages: FilterOption[]
  i18nConfig: I18nConfig
  languageFilterEnabled: boolean
  typesFilterEnabled: boolean
  categoriesFilterEnabled: boolean
  initialLanguage?: string
}

/**
 * Renders the search input, the filters and the active filter chips.
 * The elements are placed into the grid areas `search`, `filters`
 * and `chips` defined by Search.astro.
 */
export default function SearchFilter({
  categories,
  mediaTypes,
  languages,
  i18nConfig,
  languageFilterEnabled,
  typesFilterEnabled,
  categoriesFilterEnabled,
  initialLanguage,
}: Props) {
  const { t } = createI18n(i18nConfig)
  const [search, setSearch] = useSearchQueryParam(SEARCH)
  const [language, setLanguage] = useSearchQueryParam(LANGUAGE, initialLanguage)
  const [type, setType] = useSearchQueryParam(TYPE)
  const [category, setCategory] = useSearchQueryParam(CATEGORY)
  const { items } = useSearchItems()
  // Options only depend on the filters, so typing a search does not rescan the index.
  const availableOptions = useMemo(() => {
    const query = { language, type, category }
    return {
      language: availableFilterOptions(languages, items, query, LANGUAGE),
      type: availableFilterOptions(mediaTypes, items, query, TYPE),
      category: availableFilterOptions(categories, items, query, CATEGORY),
    }
  }, [items, language, type, category, languages, mediaTypes, categories])

  // The result count on the "Show results" button matches the result list.
  const searchContext = useMemo(() => {
    const labels = (options: FilterOption[]) =>
      Object.fromEntries(options.map(({ id, labelText }) => [id, labelText]))
    const labelObjects = (options: FilterOption[]) =>
      Object.fromEntries(
        options.map(({ id, labelText }) => [id, { labelText }]),
      )
    return {
      categories: labels(categories),
      mediaTypes: labelObjects(mediaTypes),
      languages: labelObjects(languages),
    }
  }, [categories, mediaTypes, languages])
  const { results, isLoading } = useSearch(searchContext)

  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const filtersId = useId()
  const searchRow = useRef<HTMLDivElement | null>(null)
  // Closes the filters and brings the search row, the chips
  // and the first results to the top of the viewport.
  const showResults = () => {
    setFiltersExpanded(false)
    requestAnimationFrame(() =>
      searchRow.current?.scrollIntoView({ block: "start" }),
    )
  }
  const searchInput = useRef<HTMLInputElement | null>(null)
  const debouncedSetSearch = useDebounce((value: string) => {
    setSearch(value)
  }, 300)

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
      setValue: setLanguage,
    },
    {
      id: TYPE,
      enabled: typesFilterEnabled,
      label: t("ln.type"),
      allLabel: t("ln.search.all-types"),
      options: mediaTypes,
      value: type,
      setValue: setType,
    },
    {
      id: CATEGORY,
      enabled: categoriesFilterEnabled,
      label: t("ln.category"),
      allLabel: t("ln.search.all-categories"),
      options: categories,
      value: category,
      setValue: setCategory,
    },
  ]
  const enabledFilters = filters.filter(({ enabled }) => enabled)
  const activeFilters = enabledFilters.filter(({ value }) => value)
  const clearFilters = () =>
    activeFilters.forEach(({ setValue }) => setValue(""))
  const clearFiltersClassName =
    "rounded-sm text-sm text-gray-600 underline-offset-4 hover:text-gray-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-500"

  return (
    <>
      <div
        ref={searchRow}
        // Keeps the row clear of the fixed header (`h-14 sm:h-20`) when scrolled into view.
        className="flex scroll-mt-16 items-stretch gap-2 px-4 [grid-area:search] sm:scroll-mt-24 md:px-8"
      >
        <label className="flex min-w-0 grow items-center gap-2 rounded-2xl border border-gray-300 bg-white px-3 py-3 outline outline-2 outline-offset-2 outline-transparent transition-all ease-in-out focus-within:outline-gray-300">
          <SearchIcon
            size={20}
            className="shrink-0 text-gray-500"
            aria-hidden="true"
          />
          <span className="sr-only">{t("ln.search.title")}</span>
          <input
            type="search"
            className="h-6 min-w-0 grow bg-white text-base leading-6 placeholder-gray-500 focus:outline-none"
            name="search"
            ref={searchInput}
            placeholder={t("ln.search.placeholder")}
            enterKeyHint="search"
            defaultValue={search}
            onInput={(e) => debouncedSetSearch(e.currentTarget.value)}
            onKeyDown={(e) => e.key === "Enter" && searchInput.current?.blur()}
          />
        </label>
        {enabledFilters.length > 0 && (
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

      {enabledFilters.length > 0 && (
        <div
          id={filtersId}
          // In the sidebar this column sticks directly below the fixed header
          // (`sm:h-20`), where it already starts, so it never moves while the
          // results scroll; near the footer it scrolls away with the page.
          className={`mt-3 px-4 [grid-area:filters] @4xl:sticky @4xl:top-20 @4xl:mt-0 @4xl:block @4xl:self-start md:px-8 ${filtersExpanded ? "" : "hidden"}`}
        >
          <div
            // In the sidebar the panel fills the viewport below the header at
            // most, so its scrollbar runs from the header to the viewport bottom
            // (or the footer). Longer filter lists scroll inside it. The space
            // above and below the filters is padding inside the scroll box.
            // -mx-1/px-1 leave room for focus rings inside the scroll box.
            // -me-4/pe-4 move the scrollbar into the column gap, so it has room
            // next to the filters without narrowing them.
            className="rounded-2xl border border-gray-200 bg-gray-50 p-4 @4xl:-mx-1 @4xl:-me-4 @4xl:max-h-[calc(100dvh_-_5rem)] @4xl:overflow-y-auto @4xl:overscroll-y-contain @4xl:rounded-none @4xl:border-0 @4xl:bg-transparent @4xl:px-1 @4xl:pb-6 @4xl:pe-4 @4xl:pt-16"
          >
            {/*
              In the sidebar, "Clear all" sits next to the heading. It keeps its
              space while hidden, so selecting the first filter does not shift
              the options. Narrow layouts clear filters from the chips instead.
            */}
            <div className="@4xl:mb-6 @4xl:flex @4xl:items-baseline @4xl:justify-between @4xl:gap-4">
              <h2 className="sr-only font-bold text-gray-900 @4xl:not-sr-only">
                {t("ln.search.filters")}
              </h2>
              <button
                type="button"
                onClick={clearFilters}
                className={`hidden @4xl:block ${activeFilters.length > 0 ? "" : "invisible"} ${clearFiltersClassName}`}
              >
                {t("ln.search.clear-filters")}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 @xl:grid-cols-3 @4xl:grid-cols-1 @4xl:gap-6">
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
                      showAllLabel={t("ln.search.show-all", {
                        count: options.length,
                      })}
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
              option changes results out of view. The button stays at the bottom
              of the screen while the filters are in view.
            */}
            <div className="sticky bottom-0 -mx-4 -mb-4 rounded-b-2xl bg-gray-50 px-4 pb-4 pt-4 @4xl:hidden">
              <button
                type="button"
                onClick={showResults}
                className="flex w-full items-center justify-center rounded-2xl bg-gray-800 px-6 py-3 font-bold text-gray-100 shadow-sm hover:bg-gray-950 hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              >
                {isLoading
                  ? t("ln.search.show-results")
                  : `${t("ln.search.show-results")} (${results.length})`}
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
            const text = `${label}: ${options.find((option) => option.id === value)?.labelText ?? value}`
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setValue("")}
                  aria-label={t("ln.search.remove-filter", { filter: text })}
                  className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
                >
                  {text}
                  <XIcon size={16} className="shrink-0" aria-hidden="true" />
                </button>
              </li>
            )
          })}
          {activeFilters.length > 1 && (
            <li className="flex items-center">
              <button
                type="button"
                onClick={clearFilters}
                className={clearFiltersClassName}
              >
                {t("ln.search.clear-filters")}
              </button>
            </li>
          )}
        </ul>
      )}
    </>
  )
}
