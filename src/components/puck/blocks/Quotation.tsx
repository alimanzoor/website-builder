'use client';

import { type ComponentConfig, type PuckComponent } from '@puckeditor/core';
import { Quote } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

import { BorderField } from '@/components/puck/fields/BorderField';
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
import { generateResponsiveCSS } from '@/lib/css-generator';
import { isValidImageSrc } from '@/lib/image';
import {
  DEFAULT_THEME_FONT_BODY,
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

export type QuotationVariant = 'simple' | 'icon' | 'bar' | 'avatar';
export type QuotationFontWeight = '300' | '400' | '500' | '600' | '700';
export type QuotationTextAlign = 'left' | 'center' | 'right';

export type QuotationProps = {
  variant: QuotationVariant;

  quote: string;
  authorName: string;
  authorRole?: string;
  authorImage?: string;

  quoteFontFamily: ThemeFontValue;
  quoteFontSize: ResponsiveValue<number>;
  quoteFontWeight: QuotationFontWeight;
  quoteLineHeight: ResponsiveValue<number>;
  quoteColor: ThemeColorValue;
  quoteTextAlign: QuotationTextAlign;

  authorFontFamily: ThemeFontValue;
  authorFontSize: ResponsiveValue<number>;
  authorColor: ThemeColorValue;

  accentColor: ThemeColorValue;

  iconSize: number;
  barWidth: number;
  barRadius: number;
  avatarSize: number;

  background: ThemeColorValue;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  border: Border;
  borderRadius: BorderRadius;
};

const DEFAULT_QUOTE_COLOR: ThemeColorValue = {
  mode: 'theme',
  customHex: '#1f2937',
  themeToken: 'text',
};

const DEFAULT_AUTHOR_COLOR: ThemeColorValue = {
  mode: 'theme',
  customHex: '#6b7280',
  themeToken: 'text',
};

const DEFAULT_ACCENT_COLOR: ThemeColorValue = {
  mode: 'theme',
  customHex: '#0f766e',
  themeToken: 'primary',
};

const DEFAULT_BACKGROUND: ThemeColorValue = {
  mode: 'custom',
  customHex: 'transparent',
};

const DEFAULT_PADDING: ResponsiveValue<Spacing> = {
  mobile: { top: 24, right: 24, bottom: 24, left: 24 },
};

const DEFAULT_MARGIN: ResponsiveValue<Spacing> = {
  mobile: { top: 0, right: 0, bottom: 0, left: 0 },
};

const DEFAULT_BORDER_RADIUS: BorderRadius = {
  topLeft: 0,
  topRight: 0,
  bottomRight: 0,
  bottomLeft: 0,
};

const VALID_VARIANTS: ReadonlySet<QuotationVariant> = new Set([
  'simple',
  'icon',
  'bar',
  'avatar',
]);

const VALID_FONT_WEIGHTS: ReadonlySet<QuotationFontWeight> = new Set([
  '300',
  '400',
  '500',
  '600',
  '700',
]);

const VALID_TEXT_ALIGNS: ReadonlySet<QuotationTextAlign> = new Set([
  'left',
  'center',
  'right',
]);

function normalizeVariant(value: unknown): QuotationVariant {
  return typeof value === 'string' &&
    VALID_VARIANTS.has(value as QuotationVariant)
    ? (value as QuotationVariant)
    : 'simple';
}

function normalizeFontWeight(value: unknown): QuotationFontWeight {
  return typeof value === 'string' &&
    VALID_FONT_WEIGHTS.has(value as QuotationFontWeight)
    ? (value as QuotationFontWeight)
    : '400';
}

function normalizeTextAlign(value: unknown): QuotationTextAlign {
  return typeof value === 'string' &&
    VALID_TEXT_ALIGNS.has(value as QuotationTextAlign)
    ? (value as QuotationTextAlign)
    : 'left';
}

function clampNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number,
): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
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
  return DEFAULT_BORDER_RADIUS;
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

function spacingResponsiveToString(
  value: ResponsiveValue<Spacing> | undefined,
): ResponsiveValue<string> {
  const safe = value ?? DEFAULT_MARGIN;
  const out: ResponsiveValue<string> = {
    mobile: spacingToShorthand(normalizeSpacing(safe.mobile)),
  };
  if (safe.tablet)
    out.tablet = spacingToShorthand(normalizeSpacing(safe.tablet));
  if (safe.desktop)
    out.desktop = spacingToShorthand(normalizeSpacing(safe.desktop));
  return out;
}

