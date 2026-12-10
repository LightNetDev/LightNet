import SearchIcon from "lucide-react/icons/search"
import { useEffect, useRef, useState } from "react"

const DEBOUNCE_MS = 300

type Props = {
  label: string
  placeholder: string
  value: string | undefined
  onChange: (value: string) => void
  /**
   * Compact inputs sit among the sidebar filters: the box spans the set filter
   * highlight, and the icon and text line up with the radio buttons and labels.
   */
  compact?: boolean
  className?: string
}

/**
 * Applies the search while typing, debounced. The typed draft shows until it
 * is applied, then the input follows `value` again, so changes from elsewhere,
 * like "Clear all", show up.
 */
export default function SearchInput({
  label,
  placeholder,
  value = "",
  onChange,
  compact = false,
  className = "",
}: Props) {
  const [draft, setDraft] = useState<string>()
  const pendingUpdate = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(pendingUpdate.current), [])

  // Applies the draft right away on blur, so a "Clear all" click that
  // follows is not overridden by a delayed update.
  const applyNow = (text = draft) => {
    window.clearTimeout(pendingUpdate.current)
    if (text !== undefined) {
      onChange(text)
      setDraft(undefined)
    }
  }
  const applyLater = (text: string) => {
    setDraft(text)
    window.clearTimeout(pendingUpdate.current)
    pendingUpdate.current = window.setTimeout(() => applyNow(text), DEBOUNCE_MS)
  }

  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="sr-only">{label}</span>
      <div
        className={`flex items-center rounded-2xl border border-gray-300 bg-white outline outline-2 outline-offset-2 outline-transparent transition-all ease-in-out focus-within:outline-gray-300 ${compact ? "-mx-2 gap-3 py-2 pe-3 ps-2" : "gap-2 px-3 py-3"}`}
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
          placeholder={placeholder}
          enterKeyHint="search"
          value={draft ?? value}
          onChange={(e) => applyLater(e.target.value)}
          onBlur={() => applyNow()}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
      </div>
    </label>
  )
}
