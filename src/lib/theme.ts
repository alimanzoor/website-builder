'use client';

import { createContext, useContext } from 'react';

import { resolveFontCSS } from './fonts';

// ---------------------------------------------------------------------------
// Tokens
// ---------------------------------------------------------------------------

// Why so few tokens? Restaurant brand identities are usually narrow — one
// or two accent colors, one heading face, one body face. Starting small
// lets us deliver a useful "Theme" panel without overwhelming users; we
// can add more tokens (heading-2 color, link color, etc.) once we have
// signal that they're needed. Adding a token is non-breaking — old data
// passes through `normalizeTheme` and inherits the new default.
export type ColorToken = 'primary' | 'secondary' | 'text' | 'background';
export type FontToken = 'heading' | 'body';

export type SiteTheme = {
  primary: string;
  secondary: string;
  text: string;
  background: string;
  // Stored as font ids (see `src/lib/fonts.ts`). We resolve to a CSS
  // font-family string at the render boundary so changes to the registry
  // (e.g. variable rename) don't require a data migration.
  headingFont: string;
  bodyFont: string;
};

export const COLOR_TOKENS: { id: ColorToken; label: string }[] = [
  { id: 'primary', label: 'Primary color' },
  { id: 'secondary', label: 'Secondary color' },
  { id: 'text', label: 'Text color' },
  // The `background` id is also the page body background — RootRenderer
  // paints the page surface with this token. Label reflects that role.
  { id: 'background', label: 'Body background' },
];

export const FONT_TOKENS: { id: FontToken; label: string }[] = [
  { id: 'heading', label: 'Heading font' },
  { id: 'body', label: 'Body font' },
];

// Sensible-default palette. Picked for restaurant feel: teal primary
// (warm-cool neutral that reads well on both light and dark sections),
// mustard secondary (food-adjacent without screaming "fast food"), dark
// gray text (softer than pure black on cream backgrounds), white bg.
// Cormorant for headings, Jost for body — a classic serif-display + clean
// sans pairing.
export const DEFAULT_THEME: SiteTheme = {
  primary: '#0f766e',
  secondary: '#d4a017',
  text: '#1f2937',
  background: '#ffffff',
  headingFont: 'cormorant',
  bodyFont: 'jost',
};

// ---------------------------------------------------------------------------
// Token resolution
// ---------------------------------------------------------------------------

export function resolveColorToken(theme: SiteTheme, token: ColorToken): string {
  return theme[token];
}

