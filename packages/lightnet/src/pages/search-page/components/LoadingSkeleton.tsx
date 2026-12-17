import ChevronRightIcon from "lucide-react/icons/chevron-right"

import { useI18n } from "../../../i18n/react/use-i18n"
import { ROW_HEIGHT_CLASS } from "./row-height"

export default function LoadingSkeleton() {
  const { direction } = useI18n()
  const iconDirectionClass = direction === "rtl" ? "scale-x-[-1]" : ""

  return (
    <ul>
      {Array.from({ length: 8 }, (_, index) => (
        <li
          key={index}
          className={`flex animate-pulse items-center overflow-hidden py-2 ${ROW_HEIGHT_CLASS}`}
        >
          <div className="size-28 shrink-0 rounded-lg bg-gray-200 sm:size-40"></div>
          <div className="ms-5 flex grow flex-col gap-3 sm:ms-10">
            <div className="h-4 w-1/2 rounded-md bg-gray-200 md:h-6"></div>
            <div className="h-4 w-3/4 rounded-md bg-gray-200 md:h-6"></div>
            <div className="h-4 w-5/6 rounded-md bg-gray-200 md:h-6"></div>
          </div>
          <ChevronRightIcon
            className={`my-auto -me-2 ms-2 hidden shrink-0 text-gray-300 sm:block ${iconDirectionClass}`}
          />
        </li>
      ))}
    </ul>
  )
}
