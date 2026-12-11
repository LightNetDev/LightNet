import defaultTheme from "tailwindcss/defaultTheme"

const breakpoints = ["base", "sm", "md", "lg"] as const
type Breakpoint = (typeof breakpoints)[number]

export type ColumnCounts = Record<Breakpoint, number>

export const gridColumns = {
  narrow: { base: 2, sm: 3, md: 4, lg: 5 },
  wide: { base: 1, sm: 2, md: 3, lg: 4 },
} satisfies Record<string, ColumnCounts>

export const carouselColumns = {
  narrow: { ...gridColumns.narrow, base: 2.3 },
  wide: { ...gridColumns.wide, base: 1 / 0.85 },
} satisfies Record<string, ColumnCounts>

const gapRem: Record<Breakpoint, number> = { base: 1, sm: 1, md: 2, lg: 2 }

export const columnsClass =
  "gap-[--gap] " +
  "[--columns:var(--columns-base)] [--gap:var(--gap-base)] " +
  "sm:[--columns:var(--columns-sm)] sm:[--gap:var(--gap-sm)] " +
  "md:[--columns:var(--columns-md)] md:[--gap:var(--gap-md)] " +
  "lg:[--columns:var(--columns-lg)] lg:[--gap:var(--gap-lg)]"

export function columnsStyle(columns: ColumnCounts) {
  return breakpoints
    .map(
      (breakpoint) =>
        `--columns-${breakpoint}: ${columns[breakpoint]}; --gap-${breakpoint}: ${gapRem[breakpoint]}rem`,
    )
    .join("; ")
}

const sectionPaddingRem: Record<Breakpoint, number> = {
  base: 2,
  sm: 2,
  md: 4,
  lg: 4,
}
const sectionMaxWidthPx = parseInt(defaultTheme.screens.xl)
const remPx = 16

const breakpointUpperBounds: Record<Breakpoint, string> = {
  base: defaultTheme.screens.sm,
  sm: defaultTheme.screens.md,
  md: defaultTheme.screens.lg,
  lg: defaultTheme.screens.xl,
}

export function imageSizes(columns: ColumnCounts) {
  const fullColumnGaps = (breakpoint: Breakpoint) =>
    Math.floor(columns[breakpoint]) - 1
  const reservedRem = (breakpoint: Breakpoint) =>
    sectionPaddingRem[breakpoint] +
    fullColumnGaps(breakpoint) * gapRem[breakpoint]

  const belowSectionMaxWidth = breakpoints.map(
    (breakpoint) =>
      `(max-width: ${breakpointUpperBounds[breakpoint]}) calc((100vw - ${reservedRem(breakpoint)}rem) / ${columns[breakpoint]})`,
  )
  const atSectionMaxWidthPx = Math.floor(
    (sectionMaxWidthPx - reservedRem("lg") * remPx) / columns.lg,
  )
  return [...belowSectionMaxWidth, `${atSectionMaxWidthPx}px`].join(", ")
}
