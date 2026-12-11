/**
 * @param className containing a lucide icon name prefixed with 'lucide--'
 * @param ariaLabel label for screen readers. An empty string hides the icon from them.
 * @param flipIcon mirrors the icon horizontally, e.g. for RTL layouts.
 * @see https://lucide.dev/icons/ for available icons
 */
export default function Icon({
  className,
  ariaLabel,
  flipIcon,
}: {
  className: string
  ariaLabel: string
  flipIcon?: boolean
}) {
  return (
    <span
      className={`iconify text-2xl ${className} ${flipIcon && "scale-x-[-1]"}`}
      aria-label={ariaLabel || undefined}
      aria-hidden={!ariaLabel}
      role={ariaLabel ? "img" : undefined}
    />
  )
}
