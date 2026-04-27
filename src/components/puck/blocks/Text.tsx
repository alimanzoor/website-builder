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
  DEFAULT_THEME_FONT_BODY,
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

export type TextTag = 'p' | 'div';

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

export type TextTransform = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export type TextProps = {
  text: string;
  tag: TextTag;

  fontFamily: ThemeFontValue;
  fontSize: ResponsiveValue<number>;
  fontWeight: FontWeight;
  fontStyle: FontStyle;
  lineHeight: ResponsiveValue<number>;
  letterSpacing: ResponsiveValue<number>;
  whiteSpace: WhiteSpace;
  textAlign: ResponsiveValue<TextAlign>;
  textTransform: TextTransform;

  color: ThemeColorValue;
  backgroundColor: ThemeColorValue;

  display: Display;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  borderRadius: BorderRadius;
};

const VALID_TAGS: ReadonlySet<TextTag> = new Set(['p', 'div']);

const VALID_TEXT_TRANSFORMS: ReadonlySet<TextTransform> = new Set([
  'none',
  'uppercase',
  'lowercase',
  'capitalize',
]);

const LINE_HEIGHT_MIN = 0.5;
const LINE_HEIGHT_MAX = 3;
const LETTER_SPACING_MIN = -10;
const LETTER_SPACING_MAX = 50;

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

function normalizeTag(value: unknown): TextTag {
  return typeof value === 'string' && VALID_TAGS.has(value as TextTag)
    ? (value as TextTag)
    : 'p';
}

function normalizeTextTransform(value: unknown): TextTransform {
  return typeof value === 'string' &&
    VALID_TEXT_TRANSFORMS.has(value as TextTransform)
    ? (value as TextTransform)
    : 'none';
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

function unitlessResponsive(
  rv: ResponsiveValue<number>,
): ResponsiveValue<string> {
  const out: ResponsiveValue<string> = { mobile: String(rv.mobile) };
  if (rv.tablet !== undefined) out.tablet = String(rv.tablet);
  if (rv.desktop !== undefined) out.desktop = String(rv.desktop);
  return out;
}

const Text: PuckComponent<TextProps> = ({
  id,
  text,
  tag,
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
  const tagName = normalizeTag(tag);

  const resolvedFontFamily = resolveThemeFont(
    normalizeThemeFont(fontFamily, DEFAULT_THEME_FONT_BODY),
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
          ref: puck?.dragRef,
          style: {
            fontFamily: resolvedFontFamily,
            fontWeight,
            fontStyle,
            color: resolvedColor,
            background: resolvedBg,
            display,
            whiteSpace,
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
        placeholder="Your text here"
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function TagFieldRender({
  value,
  onChange,
}: {
  value: TextTag | undefined;
  onChange: (v: TextTag) => void;
}) {
  const current = normalizeTag(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Element</Label>
      <Select value={current} onValueChange={(v) => onChange(v as TextTag)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="p">Paragraph</SelectItem>
          <SelectItem value="div">Div</SelectItem>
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
      value={normalizeThemeFont(value, DEFAULT_THEME_FONT_BODY)}
      onChange={onChange}
    />
  );
}

function ResponsiveNumberFieldRender({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  helperText,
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
  const current: FontWeight = value ?? '400';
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

export const textConfig: ComponentConfig<TextProps> = {
  label: 'Text',
  fields: {
    text: {
      type: 'custom',
      label: 'Text',
      contentEditable: true,
      render: ({ value, onChange }) => (
        <TextFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    tag: {
      type: 'custom',
      label: 'Element',
      render: ({ value, onChange }) => (
        <TagFieldRender
          value={value as TextTag | undefined}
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
          fallback={16}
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
          helperText="Unitless multiplier (1.6 = 160%)"
          fallback={1.6}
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
    tag: 'p',
    text: 'Your text here',

    fontFamily: { mode: 'theme', customId: 'jost', themeToken: 'body' },
    fontSize: { mobile: 16, tablet: 16, desktop: 18 },
    fontWeight: '400',
    fontStyle: 'normal',
    lineHeight: { mobile: 1.6 },
    letterSpacing: { mobile: 0 },
    textAlign: { mobile: 'left' },
    whiteSpace: 'normal',
    textTransform: 'none',

    color: { mode: 'theme', customHex: '#1f2937', themeToken: 'text' },
    backgroundColor: { mode: 'custom', customHex: 'transparent' },

    display: 'block',
    padding: {
      mobile: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    margin: {
      mobile: { top: 0, right: 0, bottom: 8, left: 0 },
    },
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
  },
  render: Text,
};

export default Text;
