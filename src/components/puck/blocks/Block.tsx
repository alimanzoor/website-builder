'use client';

import {
  type ComponentConfig,
  type PuckComponent,
  type Slot,
} from '@puckeditor/core';
import type { CSSProperties } from 'react';

import { BorderField } from '@/components/puck/fields/BorderField';
import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  borderRadiusToShorthand,
  resolveResponsiveValue,
  spacingToShorthand,
  type BorderRadius,
  type ResponsiveValue,
  type Spacing,
} from '@/lib/breakpoints';
import { DEFAULT_BORDER, type Border, type BorderWidth } from '@/lib/border';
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

export type BlockDisplay = 'block' | 'flex' | 'grid';
export type BlockDisplayValue = ResponsiveValue<BlockDisplay>;

// CSS length strings ("100%", "300px", "auto", "50vh", etc.). Stored
// per-breakpoint so users can dial in distinct mobile/tablet/desktop
// dimensions; missing breakpoints inherit from the next-smaller defined one
// via the natural CSS cascade emitted by generateResponsiveCSS.
export type BlockDimension = ResponsiveValue<string>;

// Flex sub-types. Non-responsive on purpose for now — the simpler shape
// matches the user's spec ("start will be default") and avoids adding a
// per-breakpoint switcher to every flex field. Easy to promote to
// ResponsiveValue<...> later if needed.
export type BlockFlexDirection = 'row' | 'column';
export type BlockJustifyContent =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
export type BlockAlignItems =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'stretch'
  | 'baseline';
export type BlockFlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
export type BlockOverflow = 'visible' | 'hidden' | 'auto' | 'scroll' | 'clip';
export type BlockPosition = 'static' | 'relative' | 'absolute';

export type BlockProps = {
  display: BlockDisplayValue;

  // Flex-only props. Persisted regardless of `display` so flipping back
  // to flex restores the user's settings without resetting to defaults.
  // Filtered out of the sidebar via `resolveFields` when display is
  // `block`.
  direction: BlockFlexDirection;
  justifyContent: BlockJustifyContent;
  alignItems: BlockAlignItems;
  flexWrap: BlockFlexWrap;
  gap: number;
  gridColumns: number;

  width: BlockDimension;
  maxWidth: BlockDimension;
  height: BlockDimension;
  overflow: BlockOverflow;
  position: BlockPosition;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  background: ThemeColorValue;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  border: Border;
  // Non-responsive — most blocks want consistent rounding across viewports.
  // Promote to ResponsiveValue<BorderRadius> later if a real need shows up.
  borderRadius: BorderRadius;
  customCSS: string;
  content: Slot;
};

// ---------------------------------------------------------------------------
// Render helpers
// ---------------------------------------------------------------------------

function normalizeDimensionValue(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim()) return value;
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value === 0 ? fallback : `${value}px`;
  }
  return fallback;
}

function normalizeDisplayValue(value: unknown): BlockDisplay {
  return value === 'flex' || value === 'grid' ? value : 'block';
}

function normalizePosition(value: unknown): BlockPosition {
  return value === 'relative' || value === 'absolute' ? value : 'static';
}

function isSafeCSSLength(value: string): boolean {
  if (!value?.trim()) return false;
  return /^-?(\d*\.?\d+)(px|%|em|rem|vh|vw|vmin|vmax|dvh|svh|ch|ex)$|^(auto|inherit|initial|unset)$/.test(
    value.trim(),
  );
}

function normalizeDisplayResponsive(
  value: BlockDisplayValue | BlockDisplay | undefined,
): BlockDisplayValue {
  if (typeof value === 'string') {
    return { mobile: normalizeDisplayValue(value) };
  }
  if (!value || typeof value !== 'object') return { mobile: 'block' };
  return {
    mobile: normalizeDisplayValue(value.mobile),
    ...(value.tablet !== undefined && {
      tablet: normalizeDisplayValue(value.tablet),
    }),
    ...(value.desktop !== undefined && {
      desktop: normalizeDisplayValue(value.desktop),
    }),
  };
}

function displayHas(
  value: BlockDisplayValue | BlockDisplay | undefined,
  target: BlockDisplay,
): boolean {
  const safe = normalizeDisplayResponsive(value);
  return (
    safe.mobile === target || safe.tablet === target || safe.desktop === target
  );
}

