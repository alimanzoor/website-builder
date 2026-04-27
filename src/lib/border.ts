// Structured 4-side border (width + color) and the helper that flattens it
// to a CSS shorthand string. Lives in its own file (rather than alongside
// Spacing/BorderRadius in breakpoints.ts) because the color side depends on
// the theme system — keeping breakpoints.ts free of theme imports preserves
// its role as the lowest-level structural-shape primitive.
//
// Width is per-side numbers (px units applied at render). Color is a
// ThemeColorValue so borders participate in the brand theme alongside
// every other color surface (Section background, Heading text, etc.).
import { resolveThemeColor, type SiteTheme, type ThemeColorValue } from "./theme"

export type BorderWidth = {
  top: number
  right: number
  bottom: number
  left: number
}

export type Border = {
  width: BorderWidth
  color: ThemeColorValue
}

// Returns a CSS `border` shorthand. When all four widths are 0 we return
// the keyword `"none"` — semantically clearer than `"0px 0px 0px 0px solid <color>"`
// and avoids the browser allocating an invisible border layer for nothing.
//
// Otherwise: `"<top> <right> <bottom> <left> solid <color>"`. The CSS
// `border-width` shorthand accepts four numeric values in clockwise order
// (top, right, bottom, left), so this composes directly with `solid` +
// color into the full `border` shorthand.
//
// `themeColor` is the already-resolved CSS color string — we take it as a
// parameter rather than calling `resolveThemeColor` here so callers can
// resolve once and reuse (the typical pattern for blocks that read theme
// once at the top of their render). For convenience there's also
// `borderToCSSWithTheme` below which resolves internally.
export function borderToCSS(border: Border, themeColor: string): string {
  const w = border.width
  if (w.top === 0 && w.right === 0 && w.bottom === 0 && w.left === 0) {
    return "none"
  }
  return `${w.top}px ${w.right}px ${w.bottom}px ${w.left}px solid ${themeColor}`
}

// Convenience wrapper for callers that have a theme handy but haven't
// resolved the color yet.
export function borderToCSSWithTheme(border: Border, theme: SiteTheme): string {
  return borderToCSS(border, resolveThemeColor(border.color, theme))
}

// Default — no border. Used by block defaultProps.
export const DEFAULT_BORDER: Border = {
  width: { top: 0, right: 0, bottom: 0, left: 0 },
  color: { mode: "custom", customHex: "#000000" },
}
