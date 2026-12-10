import { useId, useRef, useState } from "react"

import type { FilterOption } from "../hooks/use-filters"

// Lists with more options than this are collapsed.
const MAX_EXPANDED_OPTIONS = 5
const COLLAPSED_OPTIONS = 4

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  /** The "All …" option, always shown first. */
  allOption: FilterOption
  /** Sorted alphabetically, the order of the full list. */
  options: FilterOption[]
  /**
   * Options not in this set are shown disabled, so the list does not shift.
   * The collapsed list leaves them out.
   */
  availableIds: Set<string>
  showAllLabel: string
  showLessLabel: string
  /** Compact lists sit in the sidebar, where options do not need to be tappable. */
  compact?: boolean
}

/**
 * Shows filter options directly instead of in a select, alphabetically.
 * Long lists show the first options the user can choose until the user
 * expands them.
 */
export default function RadioList({
  label,
  value,
  onChange,
  allOption,
  options,
  availableIds,
  showAllLabel,
  showLessLabel,
  compact = false,
}: Props) {
  const name = useId()
  const [expanded, setExpanded] = useState(false)
  const fieldset = useRef<HTMLFieldSetElement | null>(null)
  const collapsible = options.length > MAX_EXPANDED_OPTIONS
  // Collapsed rows skip disabled options, so they show options the user can
  // choose.
  const selectable = options.filter(
    ({ id }) => id === value || availableIds.has(id),
  )
  let collapsed = selectable.slice(0, COLLAPSED_OPTIONS)
  // Keep the selected option visible, so the list shows what is filtered.
  const selected = selectable.find(({ id }) => id === value)
  if (selected && !collapsed.includes(selected)) {
    collapsed = [...collapsed.slice(0, COLLAPSED_OPTIONS - 1), selected]
  }
  const visible = collapsible && !expanded ? collapsed : options
  const rowPadding = compact ? "py-1.5" : "py-3"
  // "Show all" is only offered when it adds options the user can choose.
  const showToggle =
    collapsible && (expanded || selectable.length > collapsed.length)

  // Collapsing shortens the page while the scroll position stays, which would
  // leave the user below the filters. The sidebar scrolls on its own and keeps
  // short lists in view, so only the panel needs this.
  const toggleExpanded = () => {
    setExpanded(!expanded)
    if (expanded && !compact) {
      requestAnimationFrame(() =>
        fieldset.current?.scrollIntoView({ block: "start" }),
      )
    }
  }

  return (
    <fieldset
      ref={fieldset}
      // Keeps the group clear of the fixed header (`h-14 sm:h-20`) when scrolled into view.
      className="min-w-0 scroll-mt-16 sm:scroll-mt-24"
    >
      <legend className="mb-2 text-xs font-bold uppercase text-gray-600">
        {label}
      </legend>
      {[allOption, ...visible].map(({ id, labelText }) => {
        const disabled = id !== value && !availableIds.has(id)
        // A set filter stands out from groups left at "All …". Its highlight
        // extends past the radio, so the radio and label stay in place.
        const isSetFilter = id !== "" && id === value
        return (
          <label
            key={id}
            className={`flex items-center gap-3 ${rowPadding} text-sm ${disabled ? "text-gray-400" : "cursor-pointer text-gray-900"} ${isSetFilter ? "-mx-2 rounded-lg bg-gray-200 px-2 font-medium" : ""}`}
          >
            <input
              type="radio"
              name={name}
              value={id}
              checked={id === value}
              disabled={disabled}
              onChange={() => onChange(id)}
              className="size-4 shrink-0 accent-gray-900"
            />
            {labelText}
          </label>
        )
      })}
      {showToggle && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={toggleExpanded}
          className={`ms-7 rounded-sm ${rowPadding} text-sm text-gray-700 underline underline-offset-4 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-500`}
        >
          {expanded ? showLessLabel : showAllLabel}
        </button>
      )}
    </fieldset>
  )
}
