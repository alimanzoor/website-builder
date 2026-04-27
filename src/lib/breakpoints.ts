export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

export type ResponsiveValue<T> = {
  mobile: T
  tablet?: T
  desktop?: T
}

// Structured 4-side spacing for padding/margin. Stored as numbers (px units
// applied at render). Lives here for now alongside ResponsiveValue since both
// are plumbing for responsive style fields; if more shape types accumulate
// they can move to a dedicated `style-types.ts`.
export type Spacing = {
  top: number
  right: number
  bottom: number
  left: number
}

export function spacingToShorthand(s: Spacing): string {
  return `${s.top}px ${s.right}px ${s.bottom}px ${s.left}px`
}

// Structured 4-corner border radius. Stored as numbers (px units applied at
// render). Mirrors the Spacing pattern. Corner order in the type matches the
// CSS `border-radius` shorthand so borderRadiusToShorthand is a direct
// property lookup with no rearrangement: top-left, top-right, bottom-right,
// bottom-left (clockwise from the top-left corner).
export type BorderRadius = {
  topLeft: number
  topRight: number
  bottomRight: number
  bottomLeft: number
}

export function borderRadiusToShorthand(r: BorderRadius): string {
  return `${r.topLeft}px ${r.topRight}px ${r.bottomRight}px ${r.bottomLeft}px`
}

// Mobile-first cascade: an undefined breakpoint inherits from the next-smaller
// defined one, mirroring how min-width media queries layer on top of each other.
export function resolveResponsiveValue<T>(
  value: ResponsiveValue<T>,
  breakpoint: Breakpoint,
): T {
  if (breakpoint === "desktop") {
    return value.desktop ?? value.tablet ?? value.mobile
  }
  if (breakpoint === "tablet") {
    return value.tablet ?? value.mobile
  }
  return value.mobile
}
