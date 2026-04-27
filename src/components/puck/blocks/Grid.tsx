'use client';

import {
  type ComponentConfig,
  type PuckComponent,
  type Slot,
} from '@puckeditor/core';
import type { CSSProperties } from 'react';

import { BorderField } from '@/components/puck/fields/BorderField';
import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { GapField } from '@/components/puck/fields/GapField';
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
import { extractGapAxis, type FlexGap } from '@/lib/flex';
import {
  normalizeThemeColor,
  resolveThemeColor,
  useTheme,
  type ThemeColorValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';

export type GridAlignItems = 'start' | 'center' | 'end' | 'stretch';
export type GridDimension = ResponsiveValue<string>;
export type GridOverflow = 'visible' | 'hidden' | 'auto' | 'scroll' | 'clip';

export type GridProps = {
  columns: ResponsiveValue<number>;
  gap: ResponsiveValue<FlexGap>;
  autoRows: ResponsiveValue<string>;
  alignItems: GridAlignItems;

  width: GridDimension;
  maxWidth: GridDimension;
  height: GridDimension;
  overflow: GridOverflow;
  background: ThemeColorValue;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  border: Border;
  borderRadius: BorderRadius;
  customCSS: string;

  children: Slot;
};

const DEFAULT_GAP: FlexGap = { horizontal: 24, vertical: 24 };

function clampColumns(value: unknown): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : 1;
  return Math.max(1, Math.min(12, Math.floor(n)));
}

function columnsToTemplate(value: unknown): string {
  return `repeat(${clampColumns(value)}, 1fr)`;
}

function columnsResponsiveToTemplate(
  value: ResponsiveValue<number> | undefined,
): ResponsiveValue<string> {
  const safe = value ?? { mobile: 1 };
  return {
    mobile: columnsToTemplate(safe.mobile),
    ...(safe.tablet !== undefined && {
      tablet: columnsToTemplate(safe.tablet),
    }),
    ...(safe.desktop !== undefined && {
      desktop: columnsToTemplate(safe.desktop),
    }),
  };
}

function normalizeGap(value: unknown): FlexGap {
  if (
    value &&
    typeof value === 'object' &&
    'horizontal' in value &&
    'vertical' in value &&
    Number.isFinite((value as FlexGap).horizontal) &&
    Number.isFinite((value as FlexGap).vertical)
  ) {
    return value as FlexGap;
  }
  return DEFAULT_GAP;
}

function normalizeResponsiveGap(
  value: ResponsiveValue<FlexGap> | undefined,
): ResponsiveValue<FlexGap> {
  const safe = value ?? { mobile: DEFAULT_GAP };
  return {
    mobile: normalizeGap(safe.mobile),
    ...(safe.tablet !== undefined && { tablet: normalizeGap(safe.tablet) }),
    ...(safe.desktop !== undefined && { desktop: normalizeGap(safe.desktop) }),
  };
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
  return { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 };
}

function spacingResponsiveToString(
  value: ResponsiveValue<Spacing> | undefined,
): ResponsiveValue<string> {
  const safe = value ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  return {
    mobile: spacingToShorthand(normalizeSpacing(safe.mobile)),
    ...(safe.tablet !== undefined && {
      tablet: spacingToShorthand(normalizeSpacing(safe.tablet)),
    }),
    ...(safe.desktop !== undefined && {
      desktop: spacingToShorthand(normalizeSpacing(safe.desktop)),
    }),
  };
}

function normalizeDimensionValue(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim()) return value;
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value === 0 ? fallback : `${value}px`;
  }
  return fallback;
}

