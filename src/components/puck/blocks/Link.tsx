'use client';

import {
  createUsePuck,
  type ComponentConfig,
  type PuckComponent,
} from '@puckeditor/core';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
} from 'lucide-react';
import { type CSSProperties, useState } from 'react';

import { BorderField } from '@/components/puck/fields/BorderField';
import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { ThemeFontField } from '@/components/puck/fields/ThemeFontField';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import {
  DEFAULT_THEME_COLOR_TEXT,
  DEFAULT_THEME_FONT_BODY,
  normalizeThemeColor,
  normalizeThemeFont,
  resolveThemeColor,
  resolveThemeFont,
  useTheme,
  type ThemeColorValue,
  type ThemeFontValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type LinkVariant = 'text' | 'outline' | 'solid';
export type LinkFontWeight = '300' | '400' | '500' | '600' | '700';
export type LinkDisplay = 'inline-block' | 'inline' | 'block';
export type LinkArrow = 'none' | 'left' | 'right' | 'up' | 'down';
export type LinkTextAlign = 'left' | 'center' | 'right';
// `default` defers to the variant-derived value (text → underline, other →
// none). Explicit values override that. Stored as a string union rather
// than a separate boolean + value pair so the user-vs-derived intent
// stays expressible in a single field.
export type LinkTextDecoration =
  | 'default'
  | 'none'
  | 'underline'
  | 'line-through';
// Standard CSS text-transform values that make sense for a link label.
// `none` is the no-op default. Maps 1:1 to CSS values.
export type LinkTextTransform =
  | 'none'
  | 'uppercase'
  | 'lowercase'
  | 'capitalize';

export type LinkProps = {
  text: string;
  href: string;
  openInNewTab: boolean;

  variant: LinkVariant;

  fontFamily: ThemeFontValue;
  fontSize: ResponsiveValue<number>;
  fontWeight: LinkFontWeight;

  color: ThemeColorValue;
  // Only renders for variant === 'solid'. Always editable so the user can
  // tune it ahead of switching variants without losing the value.
  backgroundColor: ThemeColorValue;
  hoverColor: ThemeColorValue;

  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  border: Border;
  borderRadius: BorderRadius;
  display: LinkDisplay;
  arrow: LinkArrow;
  arrowSize: number;
  // Only effective when display === 'block'. Stored regardless so
  // toggling display preserves intent.
  textAlign: LinkTextAlign;
  // `default` means "follow the variant" (text → underline, other →
  // none). Any explicit value wins over that derivation.
  textDecoration: LinkTextDecoration;
  textTransform: LinkTextTransform;
};

// ---------------------------------------------------------------------------
// href detection — pure helpers, exported for tests
// ---------------------------------------------------------------------------

const URL_PROTOCOL_RE = /^(https?|mailto|tel):/i;
const SECTION_ID_RE = /^[a-zA-Z][a-zA-Z0-9_-]*$/;

const ARROW_ICONS = {
  left: ArrowLeft,
  right: ArrowRight,
  up: ArrowUp,
  down: ArrowDown,
} as const;

// Three branches:
//   1. URL protocol (http(s), mailto, tel) → pass through verbatim
//   2. Bare or `#`-prefixed identifier matching SECTION_ID_RE → `#id`
//   3. Anything else (including empty) → `#`. Fail-closed so a
//      malformed value can't smuggle a `javascript:` href onto the page.
export function resolveHref(href: string): string {
  const trimmed = href.trim();
  if (!trimmed) return '#';
  if (URL_PROTOCOL_RE.test(trimmed)) return trimmed;
  const id = trimmed.replace(/^#/, '');
  if (SECTION_ID_RE.test(id)) return `#${id}`;
  return '#';
}

export function isExternalHref(href: string): boolean {
  return URL_PROTOCOL_RE.test(href.trim());
}

// ---------------------------------------------------------------------------
// Hover CSS — defense-in-depth value check
// ---------------------------------------------------------------------------

// A permissive matcher for "this looks like a CSS color value": hex,
// rgb(a), hsl(a), or a keyword (transparent, currentColor, named colors).
// Anything containing `;`, `{`, `}`, `<`, `>` or quote-like characters is
// rejected so a smuggled value can't break out of the declaration. The
// generator does this for the responsive CSS path; we replicate it here
// because the hover rule is hand-built (no shared sanitizer hook).
const SAFE_COLOR_RE = /^[a-zA-Z0-9#(),.\s%-]+$/;
// Mirrors the css-generator's puck id allowlist so the selector is safe
// to inject without quoting/escaping.
const PUCK_ID_RE = /^[a-zA-Z0-9_-]+$/;

function buildHoverCSS(puckId: string, hoverColor: string): string {
  if (!PUCK_ID_RE.test(puckId)) return '';
  if (!SAFE_COLOR_RE.test(hoverColor)) return '';
  return `[data-puck-id="${puckId}"]:hover { color: ${hoverColor}; }`;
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

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Link: PuckComponent<LinkProps> = ({
  id,
  text,
  href,
  openInNewTab,
  variant,
  fontFamily,
  fontSize,
  fontWeight,
  color,
  backgroundColor,
  hoverColor,
  padding,
  margin,
  border,
  borderRadius,
  display,
  arrow,
  arrowSize,
  textAlign,
  textDecoration,
  textTransform,
  puck,
}) => {
  const theme = useTheme();

  // Normalize all theme-aware values at the read boundary so render
  // logic below operates on guaranteed-shaped data even when localStorage
  // has stale/partial entries from earlier schemas.
  const colorValue = normalizeThemeColor(color);
  const bgValue = normalizeThemeColor(backgroundColor);
  const hoverValue = normalizeThemeColor(hoverColor);
  const fontValue = normalizeThemeFont(fontFamily, DEFAULT_THEME_FONT_BODY);
  const borderValue: Border = border ?? DEFAULT_BORDER;

  const resolvedColor = resolveThemeColor(colorValue, theme);
  const resolvedBg =
    variant === 'solid' ? resolveThemeColor(bgValue, theme) : 'transparent';
  const resolvedHoverColor = resolveThemeColor(hoverValue, theme);
  const resolvedBorderColor = resolveThemeColor(borderValue.color, theme);
  const resolvedFontFamily = resolveThemeFont(fontValue, theme);

  const safeHref = resolveHref(href ?? '');
  const isExternal = isExternalHref(safeHref);
  const safeArrow: LinkArrow =
    arrow === 'left' ||
    arrow === 'right' ||
    arrow === 'up' ||
    arrow === 'down'
      ? arrow
      : 'none';
  const safeArrowSize =
    Number.isFinite(arrowSize) && arrowSize > 0 ? arrowSize : 16;
  const ArrowIcon = safeArrow !== 'none' ? ARROW_ICONS[safeArrow] : null;

  // Variant-specific styles. `text` adds underline; `solid` paints a
  // background; `outline` paints a border. Inline `border: "none"` on
  // non-outline variants overrides any stale border value lingering on
  // the element from a previous variant.
  const variantStyles: CSSProperties =
    variant === 'solid'
      ? { background: resolvedBg, border: 'none' }
      : variant === 'outline'
        ? {
            background: 'transparent',
            ...borderInlineStyles(borderValue, resolvedBorderColor),
          }
        : { background: 'transparent', border: 'none' };

  // Build responsive CSS — fontSize, padding, margin go through the
  // generator (per-breakpoint). fontWeight is non-responsive and lives
  // on inline style. `color` deliberately ALSO goes through the
  // generator (as a non-responsive single-mobile value) rather than
  // inline style: inline styles beat ALL stylesheet rules including
  // `:hover`, so an inline `color` would silently swallow the hover
  // override below. Routing it through the same selector lets the
  // hover rule win via source order at equal specificity.
  const responsiveStyles: ResponsiveStyles = {
    fontSize,
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
    color: { mobile: resolvedColor },
  };
  const generatedCSS = generateResponsiveCSS(id, responsiveStyles);
  const hoverCSS = buildHoverCSS(id, resolvedHoverColor);
  // Concatenate with a newline so the two rules don't run together.
  // Generator output already ends without a trailing newline.
  const css = hoverCSS ? `${generatedCSS}\n${hoverCSS}` : generatedCSS;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <a
        href={safeHref}
        // `openInNewTab` is silently ignored for non-external hrefs —
        // opening an anchor in a new tab is meaningless (it scrolls in
        // the new blank tab, not the current page).
        target={isExternal && openInNewTab ? '_blank' : undefined}
        rel={isExternal && openInNewTab ? 'noopener noreferrer' : undefined}
        data-puck-id={id}
        // Puck passes `puck.dragRef` when this component is rendered via
        // an `inline: true` config (e.g. NavLink in Navbar slots). Wiring
        // it onto the `<a>` directly keeps the editor markup identical to
        // the public render — without it, Puck wraps the anchor in its
        // own div, putting `data-puck-id` on the wrapper instead of the
        // anchor, so the scoped generated CSS targets the wrong element
        // and editor styling visibly drifts from preview. Harmless when
        // not inline (puck.dragRef is undefined → no-op ref).
        ref={puck?.dragRef}
        className="puck-link"
        style={{
          // `color` intentionally omitted here — emitted through the
          // generated stylesheet so the :hover rule can override it.
          fontFamily: resolvedFontFamily,
          fontWeight,
          display,
          ...(safeArrow !== 'none' && {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }),
          textAlign,
          borderRadius: borderRadiusToShorthand(borderRadius),
          textDecoration:
            textDecoration && textDecoration !== 'default'
              ? textDecoration
              : variant === 'text'
                ? 'underline'
                : 'none',
          // `none` is emitted as undefined to keep the inline style
          // surface clean; any other value is passed straight through.
          textTransform:
            textTransform && textTransform !== 'none'
              ? textTransform
              : undefined,
          cursor: 'pointer',
          ...variantStyles,
        }}
      >
        {ArrowIcon && safeArrow === 'left' && (
          <ArrowIcon size={safeArrowSize} style={{ flexShrink: 0 }} />
        )}
        <span>{text}</span>
        {ArrowIcon && safeArrow !== 'left' && (
          <ArrowIcon size={safeArrowSize} style={{ flexShrink: 0 }} />
        )}
      </a>
    </>
  );
};

// Same helper Section uses. Kept local rather than exported because the
// shape is trivial enough that the indirection isn't worth a shared lib.
function spacingResponsiveToString(
  rv: ResponsiveValue<Spacing>,
): ResponsiveValue<string> {
  const out: ResponsiveValue<string> = {
    mobile: spacingToShorthand(safeSpacing(rv?.mobile)),
  };
  if (rv?.tablet) out.tablet = spacingToShorthand(safeSpacing(rv.tablet));
  if (rv?.desktop) out.desktop = spacingToShorthand(safeSpacing(rv.desktop));
  return out;
}

function safeSpacing(s: unknown): Spacing {
  if (
    s &&
    typeof s === 'object' &&
    'top' in s &&
    'right' in s &&
    'bottom' in s &&
    'left' in s
  ) {
    const v = s as Partial<Spacing>;
    return {
      top: Number.isFinite(v.top) ? (v.top as number) : 0,
      right: Number.isFinite(v.right) ? (v.right as number) : 0,
      bottom: Number.isFinite(v.bottom) ? (v.bottom as number) : 0,
      left: Number.isFinite(v.left) ? (v.left as number) : 0,
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

// ---------------------------------------------------------------------------
// Field renderers
// ---------------------------------------------------------------------------

// Selector hook is unparameterized here — we walk `appState.data.content`
// generically (don't rely on AppPuckProps types) so this file doesn't
// import from config.ts and create a circular dependency (config.ts
// imports linkConfig).
const usePuckSelector = createUsePuck();

// Walk Puck's content tree and collect every Section's `sectionId`.
// Puck data shape (0.21): `appState.data.content` is the root component
// list. Each component has `props` and may have nested slot fields whose
// values are also component lists. Sections at the moment only appear at
// the top level (architectural rule), but we still recurse into props
// generically so future nested structures Just Work.
function collectSectionIds(content: unknown, acc: Set<string>): void {
  if (!Array.isArray(content)) return;
  for (const node of content) {
    if (!node || typeof node !== 'object') continue;
    const n = node as { type?: string; props?: Record<string, unknown> };
    if (n.type === 'Section' && n.props) {
      const sid = n.props.sectionId;
      if (typeof sid === 'string' && SECTION_ID_RE.test(sid)) {
        acc.add(sid);
      }
    }
    // Recurse into any prop value that looks like a Puck slot (array of
    // component-shaped objects). Cheaper than reading the field schema
    // and works regardless of slot-field naming.
    if (n.props) {
      for (const v of Object.values(n.props)) {
        if (Array.isArray(v)) collectSectionIds(v, acc);
      }
    }
  }
}

function HrefFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = typeof value === 'string' ? value : '';

  // Read just the content slice — selector subscription scoped to the
  // tree avoids re-renders on viewport / selection / history changes.
  const content = usePuckSelector((s) => s.appState.data.content);

  const ids = new Set<string>();
  collectSectionIds(content, ids);
  const sectionIds = Array.from(ids).sort();

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="link-href" className="text-xs font-medium">
        Link
      </Label>
      <div className="flex gap-1">
        <Input
          id="link-href"
          type="text"
          value={current}
          placeholder="https://… or #section"
          onChange={(e) => onChange(e.target.value)}
          className="font-mono text-xs"
        />
        {/* Trigger only enabled when there's at least one suggestion —
            otherwise the popover would open empty. Disabled state still
            renders so the layout stays stable. */}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Pick a section"
              title={
                sectionIds.length === 0
                  ? 'No sections with IDs yet'
                  : 'Pick a section'
              }
              disabled={sectionIds.length === 0}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-muted-foreground transition-colors',
                'hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none',
                'disabled:cursor-not-allowed disabled:opacity-50',
              )}
            >
              <ChevronDown size={14} />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56 p-1">
            {/* Plain list rather than shadcn Command. Command requires
                `cmdk` + the Command primitive which isn't installed yet;
                a button list is plenty for "pick one of N section ids"
                and avoids pulling in another dep for one block. */}
            <div className="flex flex-col">
              {sectionIds.map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => {
                    onChange(`#${sid}`);
                    setOpen(false);
                  }}
                  className="flex items-center rounded-sm px-2 py-1.5 text-left text-xs font-mono hover:bg-muted focus-visible:bg-muted outline-none"
                >
                  #{sid}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <p className="text-xs text-muted-foreground">
        URL (https://, mailto:, tel:) or section ID. Type to see available
        sections.
      </p>
    </div>
  );
}

function TextFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="link-text" className="text-xs font-medium">
        Text
      </Label>
      <Input
        id="link-text"
        type="text"
        value={typeof value === 'string' ? value : ''}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs"
      />
    </div>
  );
}

function OpenInNewTabFieldRender({
  value,
  onChange,
}: {
  value: boolean | undefined;
  onChange: (v: boolean) => void;
}) {
  // Using Checkbox (not Switch) for consistency with the rest of the
  // editor sidebar — every other boolean toggle (Same all, Use theme,
  // Enable) is a Checkbox.
  return (
    <label
      htmlFor="link-open-new-tab"
      className="flex cursor-pointer items-center gap-2 text-xs text-foreground"
    >
      <Checkbox
        id="link-open-new-tab"
        checked={value === true}
        onCheckedChange={(c) => onChange(c === true)}
      />
      Open in new tab
    </label>
  );
}

function VariantFieldRender({
  value,
  onChange,
}: {
  value: LinkVariant | undefined;
  onChange: (v: LinkVariant) => void;
}) {
  const current: LinkVariant = value ?? 'text';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Variant</Label>
      <Select value={current} onValueChange={(v) => onChange(v as LinkVariant)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="text">Text</SelectItem>
          <SelectItem value="outline">Outline</SelectItem>
          <SelectItem value="solid">Solid</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function DisplayFieldRender({
  value,
  onChange,
}: {
  value: LinkDisplay | undefined;
  onChange: (v: LinkDisplay) => void;
}) {
  const current: LinkDisplay = value ?? 'inline-block';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Display</Label>
      <Select value={current} onValueChange={(v) => onChange(v as LinkDisplay)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="inline">Inline</SelectItem>
          <SelectItem value="inline-block">Inline-block</SelectItem>
          <SelectItem value="block">Block</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ArrowFieldRender({
  value,
  onChange,
}: {
  value: LinkArrow | undefined;
  onChange: (v: LinkArrow) => void;
}) {
  const current: LinkArrow =
    value === 'left' ||
    value === 'right' ||
    value === 'up' ||
    value === 'down'
      ? value
      : 'none';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Arrow</Label>
      <Select value={current} onValueChange={(v) => onChange(v as LinkArrow)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">None</SelectItem>
          <SelectItem value="left">Left</SelectItem>
          <SelectItem value="right">Right</SelectItem>
          <SelectItem value="up">Up</SelectItem>
          <SelectItem value="down">Down</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ArrowSizeFieldRender({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  const current = Number.isFinite(value) ? (value as number) : 16;
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="link-arrow-size" className="text-xs font-medium">
        Arrow size
      </Label>
      <div className="relative">
        <Input
          id="link-arrow-size"
          type="number"
          min={8}
          max={48}
          step={1}
          value={current}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            if (!Number.isFinite(parsed)) return;
            onChange(Math.min(48, Math.max(8, Math.floor(parsed))));
          }}
          className="pr-9 font-mono text-xs"
        />
        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">
          px
        </span>
      </div>
    </div>
  );
}

function TextDecorationFieldRender({
  value,
  onChange,
}: {
  value: LinkTextDecoration | undefined;
  onChange: (v: LinkTextDecoration) => void;
}) {
  const current: LinkTextDecoration = value ?? 'default';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text decoration</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as LinkTextDecoration)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {/* `default` is the variant-driven fallback (text → underline,
              other → none). Listing it explicitly lets the user opt back
              into "follow the variant" without resetting the field. */}
          <SelectItem value="default">Default (from variant)</SelectItem>
          <SelectItem value="none">None</SelectItem>
          <SelectItem value="underline">Underline</SelectItem>
          <SelectItem value="line-through">Line-through</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function TextTransformFieldRender({
  value,
  onChange,
}: {
  value: LinkTextTransform | undefined;
  onChange: (v: LinkTextTransform) => void;
}) {
  const current: LinkTextTransform = value ?? 'none';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text transform</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as LinkTextTransform)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">None</SelectItem>
          <SelectItem value="uppercase">Uppercase</SelectItem>
          <SelectItem value="lowercase">Lowercase</SelectItem>
          <SelectItem value="capitalize">Capitalize</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// 3-button toggle, same shape as Heading's TextAlignFieldRender. Link's
// textAlign is non-responsive (single value across viewports) so this is
// simpler — no usePuckViewport plumbing.
function TextAlignFieldRender({
  value,
  onChange,
}: {
  value: LinkTextAlign | undefined;
  onChange: (v: LinkTextAlign) => void;
}) {
  const current: LinkTextAlign = value ?? 'left';
  const options: Array<{
    value: LinkTextAlign;
    label: string;
    Icon: typeof AlignLeft;
  }> = [
    { value: 'left', label: 'Align left', Icon: AlignLeft },
    { value: 'center', label: 'Align center', Icon: AlignCenter },
    { value: 'right', label: 'Align right', Icon: AlignRight },
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Text align</Label>
      <div className="flex">
        {options.map(({ value: optValue, label: optLabel, Icon }, i) => {
          const selected = current === optValue;
          return (
            <button
              key={optValue}
              type="button"
              aria-label={optLabel}
              aria-pressed={selected}
              title={optLabel}
              onClick={() => onChange(optValue)}
              className={cn(
                'flex h-9 flex-1 items-center justify-center border border-input bg-background text-foreground transition-colors',
                'hover:bg-muted focus-visible:z-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none',
                i > 0 && '-ml-px',
                i === 0 && 'rounded-l-md',
                i === options.length - 1 && 'rounded-r-md',
                selected &&
                  'bg-primary text-primary-foreground hover:bg-primary/90',
              )}
            >
              <Icon size={16} />
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        Only effective when display is Block.
      </p>
    </div>
  );
}

function FontWeightFieldRender({
  value,
  onChange,
}: {
  value: LinkFontWeight | undefined;
  onChange: (v: LinkFontWeight) => void;
}) {
  const current: LinkFontWeight = value ?? '500';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Font weight</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as LinkFontWeight)}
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

function FontSizeFieldRender({
  value,
  onChange,
}: {
  value: ResponsiveValue<number> | undefined;
  onChange: (v: ResponsiveValue<number>) => void;
}) {
  const bp = usePuckViewport();
  const safe: ResponsiveValue<number> = value ?? { mobile: 16 };
  const active = resolveResponsiveValue(safe, bp);
  const safeActive = Number.isFinite(active) ? active : 16;

  const setAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    onChange({ ...safe, [bp]: Math.max(1, parsed) });
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="link-font-size" className="text-xs font-medium">
        Font size
      </Label>
      <div className="flex">
        <Input
          id="link-font-size"
          type="number"
          step={1}
          min={1}
          value={safeActive}
          onChange={(e) => setAtBreakpoint(e.target.value)}
          className="font-mono text-xs rounded-r-none focus:z-10"
        />
        <span className="flex items-center rounded-r-md border border-l-0 border-input bg-muted px-2 text-xs text-muted-foreground">
          px
        </span>
      </div>
    </div>
  );
}

function FontFamilyFieldRender({
  value,
  onChange,
}: {
  value: ThemeFontValue | undefined;
  onChange: (v: ThemeFontValue) => void;
}) {
  return (
    <ThemeFontField
      label="Font family"
      value={normalizeThemeFont(value, DEFAULT_THEME_FONT_BODY)}
      onChange={onChange}
    />
  );
}

function ColorFieldRender({
  label,
  value,
  onChange,
  fallback,
  helper,
}: {
  label: string;
  value: ThemeColorValue | undefined;
  onChange: (v: ThemeColorValue) => void;
  fallback: ThemeColorValue;
  helper?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <ThemeColorField
        label={label}
        value={normalizeThemeColor(value, fallback)}
        onChange={onChange}
      />
      {helper ? (
        <p className="text-xs text-muted-foreground">{helper}</p>
      ) : null}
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
  const safe: ResponsiveValue<Spacing> = value ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const active = safeSpacing(resolveResponsiveValue(safe, bp));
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
  const safe: ResponsiveValue<Spacing> = value ?? {
    mobile: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  const active = safeSpacing(resolveResponsiveValue(safe, bp));
  return (
    <SpacingField
      label="Margin"
      value={active}
      onChange={(next) => onChange({ ...safe, [bp]: next })}
      allowNegative
    />
  );
}

// ---------------------------------------------------------------------------
// Defaults
// ---------------------------------------------------------------------------

const DEFAULT_LINK_DEFAULTS: LinkProps = {
  text: 'Click here',
  href: '',
  openInNewTab: false,

  variant: 'text',

  fontFamily: { mode: 'theme', customId: 'jost', themeToken: 'body' },
  fontSize: { mobile: 16 },
  fontWeight: '500',

  color: { mode: 'theme', customHex: '#0f766e', themeToken: 'primary' },
  backgroundColor: {
    mode: 'theme',
    customHex: '#0f766e',
    themeToken: 'primary',
  },
  hoverColor: { mode: 'theme', customHex: '#1f2937', themeToken: 'text' },

  padding: { mobile: { top: 8, right: 16, bottom: 8, left: 16 } },
  margin: { mobile: { top: 0, right: 0, bottom: 0, left: 0 } },
  border: {
    width: { top: 0, right: 0, bottom: 0, left: 0 },
    color: { mode: 'theme', customHex: '#0f766e', themeToken: 'primary' },
  },
  borderRadius: { topLeft: 6, topRight: 6, bottomRight: 6, bottomLeft: 6 },

  display: 'inline-block',
  arrow: 'none',
  arrowSize: 16,
  textAlign: 'center',
  textDecoration: 'default',
  textTransform: 'none',
};

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const linkConfig: ComponentConfig<LinkProps> = {
  label: 'Link',
  fields: {
    // Content
    text: {
      type: 'custom',
      label: 'Text',
      // Opt into Puck's built-in inline editing. In the editor Puck swaps
      // the string value for an inline contentEditable span and handles
      // suppressing the anchor's default click navigation while editing,
      // so click-to-edit works on the canvas. The sidebar input below
      // stays as a fallback / canonical text source. In the public
      // preview the string passes through unchanged.
      contentEditable: true,
      render: ({ value, onChange }) => (
        <TextFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    href: {
      type: 'custom',
      label: 'Link',
      render: ({ value, onChange }) => (
        <HrefFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    openInNewTab: {
      type: 'custom',
      label: 'Open in new tab',
      render: ({ value, onChange }) => (
        <OpenInNewTabFieldRender
          value={value as boolean | undefined}
          onChange={onChange}
        />
      ),
    },

    // Appearance
    variant: {
      type: 'custom',
      label: 'Variant',
      render: ({ value, onChange }) => (
        <VariantFieldRender
          value={value as LinkVariant | undefined}
          onChange={onChange}
        />
      ),
    },
    display: {
      type: 'custom',
      label: 'Display',
      render: ({ value, onChange }) => (
        <DisplayFieldRender
          value={value as LinkDisplay | undefined}
          onChange={onChange}
        />
      ),
    },
    arrow: {
      type: 'custom',
      label: 'Arrow',
      render: ({ value, onChange }) => (
        <ArrowFieldRender
          value={value as LinkArrow | undefined}
          onChange={onChange}
        />
      ),
    },
    arrowSize: {
      type: 'custom',
      label: 'Arrow size',
      render: ({ value, onChange }) => (
        <ArrowSizeFieldRender
          value={value as number | undefined}
          onChange={onChange}
        />
      ),
    },
    textAlign: {
      type: 'custom',
      label: 'Text align',
      render: ({ value, onChange }) => (
        <TextAlignFieldRender
          value={value as LinkTextAlign | undefined}
          onChange={onChange}
        />
      ),
    },
    textDecoration: {
      type: 'custom',
      label: 'Text decoration',
      render: ({ value, onChange }) => (
        <TextDecorationFieldRender
          value={value as LinkTextDecoration | undefined}
          onChange={onChange}
        />
      ),
    },
    textTransform: {
      type: 'custom',
      label: 'Text transform',
      render: ({ value, onChange }) => (
        <TextTransformFieldRender
          value={value as LinkTextTransform | undefined}
          onChange={onChange}
        />
      ),
    },

    // Typography
    fontFamily: {
      type: 'custom',
      label: 'Font family',
      render: ({ value, onChange }) => (
        <FontFamilyFieldRender
          value={value as ThemeFontValue | undefined}
          onChange={onChange}
        />
      ),
    },
    fontSize: {
      type: 'custom',
      label: 'Font size',
      render: ({ value, onChange }) => (
        <FontSizeFieldRender
          value={value as ResponsiveValue<number> | undefined}
          onChange={onChange}
        />
      ),
    },
    fontWeight: {
      type: 'custom',
      label: 'Font weight',
      render: ({ value, onChange }) => (
        <FontWeightFieldRender
          value={value as LinkFontWeight | undefined}
          onChange={onChange}
        />
      ),
    },

    // Color
    color: {
      type: 'custom',
      label: 'Text color',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Text color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_LINK_DEFAULTS.color}
        />
      ),
    },
    hoverColor: {
      type: 'custom',
      label: 'Hover color',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Hover color"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_LINK_DEFAULTS.hoverColor}
        />
      ),
    },
    backgroundColor: {
      type: 'custom',
      label: 'Background',
      render: ({ value, onChange }) => (
        <ColorFieldRender
          label="Background"
          value={value as ThemeColorValue | undefined}
          onChange={onChange}
          fallback={DEFAULT_LINK_DEFAULTS.backgroundColor}
          helper="Only applies to the Solid variant."
        />
      ),
    },

    // Layout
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
        <BorderRadiusField
          label="Border radius"
          value={
            (value as BorderRadius | undefined) ??
            DEFAULT_LINK_DEFAULTS.borderRadius
          }
          onChange={onChange}
        />
      ),
    },
  },
  defaultProps: DEFAULT_LINK_DEFAULTS,
  render: Link,
};

// ---------------------------------------------------------------------------
// NavLink — inline Link variant scoped to Navbar's `links` and `actions` slots
// ---------------------------------------------------------------------------
//
// Same prop shape, same render function, same field set as Link. Two
// differences:
//
//   1. `inline: true` — Puck attaches its dragRef directly to the `<a>`
//      element instead of wrapping it in a draggable div. Without this,
//      the editor canvas wraps each link in a block-level div, which
//      collapses `.navbar-links` to the start of the row (instead of
//      letting `.navbar-center`'s `justify-content: center` work). With
//      `inline: true` each link becomes a flex item directly, matching
//      the public preview layout.
//
//   2. `resolvePermissions` locks `delete` when this NavLink is the sole
//      occupant of the Navbar slot it lives in (`links` or `actions`),
//      so every populated nav group always has at least one link.
//
// Registered in `config.ts` but deliberately omitted from every
// `categories` entry, so it never appears in the left-rail drawer — the
// only way to materialize one is via Navbar's slot seeds.

export type NavLinkProps = LinkProps;

export const navLinkConfig: ComponentConfig<NavLinkProps> = {
  label: 'Nav link',
  inline: true,
  fields: linkConfig.fields,
  defaultProps: {
    ...linkConfig.defaultProps!,
    text: 'Home',
    href: '#',
    // NavLinks sit on the navbar background, so default to the theme's
    // body Text color (not the brand `primary` like a standalone Link).
    color: DEFAULT_THEME_COLOR_TEXT,
  },
  render: Link,
  resolvePermissions: (data, { permissions, parent }) => {
    if (!parent || parent.type !== 'Navbar') return permissions;
    // Identify which Navbar slot this NavLink lives in by membership.
    // Puck doesn't pass the slot name to resolvePermissions, so we
    // probe both candidate slots and check whichever array contains
    // this child. Match is by id so it survives prop-shape changes.
    const props = parent.props as {
      links?: { props?: { id?: string } }[];
      actions?: { props?: { id?: string } }[];
    };
    const id = (data as { props?: { id?: string } } | undefined)?.props?.id;
    const inSlot = (slot: { props?: { id?: string } }[] | undefined) =>
      Array.isArray(slot) &&
      slot.some((child) => child.props?.id && child.props.id === id);
    const siblings = inSlot(props.links)
      ? props.links
      : inSlot(props.actions)
        ? props.actions
        : null;
    if (Array.isArray(siblings) && siblings.length <= 1) {
      return { ...permissions, delete: false };
    }
    return permissions;
  },
};

export default Link;