function normalizeResponsiveNumber(
  value: ResponsiveValue<number> | undefined,
  fallback: ResponsiveValue<number>,
): ResponsiveValue<number> {
  if (!value || typeof value !== 'object') return fallback;
  const out: ResponsiveValue<number> = {
    mobile: Number.isFinite(value.mobile) ? value.mobile : fallback.mobile,
  };
  if (Number.isFinite(value.tablet)) out.tablet = value.tablet;
  if (Number.isFinite(value.desktop)) out.desktop = value.desktop;
  return out;
}

function unitlessResponsive(
  value: ResponsiveValue<number> | undefined,
  fallback: ResponsiveValue<number>,
): ResponsiveValue<string> {
  const safe = normalizeResponsiveNumber(value, fallback);
  const out: ResponsiveValue<string> = { mobile: String(safe.mobile) };
  if (safe.tablet !== undefined) out.tablet = String(safe.tablet);
  if (safe.desktop !== undefined) out.desktop = String(safe.desktop);
  return out;
}

const Quotation: PuckComponent<QuotationProps> = ({
  id,
  variant,
  quote,
  authorName,
  authorRole,
  authorImage,
  quoteFontFamily,
  quoteFontSize,
  quoteFontWeight,
  quoteLineHeight,
  quoteColor,
  quoteTextAlign,
  authorFontFamily,
  authorFontSize,
  authorColor,
  accentColor,
  iconSize,
  barWidth,
  barRadius,
  avatarSize,
  background,
  padding,
  margin,
  border,
  borderRadius,
}) => {
  const theme = useTheme();
  const currentVariant = normalizeVariant(variant);
  const resolvedQuoteColor = resolveThemeColor(
    normalizeThemeColor(quoteColor, DEFAULT_QUOTE_COLOR),
    theme,
  );
  const resolvedAuthorColor = resolveThemeColor(
    normalizeThemeColor(authorColor, DEFAULT_AUTHOR_COLOR),
    theme,
  );
  const resolvedAccent = resolveThemeColor(
    normalizeThemeColor(accentColor, DEFAULT_ACCENT_COLOR),
    theme,
  );
  const resolvedBg = resolveThemeColor(
    normalizeThemeColor(background, DEFAULT_BACKGROUND),
    theme,
  );
  const borderValue = border ?? DEFAULT_BORDER;
  const resolvedBorderColor = resolveThemeColor(
    normalizeThemeColor(borderValue.color),
    theme,
  );
  const resolvedQuoteFont = resolveThemeFont(
    normalizeThemeFont(quoteFontFamily, DEFAULT_THEME_FONT_HEADING),
    theme,
  );
  const resolvedAuthorFont = resolveThemeFont(
    normalizeThemeFont(authorFontFamily, DEFAULT_THEME_FONT_BODY),
    theme,
  );

  const generatedCSS = [
    generateResponsiveCSS(id, {
      padding: spacingResponsiveToString(padding ?? DEFAULT_PADDING),
      margin: spacingResponsiveToString(margin),
    }),
    generateResponsiveCSS(`${id}-quote`, {
      fontSize: normalizeResponsiveNumber(quoteFontSize, {
        mobile: 20,
        tablet: 22,
        desktop: 26,
      }),
      lineHeight: unitlessResponsive(quoteLineHeight, { mobile: 1.6 }),
    }),
    generateResponsiveCSS(`${id}-author`, {
      fontSize: normalizeResponsiveNumber(authorFontSize, { mobile: 14 }),
    }),
  ]
    .filter(Boolean)
    .join('\n');

  const safeAuthorName = typeof authorName === 'string' ? authorName.trim() : '';
  const safeAuthorRole = typeof authorRole === 'string' ? authorRole.trim() : '';
  const safeAuthorImage = typeof authorImage === 'string' ? authorImage.trim() : '';
  const safeIconSize = clampNumber(iconSize, 1, 200, 40);
  const safeBarWidth = clampNumber(barWidth, 0, 80, 4);
  const safeBarRadius = clampNumber(barRadius, 0, 200, 2);
  const safeAvatarSize = clampNumber(avatarSize, 1, 240, 48);

  const attribution = (safeAuthorName || safeAuthorRole) && (
    <div data-puck-id={`${id}-author`} style={{ marginTop: 16 }}>
      {currentVariant === 'avatar' &&
        safeAuthorImage &&
        isValidImageSrc(safeAuthorImage) && (
          // eslint-disable-next-line @next/next/no-img-element -- user-provided avatar URL needs arbitrary sizing.
          <img
            src={safeAuthorImage}
            alt={safeAuthorName}
            style={{
              width: safeAvatarSize,
              height: safeAvatarSize,
              borderRadius: '50%',
              objectFit: 'cover',
              display: 'inline-block',
              marginBottom: 8,
              verticalAlign: 'middle',
              marginRight: 12,
            }}
          />
        )}
      {safeAuthorName ? (
        <span
          style={{
            fontFamily: resolvedAuthorFont,
            color: resolvedAuthorColor,
            display: 'block',
          }}
        >
          {safeAuthorName}
        </span>
      ) : null}
      {safeAuthorRole ? (
        <span
          style={{
            fontFamily: resolvedAuthorFont,
            color: resolvedAuthorColor,
            opacity: 0.7,
            fontSize: '0.9em',
            display: 'block',
          }}
        >
          {safeAuthorRole}
        </span>
      ) : null}
    </div>
  );

  const quoteText = (
    <p
      data-puck-id={`${id}-quote`}
      style={{
        fontFamily: resolvedQuoteFont,
        fontWeight: normalizeFontWeight(quoteFontWeight),
        fontStyle: 'italic',
        color: resolvedQuoteColor,
        textAlign: normalizeTextAlign(quoteTextAlign),
        margin: 0,
      }}
    >
      {quote as ReactNode}
    </p>
  );

  const content = (() => {
    switch (currentVariant) {
      case 'icon':
        return (
          <div>
            <Quote
              size={safeIconSize}
              style={{ color: resolvedAccent, marginBottom: 12 }}
            />
            {quoteText}
            {attribution}
          </div>
        );
      case 'bar':
        return (
          <div
            style={{
              borderLeft: `${safeBarWidth}px solid ${resolvedAccent}`,
              borderRadius: safeBarRadius,
              paddingLeft: 20,
            }}
          >
            {quoteText}
            {attribution}
          </div>
        );
      case 'avatar':
        return (
          <div>
            {quoteText}
            {attribution}
          </div>
        );
      case 'simple':
      default:
        return (
          <div>
            {quoteText}
            {attribution}
          </div>
        );
    }
  })();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: generatedCSS }} />
      <blockquote
        data-puck-id={id}
        style={{
          margin: 0,
          background: resolvedBg,
          ...borderInlineStyles(borderValue, resolvedBorderColor),
          borderRadius: borderRadiusToShorthand(normalizeBorderRadius(borderRadius)),
        }}
      >
        {content}
      </blockquote>
    </>
  );
};

