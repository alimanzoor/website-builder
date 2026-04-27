'use client';

import { createUsePuck } from '@puckeditor/core';

import { BREAKPOINTS, type Breakpoint } from './breakpoints';

// Selector-based Puck hook. Puck warns at runtime if you call `usePuck()`
// without a selector ("may cause unnecessary re-renders") because the
// no-arg variant subscribes to the entire store and re-renders on every
// change. createUsePuck() returns a hook that runs your selector against
// the store and only re-renders when the selected slice changes.
//
// Created at module scope (not per-call) — the factory itself does no work
// per render, but allocating a new selector hook each render would be silly.
const usePuckSelector = createUsePuck();

// Map Puck's active viewport WIDTH (number | "100%") to one of our 3
// breakpoints. mobile-first cascade — same rule the generated CSS uses, so
// the sidebar UI matches what the canvas shows.
function widthToBreakpoint(width: number | '100%'): Breakpoint {
  if (width === '100%') return 'desktop';
  if (width >= BREAKPOINTS.desktop) return 'desktop';
  if (width >= BREAKPOINTS.tablet) return 'tablet';
  return 'mobile';
}

/**
 * Returns the currently active editor viewport as one of our app breakpoints.
 *
 * IMPORTANT: must only be called inside Puck's React tree (custom field
 * `render` functions, `overrides.*` render functions, child blocks). Outside
 * that tree there is no PuckContext and `usePuck()` will throw. For
 * components rendered above `<Puck>` or in routes that don't host Puck,
 * read the viewport via a prop instead.
 *
 * Reads `appState.ui.viewports.current.width` and bucket-maps it against
 * our app breakpoints (mobile: 0, tablet: 768, desktop: 1024). If Puck has
 * not yet populated viewport state, falls back to "desktop".
 */
export function usePuckViewport(): Breakpoint {
  // Subscribe ONLY to the active viewport width. The component re-renders
  // when the user clicks the mobile/tablet/desktop switcher and not when
  // unrelated slices of Puck state change (drag selection, sidebar toggles,
  // editor history, etc.).
  const width = usePuckSelector(
    (s) => s.appState?.ui?.viewports?.current?.width,
  );
  if (width === undefined) return 'desktop';
  return widthToBreakpoint(width);
}
