import Fuse from "fuse.js"
import { useEffect, useMemo, useState } from "react"

import type { SearchItem } from "../api/search-response"
import { observeSearchQuery, type SearchQuery } from "../utils/search-query"
import { useSearchItems } from "./use-search-items"

interface Context {
  categories: Record<string, string>
  mediaTypes: Record<string, { labelText: string }>
  languages: Record<string, { labelText: string }>
}

type EnrichedSearchItem = SearchItem & {
  translatedCategories: string[] | null | undefined
  translatedType: string
  translatedLanguage: string
}

export function useSearch({ categories, mediaTypes, languages }: Context) {
  const { items, isLoading } = useSearchItems()
  const [query, setQuery] = useState<Partial<SearchQuery>>({})
  useEffect(() => {
    return observeSearchQuery((newQuery) => {
      const queryIsUpdated = (
        ["search", "category", "language", "type"] as const
      ).find((key) => newQuery[key] !== query[key])

      if (!queryIsUpdated) {
        return
      }
      setQuery(newQuery)
    })
  }, [])

  const fuse = useMemo(() => {
    if (!items) {
      return undefined
    }
    const enrichedItems: EnrichedSearchItem[] = items.map((item) => ({
      ...item,
      translatedCategories: item.categories?.map(
        (categoryId) => categories[categoryId],
      ),
      translatedType: mediaTypes[item.type].labelText,
      translatedLanguage: languages[item.language].labelText,
    }))
    return new Fuse(enrichedItems, {
      keys: [
        { name: "title", weight: 3 },
        "language",
        { name: "authors", weight: 2 },
        { name: "translatedCategories", weight: 2 },
        { name: "translatedType", weight: 2 },
        { name: "translatedLanguage", weight: 2 },
        "description",
        "type",
        "categories",
        "id",
      ],
      useExtendedSearch: true,
      threshold: 0.3,
      ignoreLocation: true,
    })
  }, [items, categories, mediaTypes, languages])

  const results = useMemo(() => {
    const { language, type, category, search } = query
    const fuseQuery = []
    // order is relevant! query will stop evaluation
    // when condition is not met.
    if (language) {
      fuseQuery.push({ language: `=${language}` })
    }
    if (type) {
      fuseQuery.push({ type: `=${type}` })
    }
    if (category) {
      fuseQuery.push({ categories: `=${category}` })
    }
    if (search) {
      fuseQuery.push({
        $or: [
          { title: search },
          { translatedCategories: search },
          { translatedType: search },
          { translatedLanguage: search },
          { description: search },
          { authors: search },
          { id: search },
        ],
      })
    }

    if (!fuse || !fuseQuery.length) {
      return items ?? []
    }

    return fuse.search({ $and: fuseQuery }).map((fuseItem) => fuseItem.item)
  }, [query, items, fuse])

  return {
    query,
    results,
    isLoading,
  }
}
