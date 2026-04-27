// Font registry — the single source of truth for theme-aware fonts.
//
// Why a registry, not just inline CSS variables? Three reasons:
// 1. Stored data is an `id` (e.g. "cormorant"), not a CSS string. Ids are
//    short, readable, and stable across font swaps. Renaming a CSS variable
//    or swapping the foundry doesn't break stored sites.
// 2. The FontField + ThemeFontField primitives need metadata (display name,
//    category) to render category-grouped pickers; the registry is where
//    that metadata lives.
// 3. `resolveFontCSS` is the one bottleneck where unknown / undefined ids
//    fall back to a system font. No block has to write its own fallback.
//
// To add a new font: load it in `src/app/layout.tsx` via next/font, then
// add an entry here referencing the same `--var-name`. Nothing else needs
// to change.

export type FontCategory = 'serif' | 'sans' | 'display' | 'script';

export type FontFamily = {
  id: string;
  name: string;
  // Full `font-family` value — variable plus generic fallback. The fallback
  // is the genericism the font belongs to so even before/without the web
  // font loading the layout doesn't reflow into Times.
  cssValue: string;
  category: FontCategory;
};

export const FONT_FAMILIES: FontFamily[] = [
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    cssValue: 'var(--font-cormorant), serif',
    category: 'serif',
  },
  {
    id: 'jost',
    name: 'Jost',
    cssValue: 'var(--font-jost), sans-serif',
    category: 'sans',
  },
];

// Defined in display order. `getFontsByCategory` filters this list to one
// category at a time; the FontField uses the order here for picker groups
// and skips groups that turn up empty (e.g. "Display", "Script" today).
export const FONT_CATEGORIES: { id: FontCategory; label: string }[] = [
  { id: 'serif', label: 'Serif' },
  { id: 'sans', label: 'Sans-serif' },
  { id: 'display', label: 'Display' },
  { id: 'script', label: 'Script' },
];

// O(n) over a tiny list — not worth indexing. Returning `undefined` for
// unknown ids lets callers decide between a "missing font" UI state vs.
// a fallback render (the picker uses the former, the renderer the latter).
export function getFontById(id: string): FontFamily | undefined {
  return FONT_FAMILIES.find((f) => f.id === id);
}

export function getFontsByCategory(category: FontCategory): FontFamily[] {
  return FONT_FAMILIES.filter((f) => f.category === category);
}

// The standard fallback. Used when a stored id has been removed from the
// registry, when the id is unset, or anywhere we'd otherwise need a
// hand-written fallback string. Never throws — render paths can call this
// without a try/catch.
const SYSTEM_FALLBACK = 'system-ui, sans-serif';

export function resolveFontCSS(id: string | undefined): string {
  if (!id) return SYSTEM_FALLBACK;
  return getFontById(id)?.cssValue ?? SYSTEM_FALLBACK;
}
