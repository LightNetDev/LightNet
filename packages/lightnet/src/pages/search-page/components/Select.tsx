type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  options: { id: string; labelText: string }[]
  placement: "sidebar" | "panel"
}

export default function Select({
  label,
  value,
  onChange,
  options,
  placement,
}: Props) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-xs font-bold uppercase text-gray-600">
        {label}
      </span>
      <div
        className={`rounded-2xl border border-gray-300 bg-white py-2 outline outline-2 outline-offset-2 outline-transparent transition-all ease-in-out focus-within:outline-gray-300 ${placement === "sidebar" ? "-mx-2 pe-3 ps-2" : "px-3"}`}
      >
        <select
          className={`block h-6 w-full min-w-0 bg-white text-base leading-6 focus:outline-none md:text-sm ${value ? "text-gray-900" : "text-gray-500"}`}
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
        >
          {options.map(({ id, labelText }) => (
            <option key={id} value={id} className="text-gray-900">
              {labelText}
            </option>
          ))}
        </select>
      </div>
    </label>
  )
}