function dimensionResponsiveToString(
  rv: BlockDimension | ResponsiveValue<number> | undefined,
  fallback: string,
): ResponsiveValue<string> {
  const safe = rv ?? { mobile: fallback };
  const out: ResponsiveValue<string> = {
    mobile: normalizeDimensionValue(safe.mobile, fallback),
  };
  if (safe.tablet !== undefined)
    out.tablet = normalizeDimensionValue(safe.tablet, fallback);
  if (safe.desktop !== undefined)
    out.desktop = normalizeDimensionValue(safe.desktop, fallback);
  return out;
}

// Normalizer for Spacing — guards against partial/legacy localStorage data.
// Mirrors the helper used in Container/Section.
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

// `rv` may be undefined for Block instances saved before padding/margin
// existed on BlockProps — Puck stores the data shape that was current at
// save time, so reading those instances back yields `undefined` for the
// new keys. Fall through to a zeroed mobile default so the generator
// gets a well-formed ResponsiveValue.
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

function safeBorderWidth(width: unknown): BorderWidth {
  if (
    width &&
    typeof width === 'object' &&
    'top' in width &&
    'right' in width &&
    'bottom' in width &&
    'left' in width
  ) {
    const w = width as Partial<BorderWidth>;
    return {
      top: Number.isFinite(w.top) ? (w.top as number) : 0,
      right: Number.isFinite(w.right) ? (w.right as number) : 0,
      bottom: Number.isFinite(w.bottom) ? (w.bottom as number) : 0,
      left: Number.isFinite(w.left) ? (w.left as number) : 0,
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

function borderInlineStyles(border: Border, color: string): CSSProperties {
  const width = safeBorderWidth(border.width);
  if (
    width.top === 0 &&
    width.right === 0 &&
    width.bottom === 0 &&
    width.left === 0
  ) {
    return { border: 'none' };
  }

  return {
    borderColor: color,
    borderStyle: 'solid',
    borderWidth: `${width.top}px ${width.right}px ${width.bottom}px ${width.left}px`,
  };
}

const PUCK_ID_RE = /^[a-zA-Z0-9_-]+$/;
const UNSAFE_CSS_RE =
  /<\/style|<script|javascript:|expression\(|@import\b|@charset\b/i;

function buildCustomCSS(puckId: string, raw: string): string {
  if (!PUCK_ID_RE.test(puckId)) return '';
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (UNSAFE_CSS_RE.test(trimmed)) return '';
  return `[data-puck-id="${puckId}"] { ${trimmed} }`;
}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Block: PuckComponent<BlockProps> = ({
  id,
  display,
  direction,
  justifyContent,
  alignItems,
  flexWrap,
  gap,
  gridColumns,
  width,
  maxWidth,
  height,
  overflow,
  position,
  top,
  right,
  bottom,
  left,
  background,
  padding,
  margin,
  border,
  borderRadius,
  customCSS,
  content: Content,
}) => {
  const theme = useTheme();
  const safeOverflow: BlockOverflow =
    overflow === 'hidden' ||
    overflow === 'auto' ||
    overflow === 'scroll' ||
    overflow === 'clip'
      ? overflow
      : 'visible';
  const safePosition = normalizePosition(position);
  const safeDisplay = normalizeDisplayResponsive(display);
  const hasFlex = displayHas(safeDisplay, 'flex');
  const hasGrid = displayHas(safeDisplay, 'grid');
  const usesDirectChildrenLayout = hasFlex || hasGrid;

  const resolvedBg = resolveThemeColor(normalizeThemeColor(background), theme);
  const borderValue: Border = border ?? DEFAULT_BORDER;
  const resolvedBorderColor = resolveThemeColor(
    normalizeThemeColor(borderValue.color),
    theme,
  );

  // Responsive width/height/padding/margin go through the generator
  // (per-breakpoint). Non-responsive chrome (background, border, border-
  // radius) and flex props live on inline style — no per-breakpoint
  // variation needed today.
  const styles: ResponsiveStyles = {
    display: safeDisplay,
    width: dimensionResponsiveToString(width, 'auto'),
    maxWidth: dimensionResponsiveToString(maxWidth, 'none'),
    height: dimensionResponsiveToString(height, 'auto'),
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  const generatedCSS = generateResponsiveCSS(id, styles);
  const customScopedCSS = buildCustomCSS(id, customCSS ?? '');
  const css = customScopedCSS
    ? `${generatedCSS}\n${customScopedCSS}`
    : generatedCSS;

  const flexStyles: CSSProperties = hasFlex
    ? {
        flexDirection: direction satisfies BlockFlexDirection,
        justifyContent,
        alignItems,
        flexWrap,
        // gap is a single number → px. 0 falls through as a no-op.
        gap: `${Math.max(0, gap ?? 0)}px`,
      }
    : {};
  const gridStyles: CSSProperties = hasGrid
    ? {
        gridTemplateColumns: `repeat(${Math.max(1, Math.floor(gridColumns ?? 1))}, minmax(0, 1fr))`,
        gap: `${Math.max(0, gap ?? 0)}px`,
      }
    : {};

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div
        data-puck-id={id}
        style={{
          ...flexStyles,
          ...gridStyles,
          overflow: safeOverflow,
          position: safePosition,
          ...(safePosition === 'absolute' && {
            ...(isSafeCSSLength(top ?? '') && { top: top?.trim() }),
            ...(isSafeCSSLength(right ?? '') && { right: right?.trim() }),
            ...(isSafeCSSLength(bottom ?? '') && { bottom: bottom?.trim() }),
            ...(isSafeCSSLength(left ?? '') && { left: left?.trim() }),
          }),
          background: resolvedBg,
          ...borderInlineStyles(borderValue, resolvedBorderColor),
          borderRadius: borderRadiusToShorthand(borderRadius),
        }}
      >
        {/* Puck renders <Content /> as its own dropzone <div>, which
            would sit between this outer container and the user's
            children. In flex/grid mode that single wrapper becomes the only
            flex child — collapsing the user's blocks into one column
            and breaking justify/align/gap. `display: contents` on the
            slot wrapper promotes its children to direct children of
            this outer div for layout (the wrapper still exists in the
            DOM for Puck's drop-target wiring; it just doesn't generate
            its own box). Only applied in flex/grid mode — in block mode the
            extra wrapper is harmless and keeping the box preserves
            Puck's empty-zone visual cue (dashed outline) when the
            Block has no children yet. */}
        <Content
          style={usesDirectChildrenLayout ? { display: 'contents' } : undefined}
        />
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// Field-render helpers (sidebar UI)
// ---------------------------------------------------------------------------

// Viewport-aware CSS length input for `width` / `height`. Reads/writes
// only the active breakpoint's slot of the ResponsiveValue, so users tweak
// each viewport independently via Puck's built-in viewport switcher.
function DimensionFieldRender({
  label,
  value,
  onChange,
  placeholder,
  helper,
  fallback,
}: {
  label: string;
  value: BlockDimension | undefined;
  onChange: (v: BlockDimension) => void;
  placeholder: string;
  helper?: string;
  fallback: string;
}) {
  const bp = usePuckViewport();
  const safe: BlockDimension = value ?? { mobile: fallback };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = normalizeDimensionValue(active, fallback);

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <Input
        type="text"
        value={safeActive}
        placeholder={placeholder}
        onChange={(e) => onChange({ ...safe, [bp]: e.target.value })}
        className="font-mono text-xs"
      />
      {helper ? <p className="text-xs text-muted-foreground">{helper}</p> : null}
    </div>
  );
}

function DisplayFieldRender({
  value,
  onChange,
}: {
  value: BlockDisplayValue | BlockDisplay | undefined;
  onChange: (v: BlockDisplayValue) => void;
}) {
  const bp = usePuckViewport();
  const safe = normalizeDisplayResponsive(value);
  const current = resolveResponsiveValue(safe, bp);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Display</Label>
      <Select
        value={normalizeDisplayValue(current)}
        onValueChange={(v) =>
          onChange({ ...safe, [bp]: normalizeDisplayValue(v) })
        }
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="block">Block</SelectItem>
          <SelectItem value="flex">Flex</SelectItem>
          <SelectItem value="grid">Grid</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// Viewport-aware Padding / Margin field renders. Mirror the pattern used
// by Container — read/write only the active breakpoint slot of a
// ResponsiveValue<Spacing>, and delegate the input-group UI to
// SpacingField. Margin allows negative values (pull-up offsets); padding
// is clamped to >= 0 inside SpacingField.
function PaddingFieldRender({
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
      label="Padding"
      value={active}
      onChange={(next) => onChange({ ...safe, [bp]: next })}
    />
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

// --- Flex field renders ----------------------------------------------------

// Toggle-button group for the icon-driven flex selectors. Mirrors the
// pattern Container uses internally — kept inline here so Block stays
// self-contained while the two blocks' option sets are still diverging
// (Block's are a strict subset).
type FlexOption<T extends string> = {
  value: T;
  label: string;
};

function FlexToggleGroup<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: Array<FlexOption<T>>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          title={opt.label}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex h-7 min-w-[28px] items-center justify-center rounded border px-1.5 text-xs transition-colors',
            value === opt.value
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background text-foreground hover:bg-muted',
          )}
        >
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

const DIRECTION_OPTIONS: Array<FlexOption<BlockFlexDirection>> = [
  { value: 'row', label: 'Row' },
  { value: 'column', label: 'Column' },
];

const JUSTIFY_OPTIONS: Array<FlexOption<BlockJustifyContent>> = [
  { value: 'flex-start', label: 'Flex start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'Flex end' },
  { value: 'space-between', label: 'Space between' },
  { value: 'space-around', label: 'Space around' },
  { value: 'space-evenly', label: 'Space evenly' },
];

const ALIGN_OPTIONS: Array<FlexOption<BlockAlignItems>> = [
  { value: 'flex-start', label: 'Flex start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'Flex end' },
  { value: 'stretch', label: 'Stretch' },
  { value: 'baseline', label: 'Baseline' },
];

const WRAP_OPTIONS: Array<FlexOption<BlockFlexWrap>> = [
  { value: 'nowrap', label: 'No wrap' },
  { value: 'wrap', label: 'Wrap' },
  { value: 'wrap-reverse', label: 'Wrap reverse' },
];

function DirectionFieldRender({
  value,
  onChange,
}: {
  value: BlockFlexDirection | undefined;
  onChange: (v: BlockFlexDirection) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Direction</span>
      <FlexToggleGroup
        value={value ?? 'row'}
        options={DIRECTION_OPTIONS}
        onChange={onChange}
      />
    </div>
  );
}

function JustifyContentFieldRender({
  value,
  onChange,
}: {
  value: BlockJustifyContent | undefined;
  onChange: (v: BlockJustifyContent) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">
        Horizontal alignment
      </span>
      <Select
        value={value ?? 'flex-start'}
        onValueChange={(v) => onChange(v as BlockJustifyContent)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {JUSTIFY_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function AlignItemsFieldRender({
  value,
  onChange,
}: {
  value: BlockAlignItems | undefined;
  onChange: (v: BlockAlignItems) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">
        Vertical alignment
      </span>
      <Select
        value={value ?? 'center'}
        onValueChange={(v) => onChange(v as BlockAlignItems)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ALIGN_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function FlexWrapFieldRender({
  value,
  onChange,
}: {
  value: BlockFlexWrap | undefined;
  onChange: (v: BlockFlexWrap) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Wrap</span>
      <Select
        value={value ?? 'nowrap'}
        onValueChange={(v) => onChange(v as BlockFlexWrap)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {WRAP_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function GapFieldRender({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  const safe = Number.isFinite(value) ? (value as number) : 0;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Gap</span>
      <Input
        type="number"
        step={1}
        min={0}
        value={safe}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isFinite(parsed)) return;
          onChange(Math.max(0, parsed));
        }}
        className="font-mono text-xs"
      />
    </div>
  );
}

function GridColumnsFieldRender({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  const safe = Number.isFinite(value) ? (value as number) : 1;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Columns</span>
      <Input
        type="number"
        step={1}
        min={1}
        value={safe}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isFinite(parsed)) return;
          onChange(Math.max(1, Math.floor(parsed)));
        }}
        className="font-mono text-xs"
      />
    </div>
  );
}

function OverflowFieldRender({
  value,
  onChange,
}: {
  value: BlockOverflow | undefined;
  onChange: (v: BlockOverflow) => void;
}) {
  const current: BlockOverflow = value ?? 'visible';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Overflow</Label>
      <Select value={current} onValueChange={(v) => onChange(v as BlockOverflow)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="visible">Visible</SelectItem>
          <SelectItem value="hidden">Hidden</SelectItem>
          <SelectItem value="auto">Auto</SelectItem>
          <SelectItem value="scroll">Scroll</SelectItem>
          <SelectItem value="clip">Clip</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function PositionFieldRender({
  value,
  onChange,
}: {
  value: BlockPosition | undefined;
  onChange: (v: BlockPosition) => void;
}) {
  const current = normalizePosition(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Position</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(normalizePosition(v))}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="static">Static</SelectItem>
          <SelectItem value="relative">Relative</SelectItem>
          <SelectItem value="absolute">Absolute</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function OffsetFieldRender({
  id,
  label,
  value,
  onChange,
  showHelper = false,
}: {
  id: string;
  label: string;
  value: string | undefined;
  onChange: (v: string) => void;
  showHelper?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        value={value ?? ''}
        placeholder="20px, 10%, auto"
        onChange={(e) => onChange(e.target.value)}
        className="font-mono text-xs"
      />
      {showHelper ? (
        <p className="text-xs text-muted-foreground">
          Accepts px, %, em, rem, vh, vw, auto
        </p>
      ) : null}
    </div>
  );
}

function CustomCSSFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="block-custom-css" className="text-xs font-medium">
        Custom CSS
      </Label>
      <Textarea
        id="block-custom-css"
        value={value ?? ''}
        placeholder={'&:hover {\n  opacity: 0.9;\n}'}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-32 font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Scoped to this Block. Inline style props still win unless you use
        !important.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const blockConfig: ComponentConfig<BlockProps> = {
  label: 'Block',
  fields: {
    display: {
      type: 'custom',
      label: 'Display',
      render: ({ value, onChange }) => (
        <DisplayFieldRender
          value={value as BlockDisplayValue | BlockDisplay | undefined}
          onChange={onChange}
        />
      ),
    },

    // ── Flex-only fields — hidden via `resolveFields` when display is block.
    // Same pattern as Container: returning a field map without these keys
    // drops the sidebar rows entirely. Stored data is preserved across the
    // toggle so flipping back to flex restores the user's settings.
    direction: {
      type: 'custom',
      label: 'Direction',
      render: ({ value, onChange }) => (
        <DirectionFieldRender
          value={value as BlockFlexDirection | undefined}
          onChange={onChange}
        />
      ),
    },
    gap: {
      type: 'custom',
      label: 'Gap',
      render: ({ value, onChange }) => (
        <GapFieldRender
          value={value as number | undefined}
          onChange={onChange}
        />
      ),
    },
    gridColumns: {
      type: 'custom',
      label: 'Columns',
      render: ({ value, onChange }) => (
        <GridColumnsFieldRender
          value={value as number | undefined}
          onChange={onChange}
        />
      ),
    },
    flexWrap: {
      type: 'custom',
      label: 'Wrap',
      render: ({ value, onChange }) => (
        <FlexWrapFieldRender
          value={value as BlockFlexWrap | undefined}
          onChange={onChange}
        />
      ),
    },
    justifyContent: {
      type: 'custom',
      label: 'Horizontal alignment',
      render: ({ value, onChange }) => (
        <JustifyContentFieldRender
          value={value as BlockJustifyContent | undefined}
          onChange={onChange}
        />
      ),
    },
    alignItems: {
      type: 'custom',
      label: 'Vertical alignment',
      render: ({ value, onChange }) => (
        <AlignItemsFieldRender
          value={value as BlockAlignItems | undefined}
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
          value={value as BlockDimension | undefined}
          onChange={onChange}
          placeholder="auto"
          helper="px, %, vw, auto"
          fallback="auto"
        />
      ),
    },
    maxWidth: {
      type: 'custom',
      label: 'Max width',
      render: ({ value, onChange }) => (
        <DimensionFieldRender
          label="Max width"
          value={value as BlockDimension | undefined}
          onChange={onChange}
          placeholder="none"
          helper="px, %, vw, none"
          fallback="none"
        />
      ),
    },
    height: {
      type: 'custom',
      label: 'Height',
      render: ({ value, onChange }) => (
        <DimensionFieldRender
          label="Height"
          value={value as BlockDimension | undefined}
          onChange={onChange}
          placeholder="auto"
          helper="px, %, vh, auto"
          fallback="auto"
        />
      ),
    },
    overflow: {
      type: 'custom',
      label: 'Overflow',
      render: ({ value, onChange }) => (
        <OverflowFieldRender
          value={value as BlockOverflow | undefined}
          onChange={onChange}
        />
      ),
    },
    position: {
      type: 'custom',
      label: 'Position',
      render: ({ value, onChange }) => (
        <PositionFieldRender
          value={value as BlockPosition | undefined}
          onChange={onChange}
        />
      ),
    },
    top: {
      type: 'custom',
      label: 'Top',
      render: ({ value, onChange }) => (
        <OffsetFieldRender
          id="block-position-top"
          label="Top"
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    right: {
      type: 'custom',
      label: 'Right',
      render: ({ value, onChange }) => (
        <OffsetFieldRender
          id="block-position-right"
          label="Right"
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    bottom: {
      type: 'custom',
      label: 'Bottom',
      render: ({ value, onChange }) => (
        <OffsetFieldRender
          id="block-position-bottom"
          label="Bottom"
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    left: {
      type: 'custom',
      label: 'Left',
      render: ({ value, onChange }) => (
        <OffsetFieldRender
          id="block-position-left"
          label="Left"
          value={value as string | undefined}
          onChange={onChange}
          showHelper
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
    padding: {
      type: 'custom',
      label: 'Padding',
      render: ({ value, onChange }) => (
        <PaddingFieldRender
          value={value as ResponsiveValue<Spacing> | undefined}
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
    border: {
      type: 'custom',
      label: 'Border',
      render: ({ value, onChange }) => (
        <BorderField
          label="Border"
          value={(value as Border) ?? DEFAULT_BORDER}
          onChange={onChange}
        />
      ),
    },
    borderRadius: {
      type: 'custom',
      label: 'Border radius',
      render: ({ value, onChange }) => (
        <BorderRadiusField
          label="Border radius"
          value={
            (value as BorderRadius) ?? {
              topLeft: 0,
              topRight: 0,
              bottomRight: 0,
              bottomLeft: 0,
            }
          }
          onChange={onChange}
        />
      ),
    },
    customCSS: {
      type: 'custom',
      label: 'Custom CSS',
      render: ({ value, onChange }) => (
        <CustomCSSFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    // Slot field — no sidebar UI; users drop blocks on the canvas.
    content: {
      type: 'slot',
    },
  },

  defaultProps: {
    display: { mobile: 'block' },
    direction: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'nowrap',
    gap: 0,
    gridColumns: 1,
    width: { mobile: 'auto' },
    maxWidth: { mobile: 'none' },
    height: { mobile: 'auto' },
    overflow: 'visible',
    position: 'static',
    top: '',
    right: '',
    bottom: '',
    left: '',
    background: DEFAULT_THEME_COLOR_BG,
    padding: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
    margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
    border: DEFAULT_BORDER,
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
    customCSS: '',
    // Empty slot — Block is a generic styled wrapper, often populated
    // ad-hoc by the user. Container seeds a Heading because it's a
    // layout primitive that visually needs content; a bare Block is
    // fine empty.
    content: [],
  },

  // Drop layout-specific field rows from the sidebar when the responsive
  // display value never uses that layout mode. Stored prop values are
  // preserved so flipping back restores the user's settings.
  resolveFields: (data, { fields }) => {
    const display = data.props.display as BlockDisplayValue | BlockDisplay;
    const hasFlex = displayHas(display, 'flex');
    const hasGrid = displayHas(display, 'grid');
    const position = normalizePosition(data.props.position);
    const positionFields =
      position === 'absolute'
        ? fields
        : (() => {
            const {
              top: _top,
              right: _right,
              bottom: _bottom,
              left: _left,
              ...rest
            } = fields;
            void _top;
            void _right;
            void _bottom;
            void _left;
            return rest as typeof fields;
          })();

    if (hasFlex && !hasGrid) {
      const { gridColumns: _gc, ...rest } = positionFields;
      void _gc;
      return rest as typeof fields;
    }
    if (hasGrid && !hasFlex) {
      const {
        direction: _d,
        justifyContent: _jc,
        alignItems: _ai,
        flexWrap: _fw,
        ...rest
      } = positionFields;
      void _d;
      void _jc;
      void _ai;
      void _fw;
      return rest as typeof fields;
    }
    if (hasFlex && hasGrid) return positionFields;

    const {
      direction: _d,
      justifyContent: _jc,
      alignItems: _ai,
      flexWrap: _fw,
      gap: _g,
      gridColumns: _gc,
      ...rest
    } = positionFields;
    void _d;
    void _jc;
    void _ai;
    void _fw;
    void _g;
    void _gc;
    return rest as typeof fields;
  },

  render: Block,
};

export default Block;
