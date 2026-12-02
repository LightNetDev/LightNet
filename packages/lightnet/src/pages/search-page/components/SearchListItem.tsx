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
  const { currentLocale, direction } = useI18n()
  const coverImageStyle = mediaTypes[item.type].coverImageStyle
  // The chevron points, and nudges on hover, in the reading direction.
  const chevronDirectionClass =
    direction === "rtl"
      ? "scale-x-[-1] md:group-hover:-translate-x-1"
      : "md:group-hover:translate-x-1"
  return (
    <a
      href={detailsPagePath(currentLocale, {
        id: item.id,
      })}
      lang={item.language}
      className="group flex h-52 overflow-hidden py-2"
    >
      {/*
        Covers have any aspect ratio, so a fixed frame gives every row the same
        rhythm. On hover the cover grows slightly inside its frame and the
        chevron nudges forward; the row keeps no background, so it never
        touches the search field and adds no extra edges.
      */}
      <div className="flex h-full w-36 shrink-0 items-center">
        <div className="flex h-40 w-36 items-center justify-center rounded-lg bg-gray-100 p-1">
          <CoverImageDecorator
            style={coverImageStyle}
            className="transition-transform duration-300 ease-out motion-reduce:transition-none md:group-hover:scale-[1.04]"
          >
            <img
              className={`max-h-[9.5rem] w-auto max-w-[8.5rem] object-cover ${coverImageStyle === "video" ? "aspect-video" : ""}`}
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt=""
              decoding="async"
              loading="eager"
            />
          </CoverImageDecorator>
        </div>
      </div>

      <div className="ms-5 flex min-w-0 grow flex-col justify-center text-xs sm:ms-8">
        <h2 className="mb-1 line-clamp-2 text-balance text-sm font-bold text-gray-900 md:mb-3 md:text-base">
          <Icon
            className={`${mediaTypes[item.type].icon} me-2 align-bottom text-2xl text-gray-700`}
            ariaLabel={mediaTypes[item.type].labelText}
          />
          <span>{item.title}</span>
        </h2>
        <div className="flex flex-col flex-wrap items-start gap-2 sm:mb-3 md:flex-row md:items-center md:gap-3">
          {!!item.authors?.length && (
            <p className="mb-1 line-clamp-2 text-gray-600 sm:line-clamp-1 md:mb-0 md:text-sm">
              {item.authors.join(", ")}
            </p>
          )}
          {showLanguage && (
            <span className="rounded-lg border border-gray-300 px-2 py-1 text-gray-500">
              {languages[item.language].labelText}
            </span>
          )}
          <ul
            lang={currentLocale}
            className="flex max-h-14 max-w-full flex-wrap gap-1 overflow-hidden sm:max-h-6"
          >
            {item.categories?.map((category) => (
              <li
                key={category}
                // Long labels are truncated instead of wrapping inside the label.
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
        className={`my-auto me-4 ms-2 hidden shrink-0 text-gray-300 transition duration-300 ease-out motion-reduce:transition-none sm:block md:group-hover:text-primary ${chevronDirectionClass}`}
      />
    </a>
  )
}
