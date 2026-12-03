import { useWindowVirtualizer } from "@tanstack/react-virtual"
import {
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"

import { useI18n } from "../../../i18n/react/use-i18n"
import type { SearchItem } from "../api/search-response"
import LoadingSkeleton from "./LoadingSkeleton"
import SearchListItem, {
  type MediaType,
  type TranslatedLanguage,
} from "./SearchListItem"

interface Props {
  results: SearchItem[]
  isLoading: boolean
  categories: Record<string, { labelText: string }>
  languages: Record<string, TranslatedLanguage>
  mediaTypes: Record<string, MediaType>
  showLanguage: boolean
  /** With no results, the search and filters are the likely cause, so they can be cleared here. */
  hasQuery: boolean
  onClearAll: () => void
}

export default function SearchList({
  results,
  isLoading,
  categories,
  languages,
  mediaTypes,
  showLanguage,
  hasQuery,
  onClearAll,
}: Props) {
  const { t } = useI18n()
  const listRef = useRef<HTMLDivElement | null>(null)
  const scrollMargin = useListOffset(listRef)
  const getItemKey = useCallback(
    (index: number) => results[index].id,
    [results],
  )

  const rowHeight = useRowHeight()
  const virtualizer = useWindowVirtualizer({
    count: results.length,
    estimateSize: () => rowHeight,
    getItemKey,
    overscan: 2,
    scrollMargin,
  })
  // The virtualizer caches row sizes, so a new breakpoint needs a re-measure.
  useEffect(() => virtualizer.measure(), [virtualizer, rowHeight])

  return (
    <>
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
          <p className="font-bold text-gray-700">{t("ln.search.no-results")}</p>
          {hasQuery && (
            <button
              type="button"
              onClick={onClearAll}
              className="mt-6 rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
            >
              {t("ln.search.clear-filters")}
            </button>
          )}
        </div>
      )}
    </>
  )
}

/**
 * Distance from the top of the document to the list. Content above the list
 * (filter panel, chips) can change height without re-rendering the list, so
 * re-measure whenever the page resizes.
 */
function useListOffset(listRef: RefObject<HTMLElement | null>) {
  const [offset, setOffset] = useState(0)
  useLayoutEffect(() => {
    const measure = () => {
      const list = listRef.current
      if (list) {
        setOffset(list.getBoundingClientRect().top + window.scrollY)
      }
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    return () => observer.disconnect()
  }, [listRef])
  return offset
}

// Must match the fixed row heights (h-36 sm:h-52) in SearchListItem and LoadingSkeleton.
const SM_QUERY = "(min-width: 640px)"
const ROW_HEIGHT = 144
const SM_ROW_HEIGHT = 208

function useRowHeight() {
  const isSm = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(SM_QUERY)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(SM_QUERY).matches,
    // The server renders the loading skeleton, which sizes itself with css.
    () => true,
  )
  return isSm ? SM_ROW_HEIGHT : ROW_HEIGHT
}
