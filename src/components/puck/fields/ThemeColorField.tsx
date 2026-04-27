'use client';

import { createUsePuck } from '@puckeditor/core';

import { config } from '@/components/puck/config';
import { ColorPicker } from '@/components/puck/fields/ColorPicker';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  COLOR_TOKENS,
  normalizeTheme,
  normalizeThemeColor,
  resolveColorToken,
  type ColorToken,
  type SiteTheme,
  type ThemeColorValue,
} from '@/lib/theme';

// Field renders run in Puck's right sidebar, which sits outside the Puck
// render tree where RootRenderer provides ThemeContext. `useTheme()` would
// therefore fall back to DEFAULT_THEME, leaving the dropdown swatches
// frozen on the default palette regardless of the user's Theme rail edits.
// Subscribe to Puck app state directly instead — same pattern ThemePlugin
// uses for the Theme rail itself.
const usePuckSelector = createUsePuck<typeof config>();

export type ThemeColorFieldProps = {
  value: ThemeColorValue;
  onChange: (value: ThemeColorValue) => void;
  label?: string;
};

// Theme-aware color wrapper. The "Use theme" checkbox toggles between two
// renders that share the same data shape:
//
//   custom  → ColorPicker editing customHex
//   theme   → Select listing theme tokens; resolved color shown as a swatch
//
// Toggling is non-destructive — `customHex` is preserved across the
// boundary so flipping back restores the user's last manual value rather
// than jumping to a default. Same pattern as SpacingField "Same all".
export function ThemeColorField({
  value,
  onChange,
  label,
}: ThemeColorFieldProps) {
  // Always normalize on read — the field could be wired to a block whose
  // stored data predates this prop type (string from old Section data, or
  // a partial object). normalizeThemeColor handles both.
  const v = normalizeThemeColor(value);
  // Read live theme from Puck app state (see module-level comment for why
  // we don't use ThemeContext here). normalizeTheme falls back per-field
  // when data is partial or missing, so swatches always render against a
  // valid SiteTheme.
  const root = usePuckSelector((s) => s.appState.data.root);
  const theme = normalizeTheme(
    (root?.props as { theme?: SiteTheme } | undefined)?.theme,
  );
  // Stable id for the checkbox label association. Derived from the label
  // text rather than a random uuid so React's render-stable a11y wiring
  // matches across re-renders. Two ThemeColorFields with the same label
  // on the same page would clash — fine for our usage (each block has at
  // most one "Background", one "Text color", etc.) and the cost of more
  // robustness here isn't worth the complexity.
  const checkboxId = `theme-color-${(label ?? 'value').toLowerCase().replace(/\s+/g, '-')}`;

  const onToggle = (checked: boolean) => {
    if (checked) {
      // custom → theme. Leave themeToken undefined; the user picks one
      // next. customHex is preserved verbatim.
      onChange({ ...v, mode: 'theme' });
    } else {
      // theme → custom. Drop themeToken (no longer relevant); customHex is
      // already the source of truth in custom mode.
      onChange({ mode: 'custom', customHex: v.customHex });
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">
          {label ?? 'Color'}
        </span>
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={checkboxId}
            checked={v.mode === 'theme'}
            onCheckedChange={(c) => onToggle(c === true)}
          />
          Use theme
        </label>
      </div>

      {v.mode === 'theme' ? (
        <Select
          value={v.themeToken ?? ''}
          onValueChange={(token) =>
            onChange({ ...v, themeToken: token as ColorToken })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose token..." />
          </SelectTrigger>
          <SelectContent>
            {COLOR_TOKENS.map((token) => {
              const resolved = resolveColorToken(theme, token.id);
              return (
                <SelectItem key={token.id} value={token.id}>
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden
                      // Checkered fallback so semi-transparent token colors
                      // (e.g. a future overlay token) read as transparent
                      // rather than white.
                      className="size-4 rounded border border-border bg-[repeating-conic-gradient(#d1d5db_0%_25%,#ffffff_0%_50%)] bg-size-[6px_6px]"
                    >
                      <span
                        className="block size-full rounded"
                        style={{ background: resolved }}
                      />
                    </span>
                    {token.label}
                  </span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      ) : (
        <ColorPicker
          value={v.customHex}
          onChange={(next) => onChange({ ...v, customHex: next })}
        />
      )}
    </div>
  );
}
