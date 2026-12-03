import { useMemo } from "react"

import {
  createI18n,
  type I18nConfig,
  I18nContext,
} from "../../../i18n/react/i18n-context"
import { useSearch } from "../hooks/use-search"
import { useSearchItems } from "../hooks/use-search-items"
import { useSearchQuery } from "../hooks/use-search-query"
import type { FilterOption } from "../utils/available-filter-options"
import {
  CATEGORY,
  LANGUAGE,
  SEARCH,
  setSearchQueryParam,
  TYPE,
} from "../utils/search-query"
import SearchFilter from "./SearchFilter"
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
 * Renders the search input, the filters, the active filter chips and the
 * results. The elements are placed into the grid areas defined by Search.astro.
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
  const filtersEnabled =
    languageFilterEnabled || typesFilterEnabled || categoriesFilterEnabled

  return (
    <I18nContext.Provider value={i18n}>
      <SearchFilter
        query={query}
        items={items}
        resultCount={isLoading ? undefined : results.length}
        categories={categories}
        mediaTypes={mediaTypes}
        languages={languages}
        languageFilterEnabled={languageFilterEnabled}
        typesFilterEnabled={typesFilterEnabled}
        categoriesFilterEnabled={categoriesFilterEnabled}
        onClearAll={clearAll}
      />
      <div className={`min-w-0 [grid-area:results] ${resultsClassName}`}>
        {filtersEnabled && (
          // Lines up with the "Filters" heading of the sidebar. Narrow layouts
          // show the count on the "Show results" button instead.
          <h2 className="hidden px-4 pt-16 font-bold text-gray-900 @4xl:block md:px-8">
            {isLoading
              ? i18n.t("ln.search.results")
              : `${i18n.t("ln.search.results")} (${results.length})`}
          </h2>
        )}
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
    </I18nContext.Provider>
  )
}
