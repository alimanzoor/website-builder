'use client';

import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FONT_CATEGORIES,
  FONT_FAMILIES,
  getFontById,
  getFontsByCategory,
} from '@/lib/fonts';

export type FontFieldProps = {
  // Stored value: a font `id` from FONT_FAMILIES (e.g. "cormorant").
  // Storing the id rather than the full `font-family` string keeps the data
  // small and makes registry-level changes (rename, swap foundry, alias)
  // non-breaking for stored sites.
  value: string;
  onChange: (id: string) => void;
  label?: string;
};

export function FontField({ value, onChange, label }: FontFieldProps) {
  const selected = getFontById(value);
  // Visual-fallback rule: if the stored id no longer matches any registered
  // font (e.g. user dropped a font from the registry), show the first font
  // as visually selected so the trigger doesn't read "Choose...". We do NOT
  // write back here — silent edits-on-render erase user intent (think:
  // they pasted in a customId for a font we'll register tomorrow). The
  // wrapper field that owns the data is responsible for normalisation.
  const visual = selected ?? FONT_FAMILIES[0];

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <Label className="text-xs font-medium">{label}</Label>
      ) : null}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          {/* Render the trigger label in the selected font's own face so
              users see the typeface they're picking. SelectValue would
              normally render the matching item's text inside the trigger,
              but radix re-renders the item children — without the explicit
              <span> + style here, the trigger would inherit the surrounding
              UI font. */}
          <SelectValue placeholder="Choose font...">
            {visual ? (
              <span style={{ fontFamily: visual.cssValue }}>{visual.name}</span>
            ) : null}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {FONT_CATEGORIES.map((cat) => {
            const fonts = getFontsByCategory(cat.id);
            // Skip empty categories so we don't render a label-only group.
            // Today this hides "Display" and "Script" — they'll appear
            // automatically once a font is added in those categories.
            if (fonts.length === 0) return null;
            return (
              <SelectGroup key={cat.id}>
                <SelectLabel>{cat.label}</SelectLabel>
                {fonts.map((font) => (
                  <SelectItem key={font.id} value={font.id}>
                    <span style={{ fontFamily: font.cssValue }}>
                      {font.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}
