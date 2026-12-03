import SearchIcon from "lucide-react/icons/search"
import { useEffect, useRef } from "react"

import { SEARCH, setSearchQueryParam } from "../utils/search-query"

const DEBOUNCE_MS = 300

type Props = {
  label: string
  placeholder: string
  /** The search from the url. */
  value: string | undefined
  /** Compact inputs show their label, like the other filters in the sidebar. */
  compact?: boolean
  className?: string
}

/**
 * Updates the search in the url while typing. The page renders more than one
 * search input, so an input follows changes from elsewhere, like "Clear all",
 * as long as the user is not typing in it.
 */
export default function SearchInput({
  label,
  placeholder,
  value = "",
  compact = false,
  className = "",
}: Props) {
  const input = useRef<HTMLInputElement | null>(null)
  const pendingUpdate = useRef<number>(undefined)

  useEffect(() => {
    if (input.current && document.activeElement !== input.current) {
      input.current.value = value
    }
  }, [value])

  // Applies the typed value right away, so a following "Clear all" is not
  // overridden by a delayed update.
  const applyNow = () => {
    window.clearTimeout(pendingUpdate.current)
    if (input.current) {
      setSearchQueryParam(SEARCH, input.current.value)
    }
  }
  const applyLater = () => {
    window.clearTimeout(pendingUpdate.current)
    pendingUpdate.current = window.setTimeout(applyNow, DEBOUNCE_MS)
  }

  return (
    <label className={`block min-w-0 ${className}`}>
      <span
        className={
          compact
            ? "mb-2 block text-xs font-bold uppercase text-gray-600"
            : "sr-only"
        }
      >
        {label}
      </span>
      <div
        className={`flex items-center gap-2 rounded-2xl border border-gray-300 bg-white px-3 outline outline-2 outline-offset-2 outline-transparent transition-all ease-in-out focus-within:outline-gray-300 ${compact ? "py-2" : "py-3"}`}
      >
        <SearchIcon
          size={compact ? 16 : 20}
          className="shrink-0 text-gray-500"
          aria-hidden="true"
        />
        <input
          type="search"
          className={`h-6 min-w-0 grow bg-white text-base leading-6 placeholder-gray-500 focus:outline-none ${compact ? "md:text-sm" : ""}`}
          name="search"
          ref={input}
          placeholder={placeholder}
          enterKeyHint="search"
          defaultValue={value}
          onInput={applyLater}
          onBlur={applyNow}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
      </div>
    </label>
  )
}
