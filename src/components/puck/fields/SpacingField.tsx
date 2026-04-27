'use client';

import { useState } from 'react';

import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Spacing } from '@/lib/breakpoints';
import { cn } from '@/lib/utils';

export type SpacingFieldProps = {
  value: Spacing;
  onChange: (value: Spacing) => void;
  label: string;
  // Padding can't be negative; margin can. Default false (padding semantics)
  // because most blocks reach for spacing as padding before margin.
  allowNegative?: boolean;
};

const SIDES: Array<{ key: keyof Spacing; label: string }> = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
];

function allEqual(s: Spacing): boolean {
  return s.top === s.right && s.right === s.bottom && s.bottom === s.left;
}

export function SpacingField({
  value,
  onChange,
  label,
  allowNegative = false,
}: SpacingFieldProps) {
  // Local UI toggle for "same all". Initialized from whether all four sides
  // are currently equal, but stored separately so toggling stays smooth even
  // if the user manually equalizes the sides afterward (we don't want the
  // checkbox flipping on its own then).
  const [sameAll, setSameAll] = useState(() => allEqual(value));

  const clamp = (n: number) => (allowNegative ? n : Math.max(0, n));

  const setSide = (key: keyof Spacing, raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({ ...value, [key]: clamp(parsed) });
  };

  const setAllSides = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const next = clamp(parsed);
    onChange({ top: next, right: next, bottom: next, left: next });
  };

  const onToggle = (checked: boolean) => {
    setSameAll(checked);
    if (checked) {
      // Adopt `top` as the canonical value when collapsing — predictable and
      // matches what the single input will display next.
      onChange({
        top: value.top,
        right: value.top,
        bottom: value.top,
        left: value.top,
      });
    }
    // Toggling OFF: keep the four (currently equal) values; user edits
    // diverge them. No data write needed.
  };

  const sameAllId = `same-all-${label.toLowerCase()}`;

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
          min={allowNegative ? undefined : 0}
          // Coerce missing/non-numeric to 0 so the Input is always controlled.
          // Without this, stale data with the wrong shape (e.g. legacy string
          // shorthand) would leave value.top undefined and React warns about
          // an uncontrolled→controlled transition on first edit.
          value={Number.isFinite(value.top) ? value.top : 0}
          onChange={(e) => setAllSides(e.target.value)}
          className="font-mono text-xs"
        />
      ) : (
        // Input-group: 4 inputs joined edge-to-edge in a single row. The
        // `-ml-px` collapses adjacent borders so the seam reads as one
        // hairline rather than two; rounded corners only on the outer
        // edges of the group. focus:z-10 lifts the focused input above
        // its neighbors so the focus ring is fully visible.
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
                min={allowNegative ? undefined : 0}
                // See note in the same-all branch: coerce non-numeric to 0
                // to keep the Input controlled across stale-data states.
                value={Number.isFinite(value[key]) ? value[key] : 0}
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
    </div>
  );
}
