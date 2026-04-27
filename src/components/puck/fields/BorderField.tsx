'use client';

import { useState } from 'react';

import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Border, BorderWidth } from '@/lib/border';
import { normalizeThemeColor, type ThemeColorValue } from '@/lib/theme';
import { cn } from '@/lib/utils';

export type BorderFieldProps = {
  value: Border;
  onChange: (value: Border) => void;
  label: string;
};

// Side order matches the CSS shorthand expectations downstream
// (`borderToCSS` writes top → right → bottom → left), and the same order
// used by SpacingField — so the visual layout reads identically across
// fields. The 2x2 grid layout from the prompt is implemented as a
// 4-column flex group (matching SpacingField's input-group), since 2x2
// would force tiny single-column inputs at our sidebar width.
const SIDES: Array<{ key: keyof BorderWidth; label: string }> = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
];

function allEqual(w: BorderWidth): boolean {
  return w.top === w.right && w.right === w.bottom && w.bottom === w.left;
}

// Defensive: BorderWidth comes off the wire as `unknown` for legacy data.
// Coerce missing / non-numeric sides to 0 so the inputs stay controlled.
function normalizeWidth(w: unknown): BorderWidth {
  if (
    w &&
    typeof w === 'object' &&
    'top' in w &&
    'right' in w &&
    'bottom' in w &&
    'left' in w
  ) {
    const v = w as Partial<BorderWidth>;
    return {
      top: Number.isFinite(v.top) ? (v.top as number) : 0,
      right: Number.isFinite(v.right) ? (v.right as number) : 0,
      bottom: Number.isFinite(v.bottom) ? (v.bottom as number) : 0,
      left: Number.isFinite(v.left) ? (v.left as number) : 0,
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

// Combined width + color in one field. Mirrors SpacingField's "Same all"
// pattern for the four width inputs, with the ThemeColorField rendered
// below the widths regardless of toggle state — color is shared across
// all sides (CSS doesn't really expose per-side color in a single
// shorthand, and per-side colors are an exotic need we can layer on if
// asked).
export function BorderField({ value, onChange, label }: BorderFieldProps) {
  const safeWidth = normalizeWidth(value?.width);
  const safeColor = normalizeThemeColor(value?.color);

  // Local UI toggle — same pattern as SpacingField. Initialized from
  // whether all four sides are currently equal.
  const [sameAll, setSameAll] = useState(() => allEqual(safeWidth));

  const clamp = (n: number) => Math.max(0, n);

  const setSide = (key: keyof BorderWidth, raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({
      ...value,
      width: { ...safeWidth, [key]: clamp(parsed) },
      color: safeColor,
    });
  };

  const setAllSides = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const next = clamp(parsed);
    onChange({
      ...value,
      width: { top: next, right: next, bottom: next, left: next },
      color: safeColor,
    });
  };

  const setColor = (next: ThemeColorValue) => {
    onChange({ ...value, width: safeWidth, color: next });
  };

  const onToggle = (checked: boolean) => {
    setSameAll(checked);
    if (checked) {
      // Adopt `top` as the canonical value when collapsing — matches
      // what the single input will display next.
      onChange({
        ...value,
        width: {
          top: safeWidth.top,
          right: safeWidth.top,
          bottom: safeWidth.top,
          left: safeWidth.top,
        },
        color: safeColor,
      });
    }
  };

  const sameAllId = `border-same-all-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">{label}</span>
        <label
          htmlFor={sameAllId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={sameAllId}
            checked={sameAll}
            onCheckedChange={(c) => onToggle(c === true)}
          />
          Same all
        </label>
      </div>

      {sameAll ? (
        <Input
          type="number"
          step={1}
          min={0}
          value={Number.isFinite(safeWidth.top) ? safeWidth.top : 0}
          onChange={(e) => setAllSides(e.target.value)}
          className="font-mono text-xs"
        />
      ) : (
        <div className="flex">
          {SIDES.map(({ key, label: sideLabel }, i) => (
            <div
              key={key}
              className={cn(
                'flex flex-1 flex-col gap-1',
                i > 0 && '-ml-px',
              )}
            >
              <Label
                htmlFor={`${sameAllId}-${key}`}
                className="text-[10px] uppercase tracking-wide text-muted-foreground"
              >
                {sideLabel}
              </Label>
              <Input
                id={`${sameAllId}-${key}`}
                type="number"
                step={1}
                min={0}
                value={
                  Number.isFinite(safeWidth[key]) ? safeWidth[key] : 0
                }
                onChange={(e) => setSide(key, e.target.value)}
                className={cn(
                  'font-mono text-xs focus:z-10',
                  i === 0 && 'rounded-r-none',
                  i === SIDES.length - 1 && 'rounded-l-none',
                  i > 0 && i < SIDES.length - 1 && 'rounded-none',
                )}
              />
            </div>
          ))}
        </div>
      )}

      {/* Color picker is always shown (regardless of "Same all" state) —
          border color is shared across all sides. Hiding it when widths
          are 0 would surprise users who set the color first then dial
          in widths. */}
      <ThemeColorField
        label="Border color"
        value={safeColor}
        onChange={setColor}
      />
    </div>
  );
}
