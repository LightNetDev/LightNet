import ChevronRightIcon from "lucide-react/icons/chevron-right"

import CoverImageDecorator from "../../../components/CoverImageDecorator"
import Icon from "../../../components/Icon"
import { useI18n } from "../../../i18n/react/use-i18n"
import { detailsPagePath } from "../../../utils/paths"
import type { SearchItem } from "../api/search-response"

export type MediaType = {
  labelText: string
  icon: string
  coverImageStyle: "default" | "book" | "video"
}

export type TranslatedLanguage = {
  labelText: string
  direction: "rtl" | "ltr"
}

interface Props {
  item: SearchItem
  categories: Record<string, { labelText: string }>
  languages: Record<string, TranslatedLanguage>
  showLanguage: boolean
  mediaTypes: Record<string, MediaType>
}

export default function SearchListItem({
  item,
  categories,
  languages,
  showLanguage,
  mediaTypes,
}: Props) {
  const { currentLocale } = useI18n()
  const coverImageStyle = mediaTypes[item.type].coverImageStyle
  const authors = item.authors?.join(", ")
  return (
    <a
      href={detailsPagePath(currentLocale, {
        id: item.id,
      })}
      lang={item.language}
      className="group flex h-36 py-2 sm:h-52"
    >
      {/*
        Covers vary in aspect ratio, so a fixed-width column, wide enough for
        landscape video thumbnails, keeps text starting at the same place in
        every row. On small screens covers sit on the page edge, the strongest
        line there, so narrow book covers do not look indented. From sm they sit
        next to the text instead, which is far enough away that a book cover on
        the edge would look detached. Rows get no hover background, which would
        touch the search field; the cover outline matches the media gallery.
      */}
      <div className="flex h-full w-28 shrink-0 items-center justify-start sm:w-40 sm:justify-end">
        <CoverImageDecorator
          style={coverImageStyle}
          className="outline-2 outline-gray-400 transition-all duration-75 ease-in-out sm:group-hover:outline"
        >
          <img
            className={`max-h-28 w-auto max-w-28 object-cover sm:max-h-40 sm:max-w-40 ${coverImageStyle === "video" ? "aspect-video" : ""}`}
            src={item.image.src}
            width={item.image.width}
            height={item.image.height}
            alt=""
            decoding="async"
            loading="eager"
          />
        </CoverImageDecorator>
      </div>

      {/* Clips here rather than on the row, so the cover outline is not cut off. */}
      <div className="ms-5 flex min-w-0 grow flex-col justify-center overflow-hidden text-xs sm:ms-10">
        <h3 className="mb-1 line-clamp-2 text-balance text-sm font-bold text-gray-900 md:text-base">
          <Icon
            className={`${mediaTypes[item.type].icon} me-2 align-bottom text-2xl text-gray-700`}
            ariaLabel={mediaTypes[item.type].labelText}
          />
          <span className="underline-offset-4 sm:group-hover:underline">
            {item.title}
          </span>
        </h3>
        <div className="flex flex-col flex-wrap items-start gap-2 sm:mb-3 md:flex-row md:items-center md:gap-3">
          {(authors || showLanguage) && (
            // Isolating authors and language keeps them in reading order when
            // both are written in the other direction than the page.
            <p className="mb-1 line-clamp-2 text-gray-600 sm:line-clamp-1 md:mb-0 md:text-sm">
              {authors && <bdi>{authors}</bdi>}
              {authors && showLanguage && " · "}
              {showLanguage && (
                <bdi lang={currentLocale}>
                  {languages[item.language].labelText}
                </bdi>
              )}
            </p>
          )}
          <ul
            lang={currentLocale}
            className="flex max-h-6 max-w-full flex-wrap gap-1 overflow-hidden"
          >
            {item.categories?.map((category) => (
              <li
                key={category}
                className="max-w-full truncate rounded-lg bg-gray-200 px-2 py-1 text-gray-600"
              >
                {categories[category]?.labelText}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden sm:block">
          <p
            className="line-clamp-3 max-w-screen-sm text-sm text-gray-600"
            lang={item.language}
            dir={languages[item.language].direction}
          >
            {item.description}
          </p>
        </div>
      </div>
      <ChevronRightIcon
        // The icon box has 8px of empty space after the tip; -me-2 lines the tip
        // up with the end of the row divider.
        className="my-auto -me-2 ms-2 hidden shrink-0 text-gray-300 sm:block md:group-hover:text-primary rtl:scale-x-[-1]"
      />
    </a>
  )
}
