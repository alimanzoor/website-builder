'use client';

import { useState } from 'react';

import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BorderRadius } from '@/lib/breakpoints';
import { cn } from '@/lib/utils';

export type BorderRadiusFieldProps = {
  value: BorderRadius;
  onChange: (value: BorderRadius) => void;
  label: string;
};

// Corner order matches the CSS `border-radius` shorthand: clockwise from
// top-left. The display labels are abbreviated ("Top L" / "Top R" / etc.)
// to fit comfortably in the 4-up input group without wrapping.
const CORNERS: Array<{ key: keyof BorderRadius; label: string }> = [
  { key: 'topLeft', label: 'Top L' },
  { key: 'topRight', label: 'Top R' },
  { key: 'bottomRight', label: 'Bottom R' },
  { key: 'bottomLeft', label: 'Bottom L' },
];

function allEqual(r: BorderRadius): boolean {
  return (
    r.topLeft === r.topRight &&
    r.topRight === r.bottomRight &&
    r.bottomRight === r.bottomLeft
  );
}

export function BorderRadiusField({
  value,
  onChange,
  label,
}: BorderRadiusFieldProps) {
  // Local UI toggle — same pattern as SpacingField. Initialized from whether
  // all four corners are currently equal, but stored separately so toggling
  // OFF doesn't auto-flip back ON when the user happens to equalize values.
  const [sameAll, setSameAll] = useState(() => allEqual(value));

  // Border radius can never be negative — geometrically meaningless. No
  // `allowNegative` prop here unlike SpacingField.
  const clamp = (n: number) => Math.max(0, n);

  const setCorner = (key: keyof BorderRadius, raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({ ...value, [key]: clamp(parsed) });
  };

  const setAllCorners = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const next = clamp(parsed);
    onChange({
      topLeft: next,
      topRight: next,
      bottomRight: next,
      bottomLeft: next,
    });
  };

  const onToggle = (checked: boolean) => {
    setSameAll(checked);
    if (checked) {
      // Adopt topLeft as the canonical value when collapsing — predictable
      // and matches what the single input will display next.
      onChange({
        topLeft: value.topLeft,
        topRight: value.topLeft,
        bottomRight: value.topLeft,
        bottomLeft: value.topLeft,
      });
    }
  };

  const sameAllId = `same-all-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="flex flex-col gap-2">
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
          value={Number.isFinite(value.topLeft) ? value.topLeft : 0}
          onChange={(e) => setAllCorners(e.target.value)}
          className="font-mono text-xs"
        />
      ) : (
        // Same input-group pattern as SpacingField: edges joined, inner
        // borders collapsed via `-ml-px`, only the outer corners rounded.
        <div className="flex">
          {CORNERS.map(({ key, label: cornerLabel }, i) => (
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
                {cornerLabel}
              </Label>
              <Input
                id={`${sameAllId}-${key}`}
                type="number"
                step={1}
                min={0}
                value={Number.isFinite(value[key]) ? value[key] : 0}
                onChange={(e) => setCorner(key, e.target.value)}
                className={cn(
                  'font-mono text-xs focus:z-10',
                  i === 0 && 'rounded-r-none',
                  i === CORNERS.length - 1 && 'rounded-l-none',
                  i > 0 && i < CORNERS.length - 1 && 'rounded-none',
                )}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