export function resolveFontToken(theme: SiteTheme, token: FontToken): string {
  // Map abstract token → registry id → CSS font-family string. Two hops on
  // purpose: the token names ("heading"/"body") describe semantic role, the
  // ids ("cormorant"/"jost") name the typeface.
  const id = token === 'heading' ? theme.headingFont : theme.bodyFont;
  return resolveFontCSS(id);
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

// Default value matches DEFAULT_THEME so components rendered outside any
// `<RootRenderer>` (e.g. tests, isolated previews) get sane fonts/colors
// rather than `undefined`. Blocks should never check whether the provider
// is present — `useTheme()` always returns a valid SiteTheme.
const ThemeContext = createContext<SiteTheme>(DEFAULT_THEME);

export const ThemeProvider = ThemeContext.Provider;

export function useTheme(): SiteTheme {
  return useContext(ThemeContext);
}

// ---------------------------------------------------------------------------
// Theme-aware field values
// ---------------------------------------------------------------------------
//
// Why two-mode values rather than just storing a token id? Per-block
// override is the common case — a Section can use the page background
// token AND a one-off card section can use a specific cream. Having
// "custom" be a first-class mode (not "pick a token, otherwise fall back")
// keeps both intents legible in storage and lets the field UI mirror the
// SpacingField "Same all" toggle pattern without surprises.
//
// `customHex` / `customId` are always present (even in theme mode) so
// toggling theme→custom restores the user's last manual value rather than
// jumping to a default. This is the same non-destructive toggle pattern
// the rest of the editor uses.

export type ThemeColorValue = {
  mode: 'custom' | 'theme';
  // Always set, regardless of mode. The "remembered" custom value.
  customHex: string;
  // Only meaningful in mode === 'theme'. Optional so a freshly-flipped
  // theme-mode field can render a "Choose..." placeholder until the user
  // picks a token.
  themeToken?: ColorToken;
};

export type ThemeFontValue = {
  mode: 'custom' | 'theme';
  customId: string;
  themeToken?: FontToken;
};

// Common defaults exported for use in block defaultProps. The naming makes
// intent obvious at the call site:
//   background: DEFAULT_THEME_COLOR_BG  → "this should be the page bg"
//   text:       DEFAULT_THEME_COLOR_CUSTOM → "user provides a value"
export const DEFAULT_THEME_COLOR_CUSTOM: ThemeColorValue = {
  mode: 'custom',
  customHex: '#000000',
};

export const DEFAULT_THEME_COLOR_BG: ThemeColorValue = {
  mode: 'theme',
  customHex: '#ffffff',
  themeToken: 'background',
};

export const DEFAULT_THEME_COLOR_TEXT: ThemeColorValue = {
  mode: 'theme',
  customHex: '#1f2937',
  themeToken: 'text',
};

export const DEFAULT_THEME_FONT_HEADING: ThemeFontValue = {
  mode: 'theme',
  customId: 'cormorant',
  themeToken: 'heading',
};

export const DEFAULT_THEME_FONT_BODY: ThemeFontValue = {
  mode: 'theme',
  customId: 'jost',
  themeToken: 'body',
};

// Resolve a ThemeColorValue → final CSS color string.
//
// Three branches, in priority order:
//   1. mode === 'custom'  → customHex (the user-typed value wins)
//   2. mode === 'theme' && themeToken set → theme[token] (token lookup)
//   3. mode === 'theme' && no token yet → customHex (fallback to last
//      known custom value while the picker placeholder shows). Keeps the
//      block from rendering as `undefined` background between toggle and
//      token-pick.
export function resolveThemeColor(
  value: ThemeColorValue,
  theme: SiteTheme,
): string {
  if (value.mode === 'custom') return value.customHex;
  if (value.themeToken) return resolveColorToken(theme, value.themeToken);
  return value.customHex;
}

export function resolveThemeFont(
  value: ThemeFontValue,
  theme: SiteTheme,
): string {
  if (value.mode === 'custom') return resolveFontCSS(value.customId);
  if (value.themeToken) return resolveFontToken(theme, value.themeToken);
  return resolveFontCSS(value.customId);
}

// ---------------------------------------------------------------------------
// Normalizers (defense against legacy / partial data on read)
// ---------------------------------------------------------------------------

// Coerce arbitrary stored values into a valid ThemeColorValue. Handles:
//   - raw string ("transparent" or "#ff0000") from pre-theme data → custom
//   - missing fields on a partial object → defaults from
//     DEFAULT_THEME_COLOR_CUSTOM
//   - completely absent / non-object → DEFAULT_THEME_COLOR_CUSTOM
//
// Centralised here so block-level normalizers don't each reinvent it.
export function normalizeThemeColor(
  value: unknown,
  fallback: ThemeColorValue = DEFAULT_THEME_COLOR_CUSTOM,
): ThemeColorValue {
  if (typeof value === 'string') {
    // Legacy: blocks stored a raw color string before this migration.
    // Promote it into a custom-mode ThemeColorValue. Also covers the
    // sentinel "transparent" — ColorPicker accepts that string and
    // resolveThemeColor returns it through verbatim, so the section keeps
    // its transparent background until the user picks a real value.
    return { mode: 'custom', customHex: value };
  }
  if (!value || typeof value !== 'object') return fallback;
  const v = value as Partial<ThemeColorValue>;
  return {
    mode: v.mode === 'theme' ? 'theme' : 'custom',
    customHex: typeof v.customHex === 'string' ? v.customHex : fallback.customHex,
    themeToken: v.themeToken,
  };
}

export function normalizeThemeFont(
  value: unknown,
  fallback: ThemeFontValue = DEFAULT_THEME_FONT_BODY,
): ThemeFontValue {
  if (typeof value === 'string') {
    // Legacy: a raw font id stored before themeing.
    return { mode: 'custom', customId: value };
  }
  if (!value || typeof value !== 'object') return fallback;
  const v = value as Partial<ThemeFontValue>;
  return {
    mode: v.mode === 'theme' ? 'theme' : 'custom',
    customId: typeof v.customId === 'string' ? v.customId : fallback.customId,
    themeToken: v.themeToken,
  };
}

// Coerce a partial / missing root theme to a complete SiteTheme. Called
// at the RootRenderer boundary so blocks downstream can rely on every
// token being defined, even when the persisted data predates a token.
export function normalizeTheme(value: unknown): SiteTheme {
  if (!value || typeof value !== 'object') return DEFAULT_THEME;
  const v = value as Partial<SiteTheme>;
  return {
    primary: typeof v.primary === 'string' ? v.primary : DEFAULT_THEME.primary,
    secondary:
      typeof v.secondary === 'string' ? v.secondary : DEFAULT_THEME.secondary,
    text: typeof v.text === 'string' ? v.text : DEFAULT_THEME.text,
    background:
      typeof v.background === 'string'
        ? v.background
        : DEFAULT_THEME.background,
    headingFont:
      typeof v.headingFont === 'string'
        ? v.headingFont
        : DEFAULT_THEME.headingFont,
    bodyFont:
      typeof v.bodyFont === 'string' ? v.bodyFont : DEFAULT_THEME.bodyFont,
  };
}