function dimensionResponsiveToString(
  value: GridDimension | ResponsiveValue<number> | undefined,
  fallback: string,
): ResponsiveValue<string> {
  const safe = value ?? { mobile: fallback };
  return {
    mobile: normalizeDimensionValue(safe.mobile, fallback),
    ...(safe.tablet !== undefined && {
      tablet: normalizeDimensionValue(safe.tablet, fallback),
    }),
    ...(safe.desktop !== undefined && {
      desktop: normalizeDimensionValue(safe.desktop, fallback),
    }),
  };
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

function normalizeAlignItems(value: unknown): GridAlignItems {
  return value === 'start' ||
    value === 'center' ||
    value === 'end' ||
    value === 'stretch'
    ? value
    : 'stretch';
}

const Grid: PuckComponent<GridProps> = ({
  id,
  columns,
  gap,
  autoRows,
  alignItems,
  width,
  maxWidth,
  height,
  overflow,
  background,
  padding,
  margin,
  border,
  borderRadius,
  customCSS,
  children: Children,
  puck,
}) => {
  const theme = useTheme();
  const isEditing = puck?.isEditing ?? false;
  const safeGap = normalizeResponsiveGap(gap);
  const safeOverflow: GridOverflow =
    overflow === 'hidden' ||
    overflow === 'auto' ||
    overflow === 'scroll' ||
    overflow === 'clip'
      ? overflow
      : 'visible';
  const borderValue = border ?? DEFAULT_BORDER;
  const resolvedBorderColor = resolveThemeColor(
    normalizeThemeColor(borderValue.color),
    theme,
  );

  const gridStyles: ResponsiveStyles = {
    width: dimensionResponsiveToString(width, 'auto'),
    maxWidth: dimensionResponsiveToString(maxWidth, 'none'),
    height: dimensionResponsiveToString(height, 'auto'),
    gridTemplateColumns: columnsResponsiveToTemplate(columns),
    columnGap: extractGapAxis(safeGap, 'horizontal'),
    rowGap: extractGapAxis(safeGap, 'vertical'),
    gridAutoRows: autoRows ?? { mobile: 'auto' },
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  const generatedCSS = generateResponsiveCSS(id, gridStyles);
  const customScopedCSS = buildCustomCSS(id, customCSS ?? '');
  const gridCSS = customScopedCSS
    ? `${generatedCSS}\n${customScopedCSS}`
    : generatedCSS;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: gridCSS }} />
      <div
        data-puck-id={id}
        style={{
          display: 'grid',
          alignItems: normalizeAlignItems(alignItems),
          overflow: safeOverflow,
          background: resolveThemeColor(normalizeThemeColor(background), theme),
          ...borderInlineStyles(borderValue, resolvedBorderColor),
          borderRadius: borderRadiusToShorthand(
            normalizeBorderRadius(borderRadius),
          ),
        }}
      >
        <Children
          className={`grid-slot${isEditing ? ' grid-slot-editing' : ''}`}
        />
      </div>
    </>
  );
};

function ColumnsFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<number> | undefined;
  onChange: (value: ResponsiveValue<number>) => void;
}) {
  const bp = usePuckViewport();
  const safe = value ?? { mobile: 1 };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = clampColumns(active);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Columns</Label>
      <Input
        type="number"
        min={1}
        max={12}
        step={1}
        value={safeActive}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isFinite(parsed)) return;
          onChange({ ...safe, [bp]: clampColumns(parsed) });
        }}
        className="font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Number of equal-width columns per breakpoint.
      </p>
    </div>
  );
}

function GapFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<FlexGap> | undefined;
  onChange: (value: ResponsiveValue<FlexGap>) => void;
}) {
  return (
    <GapField
      label="Gap"
      value={normalizeResponsiveGap(value)}
      onChange={onChange}
    />
  );
}

function AutoRowsFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<string> | undefined;
  onChange: (value: ResponsiveValue<string>) => void;
}) {
  const bp = usePuckViewport();
  const safe = value ?? { mobile: 'auto' };
  const active = resolveResponsiveValue(safe, bp);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Row height</Label>
      <Input
        type="text"
        value={typeof active === 'string' ? active : 'auto'}
        placeholder="auto"
        onChange={(e) => onChange({ ...safe, [bp]: e.target.value })}
        className="font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        auto, 200px, 1fr — controls minimum row height.
      </p>
    </div>
  );
}

