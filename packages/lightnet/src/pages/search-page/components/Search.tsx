import { useMemo } from "react"

import {
  createI18n,
  type I18nConfig,
  I18nContext,
} from "../../../i18n/react/i18n-context"
import type { FilterOption } from "../hooks/use-filters"
import { useFilters } from "../hooks/use-filters"
import { useSearch } from "../hooks/use-search"
import { useSearchItems } from "../hooks/use-search-items"
import { useSearchQuery } from "../hooks/use-search-query"
import {
  CATEGORY,
  LANGUAGE,
  SEARCH,
  setSearchQueryParam,
  TYPE,
} from "../utils/search-query"
import FilterSidebar from "./FilterSidebar"
import SearchBar from "./SearchBar"
import SearchList from "./SearchList"
import type { MediaType, TranslatedLanguage } from "./SearchListItem"

interface Props {
  categories: FilterOption[]
  mediaTypes: (FilterOption & MediaType)[]
  languages: (FilterOption & TranslatedLanguage)[]
  i18nConfig: I18nConfig
  languageFilterEnabled: boolean
  typesFilterEnabled: boolean
  categoriesFilterEnabled: boolean
  initialLanguage?: string
  resultsClassName?: string
}

const byId = <T extends { id: string }>(options: T[]) =>
  Object.fromEntries(options.map((option) => [option.id, option]))

const clearAll = () =>
  ([SEARCH, LANGUAGE, TYPE, CATEGORY] as const).forEach((param) =>
    setSearchQueryParam(param, ""),
  )

/**
 * Wide containers show the filters in a sidebar next to the results, narrow
 * ones in a panel above them. Both layouts are rendered and css shows one, so
 * the server renders the right layout for a container width it cannot know.
 */
export default function Search({
  categories,
  mediaTypes,
  languages,
  i18nConfig,
  languageFilterEnabled,
  typesFilterEnabled,
  categoriesFilterEnabled,
  initialLanguage,
  resultsClassName = "",
}: Props) {
  const i18n = createI18n(i18nConfig)
  const query = useSearchQuery(initialLanguage)
  const { items, isLoading } = useSearchItems()
  const lookups = useMemo(
    () => ({
      categories: byId(categories),
      mediaTypes: byId(mediaTypes),
      languages: byId(languages),
    }),
    [categories, mediaTypes, languages],
  )
  const results = useSearch(items, query, lookups)
  const filterOptions = useMemo(
    () => ({
      [LANGUAGE]: languageFilterEnabled ? languages : undefined,
      [TYPE]: typesFilterEnabled ? mediaTypes : undefined,
      [CATEGORY]: categoriesFilterEnabled ? categories : undefined,
    }),
    [
      languages,
      mediaTypes,
      categories,
      languageFilterEnabled,
      typesFilterEnabled,
      categoriesFilterEnabled,
    ],
  )
  const filters = useFilters(items, query, filterOptions, i18n.t)
  const hasFilters = filters.length > 0

  return (
    <I18nContext.Provider value={i18n}>
      <div
        className={
          hasFilters
            ? "grid grid-cols-1 @4xl:grid-cols-[17rem_minmax(0,1fr)] @6xl:grid-cols-[19rem_minmax(0,1fr)]"
            : ""
        }
      >
        {hasFilters && (
          <FilterSidebar
            filters={filters}
            search={query.search}
            onClearAll={clearAll}
            className="hidden @4xl:block"
          />
        )}
        {/* The sidebar sticks only as far as this column reaches, so it holds the space below the results. */}
        <div className={`min-w-0 ${resultsClassName}`}>
          <SearchBar
            filters={filters}
            search={query.search}
            resultCount={isLoading ? undefined : results.length}
            className={hasFilters ? "@4xl:hidden" : ""}
          />
          {/*
            The divider makes the label the top of the list, as result covers
            sit at varying distances below it. Margins keep the divider as wide
            as the ones between results.
          */}
          <h2
            className={`mx-4 mt-6 border-b border-gray-200 pb-2 text-sm font-medium text-gray-600 md:mx-8 ${
              // Lines up with the "Filters" heading of the sidebar.
              hasFilters
                ? "@4xl:mt-0 @4xl:pt-2 @4xl:text-base @4xl:font-bold @4xl:text-gray-900"
                : ""
            }`}
          >
            {isLoading
              ? i18n.t("ln.search.results")
              : `${i18n.t("ln.search.results")} (${results.length})`}
          </h2>
          <SearchList
            results={results}
            isLoading={isLoading}
            // Every result has the filtered language, so its badge adds nothing.
            showLanguage={languageFilterEnabled && !query.language}
            hasQuery={
              !!(query.search || query.language || query.type || query.category)
            }
            onClearAll={clearAll}
            {...lookups}
          />
        </div>
      </div>
    </I18nContext.Provider>
  )
}
