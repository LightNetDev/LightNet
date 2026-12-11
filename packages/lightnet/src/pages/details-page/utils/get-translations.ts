import { getMediaItem, getMediaItems } from "../../../content/get-media-items"

type MediaItemLanguage = { id: string; language: string }

const groupItemsByCommonId = async () => {
  const itemsByCommonId = new Map<string, MediaItemLanguage[]>()
  const items = await getMediaItems()
  items.forEach(({ id, data: { commonId, language } }) => {
    if (!commonId) {
      return
    }
    if (!itemsByCommonId.has(commonId)) {
      itemsByCommonId.set(commonId, [])
    }
    itemsByCommonId.get(commonId)?.push({ id, language })
  })
  itemsByCommonId.forEach((value, key) => {
    if (value.length < 2) {
      itemsByCommonId.delete(key)
    } else {
      value.sort((a, b) => a.language.localeCompare(b.language))
    }
  })
  return itemsByCommonId
}

let itemsByCommonIdPromise:
  Promise<Map<string, MediaItemLanguage[]>> | undefined

const getGroup = async (mediaId: string) => {
  itemsByCommonIdPromise ??= groupItemsByCommonId()
  const itemsByCommonId = await itemsByCommonIdPromise
  const { commonId } = (await getMediaItem(mediaId)).data
  return commonId ? itemsByCommonId.get(commonId) : undefined
}

export const getCommonIdSiblings = async (mediaId: string) =>
  (await getGroup(mediaId))?.filter(({ id }) => id !== mediaId) ?? []

export const getTranslations = async (mediaId: string) => {
  const group = (await getGroup(mediaId)) ?? []
  const ownLanguage = group.find(({ id }) => id === mediaId)?.language
  return group.filter(({ language }) => language !== ownLanguage)
}

// Search engines expect one hreflang URL per language, so a group with two
// media items in the same language gets no alternates.
export const getLanguageAlternates = async (mediaId: string) => {
  const group = (await getGroup(mediaId)) ?? []
  const languages = new Set(group.map(({ language }) => language))
  return languages.size === group.length ? group : []
}
