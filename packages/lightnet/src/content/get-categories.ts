import { AstroError } from "astro/errors"
import { getCollection } from "astro:content"

import type { TranslateContentFieldFn } from "../i18n/translate-map"
import { lazy } from "../utils/lazy"
import { verifySchemaAsync } from "../utils/verify-schema"
import { getMediaItems } from "./get-media-items"
import { categoryEntrySchema } from "./schema/category"

const categoriesById = lazy(async () =>
  Object.fromEntries(
    (await loadCategories()).map((category) => [category.id, category]),
  ),
)

const contentCategoryIds = lazy(async () => {
  const categories = await categoriesById.get()
  return new Set<string>(
    (await getMediaItems())
      .flatMap((item) => item.data.categories ?? [])
      .map(({ id }) => {
        const category = categories[id]
        if (!category) {
          throw new AstroError(
            "Missing Category",
            `A media item references a non-existent category: "${id}".\n` +
              `To fix this, create a category file at:\n` +
              `src/content/categories/${id}.json`,
          )
        }
        return id
      }),
  )
})

export async function getUsedCategories(
  currentLocale: string,
  tContentField: TranslateContentFieldFn,
) {
  const usedIds = await contentCategoryIds.get()
  const categories = await getCategories(currentLocale, tContentField)
  return categories.filter(({ id }) => usedIds.has(id))
}

export async function getCategories(
  currentLocale: string,
  tContentField: TranslateContentFieldFn,
) {
  const categories = await categoriesById.get()
  return [...Object.entries(categories)]
    .map(([id, category]) => ({
      id,
      ...category.data,
      labelText: tContentField(category.data.label, category),
    }))
    .sort((a, b) => a.labelText.localeCompare(b.labelText, currentLocale))
}

export async function getCategory(
  id: string,
  tContentField: TranslateContentFieldFn,
) {
  const category = (await categoriesById.get())[id]
  if (!category) {
    throw new AstroError(
      `Missing category "${id}"`,
      `To fix the issue, add a category at "src/content/categories/${id}.json".`,
    )
  }
  return {
    id,
    ...category.data,
    labelText: tContentField(category.data.label, category),
  }
}

async function loadCategories() {
  return Promise.all(
    (await getCollection("categories")).map((category: unknown) =>
      parseCategory(category),
    ),
  )
}

function parseCategory(item: unknown) {
  return verifySchemaAsync(
    categoryEntrySchema,
    item,
    (id) => `Invalid category: ${id}`,
    (id) => `Fix these issues inside "src/content/categories/${id}.json":`,
  )
}