function AlignItemsFieldRender({
  value,
  onChange,
}: {
  value: GridAlignItems | undefined;
  onChange: (value: GridAlignItems) => void;
}) {
  const current = normalizeAlignItems(value);
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Align items</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as GridAlignItems)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="start">Start</SelectItem>
          <SelectItem value="center">Center</SelectItem>
          <SelectItem value="end">End</SelectItem>
          <SelectItem value="stretch">Stretch</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function DimensionFieldRender({
  label,
  value,
  onChange,
  placeholder,
  helper,
  fallback,
}: {
  label: string;
  value: GridDimension | undefined;
  onChange: (value: GridDimension) => void;
  placeholder: string;
  helper?: string;
  fallback: string;
}) {
  const bp = usePuckViewport();
  const safe = value ?? { mobile: fallback };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = normalizeDimensionValue(active, fallback);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">{label}</Label>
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

function OverflowFieldRender({
  value,
  onChange,
}: {
  value: GridOverflow | undefined;
  onChange: (value: GridOverflow) => void;
}) {
  const current: GridOverflow = value ?? 'visible';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Overflow</Label>
      <Select value={current} onValueChange={(v) => onChange(v as GridOverflow)}>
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

function PaddingFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<Spacing> | undefined;
  onChange: (value: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe = value ?? {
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
  onChange: (value: ResponsiveValue<Spacing>) => void;
}) {
  const bp = usePuckViewport();
  const safe = value ?? {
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

function CustomCSSFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="grid-custom-css" className="text-xs font-medium">
        Custom CSS
      </Label>
      <Textarea
        id="grid-custom-css"
        value={value ?? ''}
        placeholder={'&:hover {\n  opacity: 0.9;\n}'}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-32 font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Scoped to this Grid. Inline style props still win unless you use
        !important.
      </p>
    </div>
  );
}

export const gridConfig: ComponentConfig<GridProps> = {
  label: 'Grid',
  fields: {
    columns: {
      type: 'custom',
      label: 'Columns',
      render: ({ value, onChange }) => (
        <ColumnsFieldRender
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
        />
      ),
    },
    gap: {
      type: 'custom',
      label: 'Gap',
      render: ({ value, onChange }) => (
        <GapFieldRender
          value={value as ResponsiveValue<FlexGap> | undefined}
          onChange={onChange}
        />
      ),
    },
    autoRows: {
      type: 'custom',
      label: 'Row height',
      render: ({ value, onChange }) => (
        <AutoRowsFieldRender
          value={value as ResponsiveValue<string> | undefined}
          onChange={onChange}
        />
      ),
    },
    alignItems: {
      type: 'custom',
      label: 'Align items',
      render: ({ value, onChange }) => (
        <AlignItemsFieldRender
          value={value as GridAlignItems | undefined}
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
          value={value as GridDimension | undefined}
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
          value={value as GridDimension | undefined}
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
          value={value as GridDimension | undefined}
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
          value={value as GridOverflow | undefined}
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
          value={normalizeThemeColor(value, {
            mode: 'custom',
            customHex: 'transparent',
          })}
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
    children: {
      type: 'slot',
    },
  },
  defaultProps: {
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: { mobile: { horizontal: 24, vertical: 24 } },
    autoRows: { mobile: 'auto' },
    alignItems: 'stretch',

    width: { mobile: 'auto' },
    maxWidth: { mobile: 'none' },
    height: { mobile: 'auto' },
    overflow: 'visible',
    background: { mode: 'custom', customHex: 'transparent' },
    padding: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
    margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
    border: DEFAULT_BORDER,
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
    customCSS: '',

    children: [],
  },
  render: Grid,
};

export default Grid;
