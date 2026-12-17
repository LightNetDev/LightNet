import { isAbsoluteUrl } from "./urls"

const PLACEHOLDER_ORIGIN = "https://localhost:4321"

/**
 * Path to a media item's details page, eg. `/en/media/my-book/`.
 */
export function detailsPagePath(
  locale: string | undefined,
  { id }: { id: string },
) {
  return `/${locale}/media/${id}/`
}

export function detailsPageCanonicalUrl(
  defaultLocale: string,
  { id }: { id: string },
  site: URL | undefined,
) {
  return new URL(detailsPagePath(defaultLocale, { id }), site)
}

/**
 * Path to the search page, eg. `/en/media/?category=comics`.
 */
export function searchPagePath(
  locale: string | undefined,
  filter?: {
    category?: string
    language?: string
    search?: string
    type?: string
  },
) {
  const searchParams = new URLSearchParams()
  if (filter?.category) {
    searchParams.append("category", filter.category)
  }
  if (filter?.language) {
    searchParams.append("language", filter.language)
  }
  if (filter?.search) {
    searchParams.append("search", filter.search)
  }
  if (filter?.type) {
    searchParams.append("type", filter.type)
  }
  const query = searchParams.size ? `?${searchParams.toString()}` : ""
  return `/${locale}/media/${query}`
}

export function localizePath(locale: string | undefined, path: string) {
  if (isAbsoluteUrl(path)) {
    return path
  }
  const localizedPath = `${locale ? `/${locale}` : ""}/${path.replace(/^\//, "")}`
  return ensureTrailingSlash(localizedPath)
}

export function ensureTrailingSlash(path: string) {
  const { pathname, search, hash } = new URL(path, PLACEHOLDER_ORIGIN)
  const pathWithSlash = pathname.endsWith("/") ? pathname : `${pathname}/`
  return `${pathWithSlash}${search}${hash}`
}
