'use client';

import { type ComponentConfig, type PuckComponent } from '@puckeditor/core';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import { createElement } from 'react';

import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { ThemeFontField } from '@/components/puck/fields/ThemeFontField';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  borderRadiusToShorthand,
  resolveResponsiveValue,
  spacingToShorthand,
  type BorderRadius,
  type ResponsiveValue,
  type Spacing,
} from '@/lib/breakpoints';
import {
  generateResponsiveCSS,
  type ResponsiveStyles,
} from '@/lib/css-generator';
import {
  DEFAULT_THEME_COLOR_CUSTOM,
  DEFAULT_THEME_COLOR_TEXT,
  DEFAULT_THEME_FONT_HEADING,
  normalizeThemeColor,
  normalizeThemeFont,
  resolveThemeColor,
  resolveThemeFont,
  useTheme,
  type ThemeColorValue,
  type ThemeFontValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// Semantic heading tags. Stored as a string union so `<HeadingTag>` JSX
// works directly without conditional rendering. Validated at render time
// even though TS guards the field — corrupted localStorage could still
// land a stray value here.
export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

// Common font weights. Keeping this narrow (no 100/200/800/900) so the
// picker stays scannable and the loaded fonts (Cormorant: 400/500/600/700,
// Jost: 300–700) can render every option. If a future font requires
// thinner/heavier weights, add them here AND load them in layout.tsx.
export type FontWeight = '300' | '400' | '500' | '600' | '700';

export type FontStyle = 'normal' | 'italic';

export type TextAlign = 'left' | 'center' | 'right';

export type Display = 'block' | 'inline' | 'inline-block';

export type WhiteSpace =
  | 'normal'
  | 'nowrap'
  | 'pre'
  | 'pre-wrap'
  | 'pre-line'
  | 'break-spaces';

// Subset of CSS text-transform. `none` is the explicit "no transform"
// default — keeping it on the union (rather than allowing undefined)
// makes the field UI a clean Select with a sensible first option and
// avoids an extra `unset` branch in the render path. Less common values
// (`full-width`, `full-size-kana`) are intentionally omitted; they
// solve East-Asian typography problems that aren't on our roadmap.
export type TextTransform = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export type HeadingProps = {
  text: string;
  level: HeadingLevel;

  // Typography
  fontFamily: ThemeFontValue;
  fontSize: ResponsiveValue<number>;
  fontWeight: FontWeight;
  fontStyle: FontStyle;
  // Unitless multiplier (1.2, 1.5, etc.). Stored as a number — converted
  // to a string at the call site before going through generateResponsiveCSS
  // so the generator's "default to px" rule doesn't append `px`.
  lineHeight: ResponsiveValue<number>;
  letterSpacing: ResponsiveValue<number>;
  whiteSpace: WhiteSpace;
  textAlign: ResponsiveValue<TextAlign>;
  // Non-responsive on purpose — flipping case mid-breakpoint is rarely
  // intentional and clutters the responsive surface area. If a real
  // use case appears, widen this to ResponsiveValue<TextTransform>.
  textTransform: TextTransform;

  // Color (theme-aware)
  color: ThemeColorValue;
  backgroundColor: ThemeColorValue;

  // Layout
  display: Display;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  borderRadius: BorderRadius;
};

// ---------------------------------------------------------------------------
// Constants & defaults
// ---------------------------------------------------------------------------

const VALID_LEVELS: ReadonlySet<HeadingLevel> = new Set([
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
]);

const VALID_TEXT_TRANSFORMS: ReadonlySet<TextTransform> = new Set([
  'none',
  'uppercase',
  'lowercase',
  'capitalize',
]);

// Reasonable bounds for line-height multipliers. 0.5 is unusably tight,
// 3 is unusably loose — clamping in the field UI keeps users from
// accidentally producing unreadable headings via stray keypresses.
const LINE_HEIGHT_MIN = 0.5;
const LINE_HEIGHT_MAX = 3;

// Letter-spacing range. Negative is allowed (tight tracking is a real
// design choice), but we clamp to a sane window so a typo can't blow
// layout up.
const LETTER_SPACING_MIN = -10;
const LETTER_SPACING_MAX = 50;

// ---------------------------------------------------------------------------
// Normalizers (defense against legacy / corrupted data)
// ---------------------------------------------------------------------------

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

function normalizeBorderRadius(value: unknown): BorderRadius {
  if (
    value &&
    typeof value === 'object' &&
    'topLeft' in value &&
    'topRight' in value &&
    'bottomRight' in value &&
    'bottomLeft' in value &&
    Number.isFinite((value as BorderRadius).topLeft) &&
    Number.isFinite((value as BorderRadius).topRight) &&
    Number.isFinite((value as BorderRadius).bottomRight) &&
    Number.isFinite((value as BorderRadius).bottomLeft)
  ) {
    return value as BorderRadius;
  }
  return { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 };
}

function normalizeLevel(value: unknown): HeadingLevel {
  // Defensive: TS guards the union but corrupted persisted data could
  // smuggle in any string. Falling back to h2 (the most-used heading
  // level for restaurant section headers) keeps the page rendering.
  return typeof value === 'string' && VALID_LEVELS.has(value as HeadingLevel)
    ? (value as HeadingLevel)
    : 'h2';
}

function normalizeTextTransform(value: unknown): TextTransform {
  // Pre-textTransform Heading data has no value here; default to `none`
  // so legacy data renders identically to before this prop existed.
  return typeof value === 'string' &&
    VALID_TEXT_TRANSFORMS.has(value as TextTransform)
    ? (value as TextTransform)
    : 'none';
}

// ---------------------------------------------------------------------------
// Helpers — converting structured/unitless values to CSS strings
// ---------------------------------------------------------------------------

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

// Convert a unitless ResponsiveValue<number> to ResponsiveValue<string> so
// the generator passes it through verbatim (its number → `${n}px` rule
// would otherwise append a px unit, which is invalid for line-height).
//
// Same trick can be reused if we later add unitless properties (z-index,
// flex-grow, etc.) — keeps the CSS generator simple and the unit policy
// at the call site where context lives.
function unitlessResponsive(
  rv: ResponsiveValue<number>,
): ResponsiveValue<string> {
  const out: ResponsiveValue<string> = { mobile: String(rv.mobile) };
  if (rv.tablet !== undefined) out.tablet = String(rv.tablet);
  if (rv.desktop !== undefined) out.desktop = String(rv.desktop);
  return out;
}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Heading: PuckComponent<HeadingProps> = ({
  id,
  text,
  level,
  fontFamily,
  fontSize,
  fontWeight,
  fontStyle,
  lineHeight,
  letterSpacing,
  whiteSpace,
  textAlign,
  textTransform,
  color,
  backgroundColor,
  display,
  padding,
  margin,
  borderRadius,
  puck,
}) => {
  const theme = useTheme();
  // The semantic tag is a string drawn from a fixed union, but assigning
  // it to a local PascalCase variable trips React 19's
  // `react-hooks/static-components` rule (which assumes any in-render
  // PascalCase component is unstable). `createElement(tagName, …)` sidesteps
  // the rule while producing the same DOM. The validated `tagName` is
  // always one of h1–h6 — `normalizeLevel` falls back to h2 on bad input.
  const tagName = normalizeLevel(level);

  const resolvedFontFamily = resolveThemeFont(
    normalizeThemeFont(fontFamily, DEFAULT_THEME_FONT_HEADING),
    theme,
  );
  const resolvedColor = resolveThemeColor(
    normalizeThemeColor(color, DEFAULT_THEME_COLOR_TEXT),
    theme,
  );
  const resolvedBg = resolveThemeColor(
    normalizeThemeColor(backgroundColor, DEFAULT_THEME_COLOR_CUSTOM),
    theme,
  );

  // Build responsive CSS for everything per-breakpoint. lineHeight goes
  // through `unitlessResponsive` so it stays a bare number string in the
  // emitted CSS. textAlign is already a string union so it passes through.
  const styles: ResponsiveStyles = {
    fontSize,
    lineHeight: unitlessResponsive(lineHeight),
    letterSpacing,
    textAlign,
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  const css = generateResponsiveCSS(id, styles);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {createElement(
        tagName,
        {
          'data-puck-id': id,
          // Puck passes a dragRef via `puck.dragRef` when this component
          // is rendered as an `inline: true` config. We don't currently
          // mark Heading inline anywhere, so this is a harmless no-op
          // today — kept so Heading remains drop-in compatible if a
          // future locked variant needs `inline: true`.
          ref: puck?.dragRef,
          style: {
            fontFamily: resolvedFontFamily,
            fontWeight,
            fontStyle,
            color: resolvedColor,
            // Use `background` (shorthand) here — there's no image/gradient
            // layer to clobber on a Heading, and shorthand keeps the inline
            // style compact. If we ever add a backgroundImage prop to
            // Heading, switch to longhand `backgroundColor` (see Section).
            background: resolvedBg,
            display,
            whiteSpace,
            // Non-responsive — single value across all breakpoints, so
            // it ships as a static inline style rather than going
            // through the responsive CSS generator. Normalized at
            // render time so legacy data without this prop falls back
            // to `none` (which is what the browser default already is,
            // so no visual change).
            textTransform: normalizeTextTransform(textTransform),
            borderRadius: borderRadiusToShorthand(
              normalizeBorderRadius(borderRadius),
            ),
          },
        },
        text,
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// Field-render helpers
// ---------------------------------------------------------------------------
//
// Note: fields render as a flat list in Puck's right sidebar — no visual
// grouping. We deliberately don't add headers/sections here. If grouping
// becomes necessary across multiple blocks, build a shared helper at that
// point rather than re-introducing per-block group headers.

// Plain text field — uses shadcn Input directly so the styling is
// consistent with every other field on the right sidebar (Puck's built-in
// `type: 'text'` would render with Puck's own styling). Same trade-off
// the existing blocks make.
function TextFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text</Label>
      <Input
        type="text"
        value={value ?? ''}
        placeholder="Your heading here"
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function LevelFieldRender({
  value,
  onChange,
}: {
  value: HeadingLevel | undefined;
  onChange: (v: HeadingLevel) => void;
}) {
  const current = normalizeLevel(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Heading level</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as HeadingLevel)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((lvl) => (
            <SelectItem key={lvl} value={lvl}>
              {lvl.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function FontFamilyFieldRender({
  value,
  onChange,
}: {
  value: ThemeFontValue | undefined;
  onChange: (v: ThemeFontValue) => void;
}) {
  return (
    <ThemeFontField
      label="Font family"
      value={normalizeThemeFont(value, DEFAULT_THEME_FONT_HEADING)}
      onChange={onChange}
    />
  );
}

// Viewport-aware number input. Re-used for fontSize, lineHeight, and
// letterSpacing — each parameterised with bounds, step, suffix, and
// helper text. Reads the active breakpoint and writes only to that key
// (mobile/tablet/desktop), same pattern as SpacingField's render wrapper.
function ResponsiveNumberFieldRender({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  helperText,
  // Default-fallback for the breakpoint key when the value is missing —
  // mostly a controlled-input safety net for stale data.
  fallback = 0,
}: {
  label: string;
  value: ResponsiveValue<number> | undefined;
  onChange: (v: ResponsiveValue<number>) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  helperText?: string;
  fallback?: number;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<number> = value ?? { mobile: fallback };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = Number.isFinite(active) ? active : fallback;

  const clamp = (n: number) => {
    let next = n;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    return next;
  };

  const setAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({ ...safe, [bp]: clamp(parsed) });
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">{label}</Label>
      {suffix ? (
        // Suffix variant: input + badge sharing a border. The badge is
        // visually attached but doesn't affect the input semantics.
        <div className="flex">
          <Input
            type="number"
            step={step ?? 1}
            min={min}
            max={max}
            value={safeActive}
            onChange={(e) => setAtBreakpoint(e.target.value)}
            className="font-mono text-xs rounded-r-none focus:z-10"
          />
          <span className="flex items-center rounded-r-md border border-l-0 border-input bg-muted px-2 text-xs text-muted-foreground">
            {suffix}
          </span>
        </div>
      ) : (
        <Input
          type="number"
          step={step ?? 1}
          min={min}
          max={max}
          value={safeActive}
          onChange={(e) => setAtBreakpoint(e.target.value)}
          className="font-mono text-xs"
        />
      )}
      {helperText ? (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  );
}

function FontWeightFieldRender({
  value,
  onChange,
}: {
  value: FontWeight | undefined;
  onChange: (v: FontWeight) => void;
}) {
  const current: FontWeight = value ?? '600';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Font weight</Label>
      <Select value={current} onValueChange={(v) => onChange(v as FontWeight)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="300">Light (300)</SelectItem>
          <SelectItem value="400">Regular (400)</SelectItem>
          <SelectItem value="500">Medium (500)</SelectItem>
          <SelectItem value="600">Semibold (600)</SelectItem>
          <SelectItem value="700">Bold (700)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function FontStyleFieldRender({
  value,
  onChange,
}: {
  value: FontStyle | undefined;
  onChange: (v: FontStyle) => void;
}) {
  const current: FontStyle = value ?? 'normal';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Font style</Label>
      <Select value={current} onValueChange={(v) => onChange(v as FontStyle)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="normal">Normal</SelectItem>
          <SelectItem value="italic">Italic</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// Three-button toggle. Custom field — no shadcn ToggleGroup component
// installed yet, and a 3-button row keeps the implementation small enough
// not to justify pulling in another primitive. Same data shape as any
// responsive field — writes only to the active breakpoint key.
function TextAlignFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<TextAlign> | undefined;
  onChange: (v: ResponsiveValue<TextAlign>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<TextAlign> = value ?? { mobile: 'left' };
  const active = resolveResponsiveValue(safe, bp);

  const setAtBreakpoint = (next: TextAlign) => {
    onChange({ ...safe, [bp]: next });
  };

  const options: Array<{
    value: TextAlign;
    label: string;
    Icon: typeof AlignLeft;
  }> = [
    { value: 'left', label: 'Align left', Icon: AlignLeft },
    { value: 'center', label: 'Align center', Icon: AlignCenter },
    { value: 'right', label: 'Align right', Icon: AlignRight },
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text align</Label>
      <div className="flex">
        {options.map(({ value: optValue, label: optLabel, Icon }, i) => {
          const selected = active === optValue;
          return (
            <button
              key={optValue}
              type="button"
              aria-label={optLabel}
              aria-pressed={selected}
              title={optLabel}
              onClick={() => setAtBreakpoint(optValue)}
              className={cn(
                'flex h-9 flex-1 items-center justify-center border border-input bg-background text-foreground transition-colors',
                'hover:bg-muted focus-visible:z-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none',
                i > 0 && '-ml-px',
                i === 0 && 'rounded-l-md',
                i === options.length - 1 && 'rounded-r-md',
                selected &&
                  'bg-primary text-primary-foreground hover:bg-primary/90',
              )}
            >
              <Icon size={16} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ColorFieldRender({
  label,
  value,
  onChange,
  fallback,
}: {
  label: string;
  value: ThemeColorValue | undefined;
  onChange: (v: ThemeColorValue) => void;
  fallback: ThemeColorValue;
}) {
  return (
    <ThemeColorField
      label={label}
      value={normalizeThemeColor(value, fallback)}
      onChange={onChange}
    />
  );
}

function WhiteSpaceFieldRender({
  value,
  onChange,
}: {
  value: WhiteSpace | undefined;
  onChange: (v: WhiteSpace) => void;
}) {
  const current: WhiteSpace = value ?? 'normal';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">White space</Label>
      <Select value={current} onValueChange={(v) => onChange(v as WhiteSpace)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="normal">Normal</SelectItem>
          <SelectItem value="nowrap">No wrap</SelectItem>
          <SelectItem value="pre">Pre</SelectItem>
          <SelectItem value="pre-wrap">Pre wrap</SelectItem>
          <SelectItem value="pre-line">Pre line</SelectItem>
          <SelectItem value="break-spaces">Break spaces</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function TextTransformFieldRender({
  value,
  onChange,
}: {
  value: TextTransform | undefined;
  onChange: (v: TextTransform) => void;
}) {
  const current = normalizeTextTransform(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text transform</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as TextTransform)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">None</SelectItem>
          <SelectItem value="uppercase">UPPERCASE</SelectItem>
          <SelectItem value="lowercase">lowercase</SelectItem>
          <SelectItem value="capitalize">Capitalize</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function DisplayFieldRender({
  value,
  onChange,
}: {
  value: Display | undefined;
  onChange: (v: Display) => void;
}) {
  const current: Display = value ?? 'block';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Display</Label>
      <Select value={current} onValueChange={(v) => onChange(v as Display)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="block">Block</SelectItem>
          <SelectItem value="inline">Inline</SelectItem>
          <SelectItem value="inline-block">Inline-block</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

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

function BorderRadiusFieldRender({
  value,
  onChange,
}: {
  value: BorderRadius | undefined;
  onChange: (v: BorderRadius) => void;
}) {
  return (
    <BorderRadiusField
      label="Border radius"
      value={normalizeBorderRadius(value)}
      onChange={onChange}
    />
  );
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const headingConfig: ComponentConfig<HeadingProps> = {
  label: 'Heading',
  // Field order is the sidebar order. Sidebar renders as a flat list —
  // no group headers (per project convention; only add explicit grouping
  // when asked).
  fields: {
    text: {
      type: 'custom',
      label: 'Text',
      // `contentEditable: true` opts the field into Puck's built-in inline
      // editing. At render time inside the editor, Puck swaps the string
      // value for an <InlineTextField> span (contentEditable, plaintext-only,
      // single-line) and writes edits back to this prop on blur. In the
      // public preview the string passes through unchanged. The sidebar
      // input below stays as a fallback / canonical text source.
      contentEditable: true,
      render: ({ value, onChange }) => (
        <TextFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    level: {
      type: 'custom',
      label: 'Heading level',
      render: ({ value, onChange }) => (
        <LevelFieldRender
          value={value as HeadingLevel | undefined}
          onChange={onChange}
        />
      ),
    },
    fontFamily: {
      type: 'custom',
      label: 'Font family',
      render: ({ value, onChange }) => (
        <FontFamilyFieldRender
          value={value as ThemeFontValue | undefined}
          onChange={onChange}
        />
      ),
    },
    fontSize: {
      type: 'custom',
      label: 'Font size',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Font size"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={1}
          step={1}
          suffix="px"
          fallback={32}
        />
      ),
    },
    fontWeight: {
      type: 'custom',
      label: 'Font weight',
      render: ({ value, onChange }) => (
        <FontWeightFieldRender
          value={value as FontWeight | undefined}
          onChange={onChange}
        />
      ),
    },
    fontStyle: {
      type: 'custom',
      label: 'Font style',
      render: ({ value, onChange }) => (
        <FontStyleFieldRender
          value={value as FontStyle | undefined}
          onChange={onChange}
        />
      ),
    },
    lineHeight: {
      type: 'custom',
      label: 'Line height',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Line height"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={LINE_HEIGHT_MIN}
          max={LINE_HEIGHT_MAX}
          step={0.1}
          helperText="Unitless multiplier (1.2 = 120%)"
          fallback={1.2}
        />
      ),
    },
    letterSpacing: {
      type: 'custom',
      label: 'Letter spacing',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Letter spacing"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={LETTER_SPACING_MIN}
          max={LETTER_SPACING_MAX}
          step={0.5}
          suffix="px"
          fallback={0}
        />
      ),
    },
    whiteSpace: {
      type: 'custom',
      label: 'White space',
      render: ({ value, onChange }) => (
        <WhiteSpaceFieldRender
          value={value as WhiteSpace | undefined}
          onChange={onChange}
        />
      ),
    },
    textAlign: {
      type: 'custom',
      label: 'Text align',
      render: ({ value, onChange }) => (
        <TextAlignFieldRender
          value={value as ResponsiveValue<TextAlign> | undefined}
          onChange={onChange}
        />
      ),
    },
    textTransform: {
      type: 'custom',
      label: 'Text transform',
      render: ({ value, onChange }) => (
        <TextTransformFieldRender
          value={value as TextTransform | undefined}
          onChange={onChange}
        />
      ),
    },
    color: {
      type: 'custom',
      label: 'Text color',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Text color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_THEME_COLOR_TEXT}
        />
      ),
    },
    backgroundColor: {
      type: 'custom',
      label: 'Background',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Background"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={{ mode: 'custom', customHex: 'transparent' }}
        />
      ),
    },
    display: {
      type: 'custom',
      label: 'Display',
      render: ({ value, onChange }) => (
        <DisplayFieldRender
          value={value as Display | undefined}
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
    borderRadius: {
      type: 'custom',
      label: 'Border radius',
      render: ({ value, onChange }) => (
        <BorderRadiusFieldRender
          value={value as BorderRadius | undefined}
          onChange={onChange}
        />
      ),
    },
  },
  defaultProps: {
    text: 'Your heading here',
    level: 'h2',

    fontFamily: DEFAULT_THEME_FONT_HEADING,
    fontSize: { mobile: 32, tablet: 40, desktop: 56 },
    fontWeight: '600',
    fontStyle: 'normal',
    lineHeight: { mobile: 1.2 },
    letterSpacing: { mobile: 0 },
    whiteSpace: 'normal',
    textAlign: { mobile: 'left' },
    textTransform: 'none',

    color: DEFAULT_THEME_COLOR_TEXT,
    // Transparent default so the heading inherits its parent's background
    // unless the user explicitly opts in to a colored bg.
    backgroundColor: { mode: 'custom', customHex: 'transparent' },

    display: 'block',
    padding: {
      mobile: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    // Default bottom margin gives breathing room before the next block —
    // a common pain point with headings butting up against body text.
    margin: {
      mobile: { top: 0, right: 0, bottom: 16, left: 0 },
    },
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
  },
  render: Heading,
};

// ---------------------------------------------------------------------------
// BrandHeading — inline Heading variant scoped to Navbar's brand slot
// ---------------------------------------------------------------------------
//
// Same prop shape, same render function, same field set as Heading. Two
// differences:
//
//   1. `inline: true` — Puck attaches its dragRef directly to the `<h*>`
//      element instead of wrapping it in a draggable div. Keeps the brand
//      flush in the navbar's flex row (no extra wrapper distorting layout).
//
//   2. `resolvePermissions` locks `delete` when this heading is the only
//      occupant of a Navbar's `brand` slot, so every Navbar always has at
//      least one brand heading. Mirrors linkConfig's pattern for `links`.
//
// Registered in `config.ts` but deliberately omitted from every `categories`
// entry, so it never appears in the left-rail drawer — the only way to
// materialize one is via Navbar's `defaultProps.brand` seed.

export type BrandHeadingProps = HeadingProps;

export const brandHeadingConfig: ComponentConfig<BrandHeadingProps> = {
  label: 'Brand',
  inline: true,
  fields: headingConfig.fields,
  defaultProps: {
    ...headingConfig.defaultProps!,
    text: 'Brand Name',
    level: 'h3',
    fontSize: { mobile: 20 },
    margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
  },
  render: Heading,
  resolvePermissions: (_data, { permissions, parent }) => {
    if (!parent || parent.type !== 'Navbar') return permissions;
    const siblings = (parent.props as { brand?: unknown }).brand;
    if (Array.isArray(siblings) && siblings.length <= 1) {
      return { ...permissions, delete: false };
    }
    return permissions;
  },
};

export default Heading;
