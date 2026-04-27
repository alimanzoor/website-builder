'use client';

import { type ComponentConfig, type PuckComponent } from '@puckeditor/core';
import { Star } from 'lucide-react';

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
import { Switch } from '@/components/ui/switch';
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
  normalizeThemeColor,
  resolveThemeColor,
  useTheme,
  type ThemeColorValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';

export type RatingAlignment = 'left' | 'center' | 'right';

export type RatingProps = {
  value: number;
  maxStars: number;

  activeColor: ThemeColorValue;
  inactiveColor: ThemeColorValue;

  starSize: ResponsiveValue<number>;

  label?: string;
  showValue: boolean;

  alignment: RatingAlignment;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
};

const DEFAULT_ACTIVE_COLOR: ThemeColorValue = {
  mode: 'theme',
  customHex: '#d4a017',
  themeToken: 'secondary',
};

const DEFAULT_INACTIVE_COLOR: ThemeColorValue = {
  mode: 'custom',
  customHex: '#e5e7eb',
};

const DEFAULT_SPACING: ResponsiveValue<Spacing> = {
  mobile: { top: 0, right: 0, bottom: 0, left: 0 },
};

const DEFAULT_STAR_SIZE: ResponsiveValue<number> = {
  mobile: 20,
  tablet: 20,
  desktop: 24,
};

const VALID_ALIGNMENTS: ReadonlySet<RatingAlignment> = new Set([
  'left',
  'center',
  'right',
]);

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

function normalizeAlignment(value: unknown): RatingAlignment {
  return typeof value === 'string' &&
    VALID_ALIGNMENTS.has(value as RatingAlignment)
    ? (value as RatingAlignment)
    : 'left';
}

function spacingResponsiveToString(
  rv: ResponsiveValue<Spacing> | undefined,
): ResponsiveValue<string> {
  const safe = rv ?? DEFAULT_SPACING;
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

function formatRatingValue(value: number): string {
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(1)));
}

const Rating: PuckComponent<RatingProps> = ({
  id,
  value,
  maxStars,
  activeColor,
  inactiveColor,
  starSize,
  label,
  showValue,
  alignment,
  padding,
  margin,
}) => {
  const theme = useTheme();
  const resolvedActive = resolveThemeColor(
    normalizeThemeColor(activeColor, DEFAULT_ACTIVE_COLOR),
    theme,
  );
  const resolvedInactive = resolveThemeColor(
    normalizeThemeColor(inactiveColor, DEFAULT_INACTIVE_COLOR),
    theme,
  );

  const clampedMax = Math.round(clampNumber(maxStars, 1, 10, 5));
  const finiteValue = clampNumber(value, 0, clampedMax, 0);
  const clampedValue = Math.max(0, Math.min(clampedMax, Math.round(finiteValue)));
  const currentAlignment = normalizeAlignment(alignment);
  const stars = Array.from({ length: clampedMax }, (_, i) => {
    const filled = i < clampedValue;
    return (
      <Star
        key={i}
        data-puck-id={`${id}-star`}
        style={{
          color: filled ? resolvedActive : resolvedInactive,
          fill: filled ? resolvedActive : 'transparent',
          flexShrink: 0,
        }}
      />
    );
  });

  const wrapperStyles: ResponsiveStyles = {
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  const generatedCSS = generateResponsiveCSS(id, wrapperStyles);

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: [
            generatedCSS,
            generateResponsiveCSS(`${id}-star`, {
              width: normalizeResponsiveNumber(starSize, DEFAULT_STAR_SIZE),
              height: normalizeResponsiveNumber(starSize, DEFAULT_STAR_SIZE),
            }),
          ]
            .filter(Boolean)
            .join('\n'),
        }}
      />
      <div
        data-puck-id={id}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems:
            currentAlignment === 'center'
              ? 'center'
              : currentAlignment === 'right'
                ? 'flex-end'
                : 'flex-start',
        }}
      >
        <div
          data-puck-id={`${id}-stars`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          {stars}
          {showValue ? (
            <span
              style={{
                color: resolvedActive,
                fontSize: '0.9em',
                fontWeight: 600,
                marginLeft: 4,
              }}
            >
              {formatRatingValue(finiteValue)}
            </span>
          ) : null}
        </div>
        {label ? (
          <span
            style={{
              fontSize: '0.8em',
              color: resolvedInactive,
              marginTop: 4,
            }}
          >
            {label}
          </span>
        ) : null}
      </div>
    </>
  );
};

