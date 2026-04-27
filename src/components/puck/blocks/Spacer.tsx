'use client';

import { type ComponentConfig, type PuckComponent } from '@puckeditor/core';

import { Input } from '@/components/ui/input';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import {
  resolveResponsiveValue,
  spacingToShorthand,
  type ResponsiveValue,
  type Spacing,
} from '@/lib/breakpoints';
import {
  generateResponsiveCSS,
  type ResponsiveStyles,
} from '@/lib/css-generator';
import {
  DEFAULT_THEME_COLOR_BG,
  normalizeThemeColor,
  resolveThemeColor,
  useTheme,
  type ThemeColorValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// `fixed` — element gets explicit per-breakpoint height/width (in px).
// `flexible` — element flexes to fill leftover space inside a flex parent
//   (`flex: 1`). When the parent isn't a flex container the element just
//   sits at zero size, which is harmless — see render comment.
export type SpacerMode = 'fixed' | 'flexible';

export type SpacerProps = {
  mode: SpacerMode;
  // px per breakpoint. Used only in `fixed` mode.
  height: ResponsiveValue<number>;
  // px per breakpoint. Used only in `fixed` mode. `0` is the sentinel for
  // "auto" (full width when the spacer is a block-level child) — same
  // convention as Section/Block dimensions.
  width: ResponsiveValue<number>;
  // Optional tint. Defaults to the theme background token, which renders
  // as transparent-equivalent against most page backgrounds. Useful for
  // divider-style spacers (set to a contrast token to draw a visible bar
  // between sections). Applies in both fixed and flexible modes.
  background: ThemeColorValue;
  margin: ResponsiveValue<Spacing>;
};

// ---------------------------------------------------------------------------
// Render helpers
// ---------------------------------------------------------------------------

// Height: always emit `${n}px`. Negative or NaN inputs are clamped to 0
// at the field layer; here we just trust the value.
function heightNumberToCss(n: number): string {
  return `${Math.max(0, Number.isFinite(n) ? n : 0)}px`;
}

// Width: 0 → "auto" (block-level full width); otherwise px. Same sentinel
// pattern Section's height field uses (0 = auto).
function widthNumberToCss(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return 'auto';
  return `${n}px`;
}

function dimensionResponsiveToString(
  rv: ResponsiveValue<number> | undefined,
  toCss: (n: number) => string,
): ResponsiveValue<string> {
  const safe: ResponsiveValue<number> = rv ?? { mobile: 0 };
  const out: ResponsiveValue<string> = {
    mobile: toCss(safe.mobile ?? 0),
  };
  if (safe.tablet !== undefined) out.tablet = toCss(safe.tablet);
  if (safe.desktop !== undefined) out.desktop = toCss(safe.desktop);
  return out;
}

function normalizeSpacing(value: unknown): Spacing {
  if (
    value &&
    typeof value === 'object' &&
    'top' in value &&
    'right' in value &&
    'bottom' in value &&
    'left' in value &&
    Number.isFinite((value as Spacing).top) &&
    Number.isFinite((value as Spacing).right) &&
    Number.isFinite((value as Spacing).bottom) &&
    Number.isFinite((value as Spacing).left)
  ) {
    return value as Spacing;
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

function spacingResponsiveToString(
  rv: ResponsiveValue<Spacing> | undefined,
): ResponsiveValue<string> {
  const safe: ResponsiveValue<Spacing> = rv ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const out: ResponsiveValue<string> = {
    mobile: spacingToShorthand(normalizeSpacing(safe.mobile)),
  };
  if (safe.tablet)
    out.tablet = spacingToShorthand(normalizeSpacing(safe.tablet));
  if (safe.desktop)
    out.desktop = spacingToShorthand(normalizeSpacing(safe.desktop));
  return out;
}

// ---------------------------------------------------------------------------
// Editor-only indicator
// ---------------------------------------------------------------------------

// Rendered only when the spacer would otherwise be invisible / unselectable
// in the canvas:
//   - flexible mode: flex sizing depends on the parent; outside a flex
//     container or with no leftover space the spacer collapses to 0×0.
//     Always show.
//   - fixed mode: height or width at the active viewport is 0 (where 0 is
//     also the "auto" sentinel for width). A 0×N or N×0 spacer is a single
//     line that's hard to find and click.
//
// Wrapped as its own component so `usePuckViewport` only runs inside the
// editor's Puck React tree — safe to mount conditionally because the hook
// would throw in the public preview render path.
function EditorIndicator({
  isFlex,
  height,
  width,
}: {
  isFlex: boolean;
  height: ResponsiveValue<number>;
  width: ResponsiveValue<number>;
}) {
  const bp = usePuckViewport();

  let show = isFlex;
  if (!isFlex) {
    const activeH = resolveResponsiveValue(height, bp);
    const activeW = resolveResponsiveValue(width, bp);
    show = activeH === 0 || activeW === 0;
  }

  if (!show) return null;
  return (
    <div
      className={cn(
        'spacer-editor-indicator',
        isFlex && 'spacer-editor-indicator--flexible',
      )}
    >
      {isFlex ? '↔ Flexible spacer' : '↕ Spacer'}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Spacer: PuckComponent<SpacerProps> = ({
  id,
  mode,
  height,
  width,
  background,
  margin,
  puck,
}) => {
  const theme = useTheme();
  const isEditing = puck?.isEditing ?? false;
  const isFlex = mode === 'flexible';
  // Resolve once per render. `normalizeThemeColor` heals any legacy/raw
  // values stored before the field was added so old Spacer instances
  // don't crash on the first render after upgrade.
  const resolvedBg = resolveThemeColor(normalizeThemeColor(background), theme);

  const styles: ResponsiveStyles = {
    margin: spacingResponsiveToString(margin),
  };
  if (!isFlex) {
    styles.height = dimensionResponsiveToString(height, heightNumberToCss);
    styles.width = dimensionResponsiveToString(width, widthNumberToCss);
  }
  const css = generateResponsiveCSS(id, styles);

  return (
    <>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div
        // Decorative — purely a layout aid. Screen readers should skip
        // it entirely regardless of whether it has a visible indicator
        // in the editor.
        aria-hidden="true"
        data-puck-id={id}
        // In flexible mode `flex: 1` makes the spacer absorb leftover
        // space inside a flex parent. `minWidth: 0` avoids the classic
        // flex gotcha where a flex item refuses to shrink below its
        // content's intrinsic min-width — Spacer has no real content,
        // but the editor indicator is content for layout purposes, so
        // pinning min-width to 0 keeps shrink behaviour predictable.
        // Outside a flex parent the rule is inert (browsers ignore
        // `flex` on non-flex children), so flexible Spacers placed in
        // a block context just sit at zero size — harmless.
        // Background is non-responsive, so it stays inline on the
        // element rather than going through generateResponsiveCSS.
        style={
          isFlex
            ? { flex: 1, minWidth: 0, background: resolvedBg }
            : { background: resolvedBg }
        }
      >
        {isEditing && (
          <EditorIndicator
            isFlex={isFlex}
            height={height ?? { mobile: 0 }}
            width={width ?? { mobile: 0 }}
          />
        )}
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// Field-render helpers (sidebar UI)
// ---------------------------------------------------------------------------

// Two-button toggle for `mode`. Highlighted button is the active mode.
// Helper text below shifts with the selection so users learn the flexible
// mode constraint without having to discover it by trial.
function ModeFieldRender({
  value,
  onChange,
}: {
  value: SpacerMode | undefined;
  onChange: (v: SpacerMode) => void;
}) {
  const active: SpacerMode = value ?? 'fixed';
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Mode</span>
      <div className="flex gap-1">
        {(['fixed', 'flexible'] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={active === m}
            onClick={() => onChange(m)}
            className={cn(
              'flex h-8 flex-1 items-center justify-center rounded border px-2 text-xs capitalize transition-colors',
              active === m
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-foreground hover:bg-muted',
            )}
          >
            {m}
          </button>
        ))}
      </div>
      {active === 'flexible' && (
        <p className="text-xs text-muted-foreground">
          Grows to fill available space. Works inside Row containers only.
        </p>
      )}
    </div>
  );
}

// Viewport-aware single-number input. Reused for both height and width;
// `helper` is the per-field hint. Min-clamped to 0 because negative
// dimensions are meaningless (and width=0 means "auto" per the
// generator).
function DimensionFieldRender({
  label,
  helper,
  value,
  onChange,
}: {
  label: string;
  helper?: string;
  value: ResponsiveValue<number> | undefined;
  onChange: (v: ResponsiveValue<number>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<number> = value ?? { mobile: 0 };
  const activeNum = resolveResponsiveValue(safe, bp);
  const safeActive = Number.isFinite(activeNum) ? activeNum : 0;

  const setAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({ ...safe, [bp]: Math.max(0, parsed) });
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="relative">
        <Input
          type="number"
          step={1}
          min={0}
          value={safeActive}
          onChange={(e) => setAtBreakpoint(e.target.value)}
          className="pr-9 font-mono text-xs"
        />
        <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[10px] text-muted-foreground">
          px
        </span>
      </div>
      {helper && (
        <p className="text-xs text-muted-foreground">{helper}</p>
      )}
    </div>
  );
}

function MarginFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<Spacing> | undefined;
  onChange: (v: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<Spacing> = value ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const active = normalizeSpacing(resolveResponsiveValue(safe, bp));
  return (
    <SpacingField
      label="Margin"
      value={active}
      onChange={(next) => onChange({ ...safe, [bp]: next })}
      allowNegative
    />
  );
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const spacerConfig: ComponentConfig<SpacerProps> = {
  label: 'Spacer',
  fields: {
    mode: {
      type: 'custom',
      label: 'Mode',
      render: ({ value, onChange }) => (
        <ModeFieldRender
          value={value as SpacerMode | undefined}
          onChange={onChange}
        />
      ),
    },
    // Height/Width rows are dropped from the sidebar in flexible mode via
    // `resolveFields` below. We can't read sibling field values from
    // inside a CustomFieldRender (Puck only passes the field's own
    // value/onChange), and returning null from a render still leaves
    // Puck's labelled wrapper row visible — same problem Container/Block
    // solved by pruning the field map. Using the same pattern here keeps
    // the conditional-visibility approach uniform across the codebase.
    height: {
      type: 'custom',
      label: 'Height',
      render: ({ value, onChange }) => (
        <DimensionFieldRender
          label="Height"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
        />
      ),
    },
    width: {
      type: 'custom',
      label: 'Width',
      render: ({ value, onChange }) => (
        <DimensionFieldRender
          label="Width"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
        />
      ),
    },
    background: {
      type: 'custom',
      label: 'Background',
      render: ({ value, onChange }) => (
        <ThemeColorField
          label="Background"
          value={normalizeThemeColor(value)}
          onChange={onChange}
        />
      ),
    },
    margin: {
      type: 'custom',
      label: 'Margin',
      render: ({ value, onChange }) => (
        <MarginFieldRender
          value={value as ResponsiveValue<Spacing> | undefined}
          onChange={onChange}
        />
      ),
    },
  },

  defaultProps: {
    mode: 'fixed',
    height: { mobile: 40, tablet: 60, desktop: 80 },
    width: { mobile: 0 },
    background: DEFAULT_THEME_COLOR_BG,
    margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
  },

  // Drop height/width rows when mode is flexible. Stored data is preserved
  // so flipping back to fixed restores the user's last numbers without
  // resetting to defaults. Cast satisfies Puck's type constraint — it
  // accepts any subset of the original field map at runtime.
  resolveFields: (data, { fields }) => {
    if ((data.props.mode as SpacerMode) !== 'flexible') return fields;
    const { height: _h, width: _w, ...rest } = fields;
    void _h;
    void _w;
    return rest as typeof fields;
  },

  render: Spacer,
};

export default Spacer;
