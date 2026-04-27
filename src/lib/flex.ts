import type { ResponsiveValue } from './breakpoints'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// Horizontal = column-gap (space between children along the main axis in a row
// layout). Vertical = row-gap (space between wrapped rows or column items).
// Matching CSS's column-gap / row-gap naming so the mapping at render time
// is a direct lookup rather than a conceptual flip.
export type FlexGap = {
  horizontal: number
  vertical: number
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Extracts one axis of a per-breakpoint FlexGap into a plain
// ResponsiveValue<number> suitable for passing to generateResponsiveCSS.
// Undefined breakpoints are propagated as undefined (not emitted) so the
// CSS cascade handles inheritance — same mobile-first rule as all other
// responsive values in the app.
export function extractGapAxis(
  gap: ResponsiveValue<FlexGap>,
  axis: 'horizontal' | 'vertical',
): ResponsiveValue<number> {
  return {
    mobile: gap.mobile[axis],
    ...(gap.tablet !== undefined && { tablet: gap.tablet[axis] }),
    ...(gap.desktop !== undefined && { desktop: gap.desktop[axis] }),
  }
}
