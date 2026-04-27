'use client';

import { useState } from 'react';

import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

export type ColorPickerProps = {
  // Hex with optional alpha: "#rgb", "#rrggbb", "#rrggbbaa", or the special
  // sentinel "transparent". Anything else is treated as invalid input and
  // rejected without firing onChange.
  value: string;
  onChange: (value: string) => void;
  label?: string;
};

// Restaurant-friendly default palette. Picked by hand to cover neutrals and a
// warm/cool spread that reads well on hero sections, menu blocks, footers.
// Keeping this in the same file as the picker makes it trivial for any
// designer to scan + swap presets without spelunking through abstractions.
const PRESETS: { name: string; hex: string }[] = [
  { name: 'White', hex: '#ffffff' },
  { name: 'Cream', hex: '#fef3c7' },
  { name: 'Light gray', hex: '#e5e5e5' },
  { name: 'Mid gray', hex: '#9ca3af' },
  { name: 'Dark gray', hex: '#374151' },
  { name: 'Black', hex: '#000000' },
  { name: 'Soft pink', hex: '#fbcfe8' },
  { name: 'Mustard', hex: '#d4a017' },
  { name: 'Terracotta', hex: '#c2410c' },
  { name: 'Deep red', hex: '#991b1b' },
  { name: 'Forest', hex: '#166534' },
  { name: 'Teal', hex: '#0f766e' },
  { name: 'Navy', hex: '#1e3a8a' },
];

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

