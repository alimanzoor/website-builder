'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { resolveResponsiveValue, type ResponsiveValue } from '@/lib/breakpoints';
import { type FlexGap } from '@/lib/flex';
import { usePuckViewport } from '@/lib/usePuckViewport';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type GapFieldProps = {
  value: ResponsiveValue<FlexGap>;
  onChange: (value: ResponsiveValue<FlexGap>) => void;
  label?: string;
};

// ---------------------------------------------------------------------------
// Normalizer
// ---------------------------------------------------------------------------

const DEFAULT_GAP: FlexGap = { horizontal: 0, vertical: 0 };

function normalizeGap(v: unknown): FlexGap {
  if (
    v &&
    typeof v === 'object' &&
    'horizontal' in v &&
    'vertical' in v &&
    Number.isFinite((v as FlexGap).horizontal) &&
    Number.isFinite((v as FlexGap).vertical)
  ) {
    return v as FlexGap;
  }
  return DEFAULT_GAP;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

// Viewport-aware gap field. Shows two number inputs (Horizontal, Vertical)
// for the currently active breakpoint — same sidebar-shows-active-viewport
// convention used by SpacingField, FontField, etc.
export function GapField({
  value,
  onChange,
  label = 'Gap',
}: GapFieldProps) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<FlexGap> = value ?? { mobile: DEFAULT_GAP };
  const active = normalizeGap(resolveResponsiveValue(safe, bp));

  const set = (key: keyof FlexGap, raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const next = Math.max(0, parsed);
    onChange({ ...safe, [bp]: { ...active, [key]: next } });
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="flex">
        {/* Horizontal (column-gap) */}
        <div className="flex flex-1 flex-col gap-1">
          <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
            Horiz
          </Label>
          <Input
            type="number"
            step={1}
            min={0}
            value={Number.isFinite(active.horizontal) ? active.horizontal : 0}
            onChange={(e) => set('horizontal', e.target.value)}
            className="rounded-r-none font-mono text-xs"
          />
        </div>
        {/* Vertical (row-gap) */}
        <div className="flex flex-1 flex-col gap-1 -ml-px">
          <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
            Vert
          </Label>
          <Input
            type="number"
            step={1}
            min={0}
            value={Number.isFinite(active.vertical) ? active.vertical : 0}
            onChange={(e) => set('vertical', e.target.value)}
            className="-ml-px rounded-l-none font-mono text-xs focus:z-10"
          />
        </div>
      </div>
    </div>
  );
}
