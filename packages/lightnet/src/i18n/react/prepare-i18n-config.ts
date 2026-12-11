export const prepareI18nConfig = (
  { t, translationKeys: allKeys, currentLocale, direction }: I18n,
  translationKeys: string[],
) => {
  const resolveTranslations = (key: string) => {
    if (key.endsWith("*")) {
      const keyPrefix = key.slice(0, -1)
      return allKeys
        .filter((k) => k.startsWith(keyPrefix))
        .map((k) => [k, t(k)])
    }
    return [[key, t(key)]]
  }

  return {
    translations: Object.fromEntries(
      translationKeys.flatMap(resolveTranslations),
    ) as Record<string, string>,
    currentLocale,
    direction,
  }
}
