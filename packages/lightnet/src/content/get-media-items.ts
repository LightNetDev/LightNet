import { getCollection, getEntry } from "astro:content"

import { verifySchemaAsync } from "../utils/verify-schema"
import { mediaItemEntrySchema } from "./schema/media-item"

/**
 * Astro generates collection types in the site, not in this package, so
 * entries are validated here.
 */

export const getMediaItem = async (id: string) => {
  const item = await getEntry("media", id)
  return prepareItem(item)
}

export const getMediaItems = async () => {
  const items: unknown[] = await getCollection("media")
  return Promise.all(items.map(prepareItem))
}

const prepareItem = async (item: unknown) => {
  return await verifySchemaAsync(
    mediaItemEntrySchema,
    item,
    (id) => `Invalid media item: ${id}`,
    (id) => `Fix these issues inside "src/content/media/${id}.json":`,
  )
}
