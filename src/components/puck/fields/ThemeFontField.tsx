'use client';

import { FontField } from '@/components/puck/fields/FontField';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FONT_TOKENS,
  normalizeThemeFont,
  resolveFontToken,
  useTheme,
  type FontToken,
  type ThemeFontValue,
} from '@/lib/theme';

export type ThemeFontFieldProps = {
  value: ThemeFontValue;
  onChange: (value: ThemeFontValue) => void;
  label?: string;
};

// Mirror of ThemeColorField — same toggle pattern, swap colors for fonts.
// See that file for the full rationale on the "Use theme" UX and the
// non-destructive toggle semantics.
export function ThemeFontField({
  value,
  onChange,
  label,
}: ThemeFontFieldProps) {
  const v = normalizeThemeFont(value);
  const theme = useTheme();
  const checkboxId = `theme-font-${(label ?? 'value').toLowerCase().replace(/\s+/g, '-')}`;

  const onToggle = (checked: boolean) => {
    if (checked) {
      onChange({ ...v, mode: 'theme' });
    } else {
      onChange({ mode: 'custom', customId: v.customId });
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">
          {label ?? 'Font'}
        </span>
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={checkboxId}
            checked={v.mode === 'theme'}
            onCheckedChange={(c) => onToggle(c === true)}
          />
          Use theme
        </label>
      </div>

      {v.mode === 'theme' ? (
        <Select
          value={v.themeToken ?? ''}
          onValueChange={(token) =>
            onChange({ ...v, themeToken: token as FontToken })
          }
        >
          <SelectTrigger className="w-full">
            {/* When a token is set we render the resolved font-family in
                the selected font's own face — same affordance as FontField,
                applied to the token resolution. */}
            <SelectValue placeholder="Choose token...">
              {v.themeToken ? (
                <span
                  style={{
                    fontFamily: resolveFontToken(theme, v.themeToken),
                  }}
                >
                  {FONT_TOKENS.find((t) => t.id === v.themeToken)?.label}
                </span>
              ) : null}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {FONT_TOKENS.map((token) => {
              const resolved = resolveFontToken(theme, token.id);
              return (
                <SelectItem key={token.id} value={token.id}>
                  <span style={{ fontFamily: resolved }}>{token.label}</span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      ) : (
        <FontField
          value={v.customId}
          onChange={(next) => onChange({ ...v, customId: next })}
        />
      )}
    </div>
  );
}
