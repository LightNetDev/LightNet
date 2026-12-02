import { useId, useMemo, useState } from "react"

import type { FilterOption } from "../utils/available-filter-options"

// Lists with more options than this are collapsed to the most used ones.
const MAX_EXPANDED_OPTIONS = 5
const COLLAPSED_OPTIONS = 4

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  /** The "All …" option, always shown first. */
  allOption: FilterOption
  options: FilterOption[]
  /**
   * Options not in this set are shown disabled, so the list does not shift.
   * The collapsed list leaves them out.
   */
  availableIds: Set<string>
  showAllLabel: string
  showLessLabel: string
}

/**
 * Shows filter options directly instead of in a select, most used first.
 * Long lists show the most used options until the user expands them.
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
}: Props) {
  const name = useId()
  const [expanded, setExpanded] = useState(false)
  // Options and counts are fixed, so they are only ranked once.
  const ranked = useMemo(
    () => options.toSorted((a, b) => (b.itemCount ?? 0) - (a.itemCount ?? 0)),
    [options],
  )
  const collapsible = ranked.length > MAX_EXPANDED_OPTIONS
  // Collapsed rows skip disabled options but keep the ranked order.
  const selectable = ranked.filter(
    ({ id }) => id === value || availableIds.has(id),
  )
  let collapsed = selectable.slice(0, COLLAPSED_OPTIONS)
  // Keep the selected option visible, so the list shows what is filtered.
  const selected = ranked.find(({ id }) => id === value)
  if (selected && !collapsed.includes(selected)) {
    collapsed = [...collapsed.slice(0, COLLAPSED_OPTIONS - 1), selected]
  }
  const visible = collapsible && !expanded ? collapsed : ranked
  // "Show all" is only offered when it adds options the user can choose.
  const showToggle =
    collapsible && (expanded || selectable.length > collapsed.length)

  return (
    <fieldset className="min-w-0">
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
            className={`flex items-center gap-3 py-3 text-sm @4xl:py-1.5 ${disabled ? "text-gray-400" : "cursor-pointer text-gray-900"} ${isSetFilter ? "-mx-2 rounded-lg bg-gray-200 px-2 font-medium" : ""}`}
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
          onClick={() => setExpanded((isExpanded) => !isExpanded)}
          className="ms-7 rounded-sm py-3 text-sm text-gray-700 underline underline-offset-4 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-500 @4xl:py-1.5"
        >
          {expanded ? showLessLabel : showAllLabel}
        </button>
      )}
    </fieldset>
  )
}