function NumberFieldRender({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  id: string;
  label: string;
  value: number | undefined;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  const current = clampNumber(value, min, max, min);
  const update = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange(clampNumber(parsed, min, max, min));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(e) => update(e.target.value)}
        className="font-mono text-xs"
      />
    </div>
  );
}

function SwitchFieldRender({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: boolean | undefined;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label htmlFor={id} className="text-xs font-medium">
        {label}
      </Label>
      <Switch
        id={id}
        checked={value === true}
        onCheckedChange={(checked) => onChange(checked)}
      />
    </div>
  );
}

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
  onChange: (v: string) => void;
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
  onChange: (v: ResponsiveValue<number>) => void;
  min: number;
  max?: number;
  step: number;
  suffix: string;
  fallback: ResponsiveValue<number>;
}) {
  const bp = usePuckViewport();
  const safe = normalizeResponsiveNumber(value, fallback);
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = Number.isFinite(active) ? active : fallback.mobile;

  const setAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({
      ...safe,
      [bp]: max === undefined ? Math.max(min, parsed) : clampNumber(parsed, min, max, min),
    });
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
          value={safeActive}
          onChange={(e) => setAtBreakpoint(e.target.value)}
          className="font-mono text-xs rounded-r-none focus:z-10"
        />
        <span className="flex items-center rounded-r-md border border-l-0 border-input bg-muted px-2 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
    </div>
  );
}

function AlignmentFieldRender({
  value,
  onChange,
}: {
  value: RatingAlignment | undefined;
  onChange: (v: RatingAlignment) => void;
}) {
  const current = normalizeAlignment(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Alignment</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as RatingAlignment)}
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

function PaddingFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<Spacing> | undefined;
  onChange: (v: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<Spacing> = value ?? DEFAULT_SPACING;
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
  const safe: ResponsiveValue<Spacing> = value ?? DEFAULT_SPACING;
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

export const ratingConfig: ComponentConfig<RatingProps> = {
  label: 'Rating',
  fields: {
    value: {
      type: 'custom',
      label: 'Rating value',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          id="rating-value"
          label="Rating value"
          value={value as number | undefined}
          onChange={onChange}
          min={0}
          max={10}
          step={0.1}
        />
      ),
    },
    maxStars: {
      type: 'custom',
      label: 'Max stars',
      render: ({ value, onChange }) => (
        <NumberFieldRender
          id="rating-max-stars"
          label="Max stars"
          value={value as number | undefined}
          onChange={onChange}
          min={1}
          max={10}
          step={1}
        />
      ),
    },
    showValue: {
      type: 'custom',
      label: 'Show numeric value',
      render: ({ value, onChange }) => (
        <SwitchFieldRender
          id="rating-show-value"
          label="Show numeric value"
          value={value as boolean | undefined}
          onChange={onChange}
        />
      ),
    },
    label: {
      type: 'custom',
      label: 'Label (optional)',
      render: ({ value, onChange }) => (
        <TextFieldRender
          id="rating-label"
          label="Label (optional)"
          value={value as string | undefined}
          placeholder="Based on 124 reviews"
          onChange={onChange}
        />
      ),
    },
    activeColor: {
      type: 'custom',
      label: 'Star color',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Star color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_ACTIVE_COLOR}
        />
      ),
    },
    inactiveColor: {
      type: 'custom',
      label: 'Empty star color',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Empty star color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_INACTIVE_COLOR}
        />
      ),
    },
    starSize: {
      type: 'custom',
      label: 'Star size',
      render: ({ value, onChange }) => (
        <ResponsiveNumberFieldRender
          label="Star size"
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
          min={1}
          step={1}
          suffix="px"
          fallback={DEFAULT_STAR_SIZE}
        />
      ),
    },
    alignment: {
      type: 'custom',
      label: 'Alignment',
      render: ({ value, onChange }) => (
        <AlignmentFieldRender
          value={value as RatingAlignment | undefined}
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
  },
  defaultProps: {
    value: 5,
    maxStars: 5,

    activeColor: DEFAULT_ACTIVE_COLOR,
    inactiveColor: DEFAULT_INACTIVE_COLOR,

    starSize: DEFAULT_STAR_SIZE,

    label: '',
    showValue: false,

    alignment: 'left',
    padding: DEFAULT_SPACING,
    margin: DEFAULT_SPACING,
  },
  render: Rating,
};

export default Rating;
