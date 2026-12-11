import { useI18n } from "../../../i18n/react/use-i18n"
import type { FilterField } from "../hooks/use-filters"
import { CLEARED } from "../utils/search-query"
import RadioList from "./RadioList"
import Select from "./Select"

const MAX_LIST_OPTIONS = 20

interface Props {
  filter: FilterField
  onChange: (value: string) => void
  placement: "sidebar" | "panel"
}

export default function FilterControl({
  filter: { label, allLabel, options, availableOptions, value = CLEARED },
  onChange,
  placement,
}: Props) {
  const { t } = useI18n()
  const allOption = { id: CLEARED, labelText: allLabel }

  return options.length <= MAX_LIST_OPTIONS ? (
    <RadioList
      label={label}
      value={value}
      onChange={onChange}
      allOption={allOption}
      options={options}
      availableIds={
        new Set([allOption.id, ...availableOptions.map(({ id }) => id)])
      }
      showAllLabel={`${t("ln.show-all")} (${options.length})`}
      showLessLabel={t("ln.show-less")}
      placement={placement}
    />
  ) : (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      options={[allOption, ...availableOptions]}
      placement={placement}
    />
  )
}
