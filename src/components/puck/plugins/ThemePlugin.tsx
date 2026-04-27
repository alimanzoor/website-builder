'use client';

import { createUsePuck, type Plugin, type PuckAction } from '@puckeditor/core';
import { Palette } from 'lucide-react';

import { ColorPicker } from '@/components/puck/fields/ColorPicker';
import { FontField } from '@/components/puck/fields/FontField';
import { Separator } from '@/components/ui/separator';
import {
  COLOR_TOKENS,
  FONT_TOKENS,
  normalizeTheme,
  type SiteTheme,
} from '@/lib/theme';

import { config, type AppPuckRootProps } from '../config';

// Selector hook typed against our config so root props (theme) are visible
// on `appState.data.root.props`. The default `createUsePuck()` types root
// as `DefaultRootFieldProps` (no app-specific keys), which is why we pass
// the full Config generic here.
const usePuckSelector = createUsePuck<typeof config>();

// ---------------------------------------------------------------------------
// Panel UI
// ---------------------------------------------------------------------------

function ThemePanel() {
  // Read just the slice we care about — root.props. Subscribing to the
  // whole appState would re-render on every drag/select, defeating the
  // selector pattern.
  const root = usePuckSelector((s) => s.appState.data.root);
  const dispatch = usePuckSelector((s) => s.dispatch);

  // Normalize at the read boundary. Stale data missing a field flows
  // through with defaults, so the UI never reads `undefined`.
  const theme = normalizeTheme(
    (root?.props as Partial<AppPuckRootProps> | undefined)?.theme,
  );

  // Update one token. The dispatch shape is `replaceRoot` with the full
  // `RootData` shape — we preserve the existing root props (including any
  // future non-theme root props) and merge the new theme on top.
  //
  // We cast through `PuckAction` because Puck's exported `dispatch` types
  // `root` against the un-parameterised `RootData<DefaultRootFieldProps>`
  // shape — it doesn't carry our app-specific root props. The runtime is
  // happy with whatever object matches our config; the cast just tells TS
  // that we know what we're storing.
  const update = (patch: Partial<SiteTheme>) => {
    const nextTheme: SiteTheme = { ...theme, ...patch };
    const action: PuckAction = {
      type: 'replaceRoot',
      root: {
        ...root,
        props: {
          ...(root?.props ?? {}),
          theme: nextTheme,
        },
      },
      // Cast the literal because `props.theme` isn't on
      // `DefaultRootFieldProps`. AppPuckRootProps is the runtime truth.
    } as PuckAction;
    dispatch(action);
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <h2 className="text-sm font-semibold">Theme</h2>
        <p className="text-xs text-muted-foreground">
          Brand colors and fonts available to every block.
        </p>
      </div>

      <Separator />

      {/* Colors section */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Colors
        </h3>
        {COLOR_TOKENS.map((token) => (
          <ColorPicker
            key={token.id}
            label={token.label}
            value={theme[token.id]}
            onChange={(next) => update({ [token.id]: next })}
          />
        ))}
      </div>

      <Separator />

      {/* Fonts section */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Fonts
        </h3>
        {FONT_TOKENS.map((token) => {
          // Map token id → which SiteTheme field it edits. Two tokens, two
          // fields — small enough that an explicit map is clearer than a
          // generic indexer.
          const valueKey = token.id === 'heading' ? 'headingFont' : 'bodyFont';
          return (
            <FontField
              key={token.id}
              label={token.label}
              value={theme[valueKey]}
              onChange={(next) => update({ [valueKey]: next })}
            />
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Plugin export
// ---------------------------------------------------------------------------
//
// Puck 0.21's plugin shape (`{ name, label, icon, render, ... }`) is what
// drives the rail panels. The icon shows in the rail; clicking opens the
// panel that `render()` returns. Same shape as `outlinePlugin`,
// `blocksPlugin`, etc. that ship with Puck.
//
// Kept as a function (`themePlugin()`) rather than a const so it composes
// the same way as Puck's built-ins in the `plugins` array (matches the
// existing pattern users will see in Puck docs / examples).
export function themePlugin(): Plugin {
  return {
    name: 'theme',
    label: 'Theme',
    icon: <Palette size={16} />,
    render: () => <ThemePanel />,
  };
}

// Re-export the default theme so callers don't have to thread it through
// from `@/lib/theme` separately when they need both.
export { DEFAULT_THEME } from '@/lib/theme';