function TextFieldRender({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        value={typeof value === 'string' ? value : ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function TextareaFieldRender({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Textarea
        id={id}
        rows={4}
        value={typeof value === 'string' ? value : ''}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function VariantFieldRender({
  value,
  onChange,
}: {
  value: QuotationVariant | undefined;
  onChange: (value: QuotationVariant) => void;
}) {
  const current = normalizeVariant(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Style</Label>
      <Select
        value={current}
        onValueChange={(next) => onChange(normalizeVariant(next))}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="simple">Simple</SelectItem>
          <SelectItem value="icon">With icon</SelectItem>
          <SelectItem value="bar">With bar</SelectItem>
          <SelectItem value="avatar">With avatar</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ThemeFontFieldRender({
  label,
  value,
  onChange,
  fallback,
}: {
  label: string;
  value: ThemeFontValue | undefined;
  onChange: (value: ThemeFontValue) => void;
  fallback: ThemeFontValue;
}) {
  return (
    <ThemeFontField
      label={label}
      value={normalizeThemeFont(value, fallback)}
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
  fallback,
}: {
  label: string;
  value: ResponsiveValue<number> | undefined;
  onChange: (value: ResponsiveValue<number>) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  fallback: number;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<number> = value ?? { mobile: fallback };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = Number.isFinite(active) ? active : fallback;
  const setAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    let next = parsed;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    onChange({ ...safe, [bp]: next });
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
    </div>
  );
}

function NumberFieldRender({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  fallback,
}: {
  label: string;
  value: number | undefined;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  suffix: string;
  fallback: number;
}) {
  const current = clampNumber(value, min, max, fallback);
  const setValue = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange(clampNumber(parsed, min, max, fallback));
  };
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">{label}</Label>
      <div className="flex">
        <Input
          type="number"
          step={step}
          min={min}
          max={max}
          value={current}
          onChange={(e) => setValue(e.target.value)}
          className="font-mono text-xs rounded-r-none focus:z-10"
        />
        <span className="flex items-center rounded-r-md border border-l-0 border-input bg-muted px-2 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
    </div>
  );
}

function FontWeightFieldRender({
  value,
  onChange,
}: {
  value: QuotationFontWeight | undefined;
  onChange: (value: QuotationFontWeight) => void;
}) {
  const current = normalizeFontWeight(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Quote weight</Label>
      <Select
        value={current}
        onValueChange={(next) => onChange(normalizeFontWeight(next))}
      >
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

function TextAlignFieldRender({
  value,
  onChange,
}: {
  value: QuotationTextAlign | undefined;
  onChange: (value: QuotationTextAlign) => void;
}) {
  const current = normalizeTextAlign(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Quote align</Label>
      <Select
        value={current}
        onValueChange={(next) => onChange(normalizeTextAlign(next))}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="left">Left</SelectItem>
          <SelectItem value="center">Center</SelectItem>
          <SelectItem value="right">Right</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ThemeColorFieldRender({
  label,
  value,
  onChange,
  fallback,
}: {
  label: string;
  value: ThemeColorValue | undefined;
  onChange: (value: ThemeColorValue) => void;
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

function PaddingFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<Spacing> | undefined;
  onChange: (value: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<Spacing> = value ?? DEFAULT_PADDING;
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
  onChange: (value: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<Spacing> = value ?? DEFAULT_MARGIN;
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
  onChange: (value: BorderRadius) => void;
}) {
  return (
    <BorderRadiusField
      label="Border radius"
      value={normalizeBorderRadius(value)}
      onChange={onChange}
    />
  );
}

export const quotationConfig: ComponentConfig<QuotationProps> = {
  label: 'Quotation',
  fields: {
    variant: {
      type: 'custom',
      label: 'Style',
      render: ({ value, onChange }) => (
        <VariantFieldRender
          value={value as QuotationVariant | undefined}
          onChange={onChange}
        />
      ),
    },
    quote: {
      type: 'custom',
      label: 'Quote',
      contentEditable: true,
      render: ({ value, onChange }) => (
        <TextareaFieldRender
          id="quotation-quote"
          label="Quote"
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    authorName: {
      type: 'custom',
      label: 'Author name',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="quotation-author-name"
          label="Author name"
          value={value as string | undefined}
          onChange={onChange}
          placeholder="— Jane Smith"
        />
      ),
    },
    authorRole: {
      type: 'custom',
      label: 'Author role (optional)',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="quotation-author-role"
          label="Author role (optional)"
          value={value as string | undefined}
          onChange={onChange}
          placeholder="TripAdvisor Review"
        />
      ),
    },
    authorImage: {
      type: 'custom',
      label: 'Author photo URL',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="quotation-author-image"
          label="Author photo URL"
          value={value as string | undefined}
          onChange={onChange}
          placeholder="https://..."
        />
      ),
    },
    quoteFontFamily: {
      type: 'custom',
      label: 'Quote font',
      render: ({ value, onChange }) => (
        <ThemeFontFieldRender
          label="Quote font"
          value={value as ThemeFontValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_THEME_FONT_HEADING}
        />
      ),
    },
    quoteFontSize: {
      type: 'custom',
      label: 'Quote size',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Quote size"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={1}
          step={1}
          suffix="px"
          fallback={20}
        />
      ),
    },
    quoteFontWeight: {
      type: 'custom',
      label: 'Quote weight',
      render: ({ value, onChange }) => (
        <FontWeightFieldRender
          value={value as QuotationFontWeight | undefined}
          onChange={onChange}
        />
      ),
    },
    quoteLineHeight: {
      type: 'custom',
      label: 'Quote line height',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Quote line height"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={0.5}
          max={3}
          step={0.1}
          fallback={1.6}
        />
      ),
    },
    quoteColor: {
      type: 'custom',
      label: 'Quote color',
      render: ({ value, onChange }) => (
        <ThemeColorFieldRender
          label="Quote color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_QUOTE_COLOR}
        />
      ),
    },
    quoteTextAlign: {
      type: 'custom',
      label: 'Quote align',
      render: ({ value, onChange }) => (
        <TextAlignFieldRender
          value={value as QuotationTextAlign | undefined}
          onChange={onChange}
        />
      ),
    },
    authorFontFamily: {
      type: 'custom',
      label: 'Author font',
      render: ({ value, onChange }) => (
        <ThemeFontFieldRender
          label="Author font"
          value={value as ThemeFontValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_THEME_FONT_BODY}
        />
      ),
    },
    authorFontSize: {
      type: 'custom',
      label: 'Author size',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Author size"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={1}
          step={1}
          suffix="px"
          fallback={14}
        />
      ),
    },
    authorColor: {
      type: 'custom',
      label: 'Author color',
      render: ({ value, onChange }) => (
        <ThemeColorFieldRender
          label="Author color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_AUTHOR_COLOR}
        />
      ),
    },
    accentColor: {
      type: 'custom',
      label: 'Accent color',
      render: ({ value, onChange }) => (
        <ThemeColorFieldRender
          label="Accent color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_ACCENT_COLOR}
        />
      ),
    },
    iconSize: {
      type: 'custom',
      label: 'Icon size',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          label="Icon size"
          value={value as number | undefined}
          onChange={onChange}
          min={1}
          max={200}
          step={1}
          suffix="px"
          fallback={40}
        />
      ),
    },
    barWidth: {
      type: 'custom',
      label: 'Bar width',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          label="Bar width"
          value={value as number | undefined}
          onChange={onChange}
          min={0}
          max={80}
          step={1}
          suffix="px"
          fallback={4}
        />
      ),
    },
    barRadius: {
      type: 'custom',
      label: 'Bar radius',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          label="Bar radius"
          value={value as number | undefined}
          onChange={onChange}
          min={0}
          max={200}
          step={1}
          suffix="px"
          fallback={2}
        />
      ),
    },
    avatarSize: {
      type: 'custom',
      label: 'Avatar size',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          label="Avatar size"
          value={value as number | undefined}
          onChange={onChange}
          min={1}
          max={240}
          step={1}
          suffix="px"
          fallback={48}
        />
      ),
    },
    background: {
      type: 'custom',
      label: 'Background',
      render: ({ value, onChange }) => (
        <ThemeColorFieldRender
          label="Background"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_BACKGROUND}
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
          value={(value as Border | undefined) ?? DEFAULT_BORDER}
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
    variant: 'simple',

    quote:
      'The best restaurant experience we have ever had. Absolutely wonderful food and service.',
    authorName: '',
    authorRole: '',
    authorImage: '',

    quoteFontFamily: {
      mode: 'theme',
      customId: 'cormorant',
      themeToken: 'heading',
    },
    quoteFontSize: { mobile: 20, tablet: 22, desktop: 26 },
    quoteFontWeight: '400',
    quoteLineHeight: { mobile: 1.6 },
    quoteColor: DEFAULT_QUOTE_COLOR,
    quoteTextAlign: 'left',

    authorFontFamily: { mode: 'theme', customId: 'jost', themeToken: 'body' },
    authorFontSize: { mobile: 14 },
    authorColor: DEFAULT_AUTHOR_COLOR,

    accentColor: DEFAULT_ACCENT_COLOR,

    iconSize: 40,
    barWidth: 4,
    barRadius: 2,
    avatarSize: 48,

    background: DEFAULT_BACKGROUND,
    padding: DEFAULT_PADDING,
    margin: DEFAULT_MARGIN,
    border: DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  resolveFields: (data, { fields }) => {
    const variant = normalizeVariant(data.props.variant);
    const {
      authorImage: _authorImage,
      iconSize: _iconSize,
      barWidth: _barWidth,
      barRadius: _barRadius,
      avatarSize: _avatarSize,
      ...baseFields
    } = fields;
    void _authorImage;
    void _iconSize;
    void _barWidth;
    void _barRadius;
    void _avatarSize;

    if (variant === 'icon') {
      return { ...baseFields, iconSize: fields.iconSize } as typeof fields;
    }
    if (variant === 'bar') {
      return {
        ...baseFields,
        barWidth: fields.barWidth,
        barRadius: fields.barRadius,
      } as typeof fields;
    }
    if (variant === 'avatar') {
      return {
        ...baseFields,
        authorImage: fields.authorImage,
        avatarSize: fields.avatarSize,
      } as typeof fields;
    }
    return baseFields as typeof fields;
  },
  render: Quotation,
};

export default Quotation;
