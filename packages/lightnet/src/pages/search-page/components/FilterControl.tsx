import { useI18n } from "../../../i18n/react/use-i18n"
import type { FilterField } from "../hooks/use-filters"
import { setSearchQueryParam } from "../utils/search-query"
import RadioList from "./RadioList"
import Select from "./Select"

// Filters with up to this many options show them as a list, longer ones use a select.
// Decided on all options, not the available ones, so a filter never switches control.
const MAX_LIST_OPTIONS = 20

interface Props {
  filter: FilterField
  /** Compact controls sit in the sidebar, see `SearchInput`. */
  compact?: boolean
}

export default function FilterControl({
  filter: { id, label, allLabel, options, availableOptions, value = "" },
  compact = false,
}: Props) {
  const { t } = useI18n()
  const allOption = { id: "", labelText: allLabel }
  const onChange = (value: string) => setSearchQueryParam(id, value)

  return options.length <= MAX_LIST_OPTIONS ? (
    <RadioList
      label={label}
      value={value}
      onChange={onChange}
      allOption={allOption}
      options={options}
      availableIds={new Set(["", ...availableOptions.map(({ id }) => id)])}
      showAllLabel={`${t("ln.search.show-all")} (${options.length})`}
      showLessLabel={t("ln.search.show-less")}
      compact={compact}
    />
  ) : (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      options={[allOption, ...availableOptions]}
      compact={compact}
    />
  )
}
