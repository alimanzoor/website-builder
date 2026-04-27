'use client';

import { type CSSProperties, type ReactNode } from 'react';

import { resolveFontCSS } from '@/lib/fonts';
import {
  normalizeTheme,
  ThemeProvider,
  type SiteTheme,
} from '@/lib/theme';

// Page-level wrapper for everything Puck renders. Two parallel surfaces
// expose the theme to descendants:
//
//   1. CSS variables on the wrapper div (`--theme-primary`, etc.). Best
//      for raw CSS situations — the generated CSS in `<style>` tags can
//      reference `var(--theme-primary)` without a context read, and inline
//      styles on plain HTML inside blocks can do the same.
//
//   2. React context (`useTheme()`). Best for blocks that need to make
//      conditional decisions based on the resolved value (e.g. "darken
//      this color by 10%") or for fields that need to render a swatch.
//
// They're not redundant — they serve different audiences. A block that
// only needs to set `color: var(--theme-text)` doesn't have to call
// `useTheme()`; a block that wants a token's resolved hex string does.
//
// Both are populated from the same normalised theme object so they can't
// diverge.
export type RootProps = {
  theme: SiteTheme;
};

export function RootRenderer({
  children,
  theme,
}: RootProps & { children: ReactNode }) {
  // Defensive normalization at the boundary. Persisted data may predate
  // a new token (e.g. we add `accent` later); normalizeTheme fills in
  // defaults so downstream code never reads `undefined` from the theme.
  const safe = normalizeTheme(theme);

  // Cast through CSSProperties via Record because TS's CSSProperties
  // doesn't allow custom CSS variable keys directly. The runtime accepts
  // them; this is purely a type ergonomics quirk.
  // The `background` token doubles as the page body background — actually
  // paint it here so the user-built site has a colored surface, not just
  // a CSS variable that nothing reads. `min-height` stretches the wrapper
  // to fill its parent so the color is visible on short pages too. Body
  // text inherits the body-font token so plain text in blocks (or a
  // future Text block) picks up the brand typeface by default.
  const wrapperStyle: CSSProperties = {
    ['--theme-primary' as string]: safe.primary,
    ['--theme-secondary' as string]: safe.secondary,
    ['--theme-text' as string]: safe.text,
    ['--theme-background' as string]: safe.background,
    ['--theme-heading-font' as string]: resolveFontCSS(safe.headingFont),
    ['--theme-body-font' as string]: resolveFontCSS(safe.bodyFont),
    background: safe.background,
    color: safe.text,
    fontFamily: resolveFontCSS(safe.bodyFont),
    minHeight: '100%',
  } as CSSProperties;

  return (
    <ThemeProvider value={safe}>
      <div style={wrapperStyle}>{children}</div>
    </ThemeProvider>
  );
}

export default RootRenderer;