// Expand "#rgb" → "#rrggbb" so downstream code never has to special-case the
// shorthand. We never expand into the alpha slot — Puck-stored values are
// already long-form by the time the picker reads them.
function normalizeHex(hex: string): string {
  if (hex.length === 4) {
    const [, r, g, b] = hex;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return hex.toLowerCase();
}

export function parseHexAlpha(input: string): { hex: string; alpha: number } {
  if (input === 'transparent') return { hex: '#000000', alpha: 0 };
  if (!HEX_RE.test(input)) return { hex: '#000000', alpha: 100 };
  const normalized = normalizeHex(input);
  if (normalized.length === 9) {
    const baseHex = normalized.slice(0, 7);
    const alphaHex = normalized.slice(7);
    const alpha = Math.round((parseInt(alphaHex, 16) / 255) * 100);
    return { hex: baseHex, alpha };
  }
  return { hex: normalized, alpha: 100 };
}

export function combineHexAlpha(hex: string, alpha: number): string {
  const base = HEX_RE.test(hex) ? normalizeHex(hex) : '#000000';
  // 7-char base hex only — combining onto an already-aliased 9-char value
  // is a no-op since we strip alpha before re-applying.
  const stripped = base.length === 9 ? base.slice(0, 7) : base;
  const clamped = Math.max(0, Math.min(100, alpha));
  if (clamped === 100) return stripped;
  const alphaByte = Math.round((clamped / 100) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${stripped}${alphaByte}`;
}

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  // Controlled popover so we can close it on preset / native-picker
  // commits without losing focus management Radix gives us for free
  // when the user dismisses normally (Esc, outside click).
  const [open, setOpen] = useState(false);
  const { hex, alpha } = parseHexAlpha(value);
  // Local hex draft so the user can type "#ff" without the picker rejecting
  // the intermediate string. We commit to onChange only when the draft
  // parses cleanly.
  const [hexDraft, setHexDraft] = useState(hex);
  // React's "store info from previous renders" pattern: when the parent
  // value changes (preset click, color input, slider) the draft resyncs in
  // the same render — avoids the extra render an effect would cost, and is
  // safe because we only call setState conditionally on a derived value
  // changing, not on every render.
  const [lastSyncedHex, setLastSyncedHex] = useState(hex);
  if (lastSyncedHex !== hex) {
    setLastSyncedHex(hex);
    setHexDraft(hex);
  }

  const commit = (nextHex: string, nextAlpha: number) => {
    if (!HEX_RE.test(nextHex)) return;
    onChange(combineHexAlpha(nextHex, nextAlpha));
  };

  // When the user picks a color while the current alpha is 0 (i.e. fully
  // transparent — e.g. the Section default "transparent"), they almost
  // certainly want the picked color visible. Snap alpha to 100 so the new
  // selection actually shows up. The slider remains the only path to
  // intentionally produce alpha=0; once they've done that *after* picking
  // a hex, this snap no longer triggers.
  const commitColor = (nextHex: string) => {
    commit(nextHex, alpha === 0 ? 100 : alpha);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <span className="text-xs font-medium text-foreground">{label}</span>
      ) : null}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              'flex h-9 w-full items-center gap-2 rounded-md border border-input bg-background px-2 text-sm transition-colors',
              'hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none',
            )}
          >
            <span
              aria-hidden
              className="size-6 rounded border border-border bg-[repeating-conic-gradient(#d1d5db_0%_25%,#ffffff_0%_50%)] bg-size-[8px_8px]"
            >
              <span
                className="block size-full rounded"
                style={{ background: value }}
              />
            </span>
            <span className="truncate font-mono text-xs uppercase">
              {value}
            </span>
          </button>
        </PopoverTrigger>

        <PopoverContent align="start" className="w-64">
          <div className="flex items-center gap-2">
            <input
              type="color"
              aria-label="Pick color"
              value={hex}
              onChange={(e) => {
                const next = e.target.value.toLowerCase();
                setHexDraft(next);
                commitColor(next);
                // Native picker emits a single commit on close; treat
                // that as the user's terminal action and dismiss.
                setOpen(false);
              }}
              className="size-9 cursor-pointer rounded border border-border bg-transparent p-0.5"
            />
            <Input
              value={hexDraft}
              onChange={(e) => {
                const raw = e.target.value;
                setHexDraft(raw);
                if (HEX_RE.test(raw)) {
                  // Strip alpha if user typed a 9-char value — alpha is
                  // edited via the slider, not the hex field, to avoid
                  // two sources of truth fighting each other.
                  const normalized = normalizeHex(raw);
                  const baseOnly =
                    normalized.length === 9
                      ? normalized.slice(0, 7)
                      : normalized;
                  commitColor(baseOnly);
                }
              }}
              className="flex-1 font-mono text-xs uppercase"
              placeholder="#000000"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Opacity</span>
              <span className="font-mono">{alpha}%</span>
            </div>
            <Slider
              value={[alpha]}
              min={0}
              max={100}
              step={1}
              onValueChange={(values) => {
                const next = values[0] ?? 100;
                commit(hex, next);
              }}
            />
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.hex}
                type="button"
                title={p.name}
                aria-label={p.name}
                onClick={() => {
                  setHexDraft(p.hex);
                  commitColor(p.hex);
                  setOpen(false);
                }}
                className={cn(
                  'size-7 rounded border border-border transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
                  hex === p.hex && 'ring-2 ring-ring',
                )}
                style={{ background: p.hex }}
              />
            ))}
            {/* Transparent preset. Distinct from the regular presets in two
                ways:
                  1. Commits alpha=0 directly (commitColor would snap it
                     back to 100 to keep newly-picked colors visible —
                     here we explicitly want invisibility).
                  2. Renders the canonical "transparent" string rather
                     than a hex+alpha combo so the stored value matches
                     CSS keyword form when the user picks it. The
                     ColorPicker already round-trips "transparent" via
                     parseHexAlpha, so this stays compatible with
                     existing data. */}
            <button
              type="button"
              title="Transparent"
              aria-label="Transparent"
              onClick={() => {
                onChange('transparent');
                setOpen(false);
              }}
              className={cn(
                'size-7 rounded border border-border bg-[repeating-conic-gradient(#d1d5db_0%_25%,#ffffff_0%_50%)] bg-size-[8px_8px] transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
                alpha === 0 && 'ring-2 ring-ring',
              )}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
