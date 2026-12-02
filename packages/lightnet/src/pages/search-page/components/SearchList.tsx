import { useWindowVirtualizer } from "@tanstack/react-virtual"
import { useCallback, useRef } from "react"

import {
  createI18n,
  type I18nConfig,
  I18nContext,
} from "../../../i18n/react/i18n-context"
import { useSearch } from "../hooks/use-search"
import {
  CATEGORY,
  LANGUAGE,
  setSearchQueryParam,
  TYPE,
} from "../utils/search-query"
import LoadingSkeleton from "./LoadingSkeleton"
import SearchListItem, {
  type MediaType,
  type TranslatedLanguage,
} from "./SearchListItem"

interface Props {
  i18nConfig: I18nConfig
  categories: Record<string, string>
  languages: Record<string, TranslatedLanguage>
  showLanguage: boolean
  mediaTypes: Record<string, MediaType>
  mediaItemsTotal: number
}

export default function SearchList({
  categories,
  i18nConfig,
  languages,
  showLanguage,
  mediaTypes,
  mediaItemsTotal,
}: Props) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const { query, results, isLoading } = useSearch({
    categories,
    languages,
    mediaTypes,
  })
  const count = isLoading ? mediaItemsTotal : results.length
  const getItemKey = useCallback(
    (index: number) => (isLoading ? index : results[index].id),
    [isLoading, results],
  )

  const virtualizer = useWindowVirtualizer({
    count,
    // Must match the fixed row height (h-52) in SearchListItem and LoadingSkeleton.
    estimateSize: () => 208,
    getItemKey,
    overscan: 2,
    scrollMargin: listRef.current?.offsetTop ?? 0,
  })

  const i18n = createI18n(i18nConfig)
  // With no results, filters are the most likely cause, so they can be cleared here.
  const hasFilters = !!(query.language || query.type || query.category)
  const clearFilters = () =>
    ([LANGUAGE, TYPE, CATEGORY] as const).forEach((param) =>
      setSearchQueryParam(param, ""),
    )

  return (
    <I18nContext.Provider value={i18n}>
      <div ref={listRef} className="px-4 md:px-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <ol
            className="relative w-full divide-y divide-gray-200"
            style={{
              height: `${virtualizer.getTotalSize()}px`,
            }}
          >
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const item = results[virtualRow.index]
              return (
                <li
                  key={virtualRow.key}
                  className="absolute left-0 top-0 block w-full"
                  style={{
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${
                      virtualRow.start - virtualizer.options.scrollMargin
                    }px)`,
                  }}
                >
                  <SearchListItem
                    item={item}
                    showLanguage={showLanguage}
                    categories={categories}
                    languages={languages}
                    mediaTypes={mediaTypes}
                  />
                </li>
              )
            })}
          </ol>
        )}
      </div>
      {!results.length && !isLoading && (
        <div className="mt-24 flex flex-col items-center px-4 text-center">
          <p className="font-bold text-gray-700">
            {i18n.t("ln.search.no-results")}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {i18n.t("ln.search.no-results-hint")}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
            >
              {i18n.t("ln.search.clear-filters")}
            </button>
          )}
        </div>
      )}
    </I18nContext.Provider>
  )
}
