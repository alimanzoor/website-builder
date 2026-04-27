'use client';

import {
  type ComponentConfig,
  type PuckComponent,
  type Slot,
} from '@puckeditor/core';

import { ColorPicker } from '@/components/puck/fields/ColorPicker';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { isValidImageSrc } from '@/lib/image';
import {
  DEFAULT_THEME_COLOR_BG,
  normalizeThemeColor,
  resolveThemeColor,
  useTheme,
  type ThemeColorValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type BackgroundImage = {
  // Toggle drives the field UI (whether the URL/size/position/repeat
  // controls are shown) AND the render path (whether the image layer is
  // applied to the section). Stored alongside the rest so flipping it off
  // doesn't lose the URL or other settings — toggling back on restores
  // them. Same pattern as Overlay's `enabled`.
  enabled: boolean;
  src: string;
  size: 'cover' | 'contain' | 'auto';
  position:
    | 'center'
    | 'top'
    | 'bottom'
    | 'left'
    | 'right'
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right';
  repeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
};

// Overlay is grouped as one object because the field that controls it is a
// single combined custom control (checkbox + conditional ColorPicker) — Puck
// custom fields only see their own value, so co-locating in storage is the
// cleanest way to keep the toggle and the color in lock-step. The `enabled`
// vs `color` flat naming makes the destructure inside Section's render
// match the prompt's described semantics.
export type Overlay = {
  enabled: boolean;
  color: string;
};

// Same rationale as Overlay: the field is a single combined control
// (checkbox + conditional viewport-aware number input), so the toggle and
// the value sit together in storage.
//
// `value` is a ResponsiveValue<number>; `0` is the sentinel for "auto" — the
// number input semantically reads as "0 = auto". `fullHeight` is a single
// boolean across all viewports (not responsive) per the prompt.
export type HeightConfig = {
  fullHeight: boolean;
  value: ResponsiveValue<number>;
};

// Allowed identifier shape for `sectionId`. Must start with a letter and
// contain only letters, digits, hyphens, or underscores. Same rule as
// HTML `id` (in practice) and matches the css-generator's
// `data-puck-id` allowlist — anchor-link targets are URL fragments and
// shouldn't need escaping. Empty string = unset (no id rendered).
const SECTION_ID_RE = /^[a-zA-Z][a-zA-Z0-9_-]*$/;

export type SectionProps = {
  // Optional anchor-target id. When set, applied as `id="..."` on the
  // outer `<section>` element so links can navigate via `#sectionId`.
  // `data-puck-id` is unchanged — it scopes generated CSS and is
  // always present even when `sectionId` is empty.
  sectionId?: string;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  // Theme-aware: stored as `{ mode, customHex, themeToken? }`. Defaults to
  // theme's `background` token so most sections track the page background
  // automatically; users override per-section via the field's "Use theme"
  // toggle. Resolved at render time via `resolveThemeColor(value, theme)`.
  background: ThemeColorValue;
  backgroundImage: BackgroundImage;
  overlay: Overlay;
  heightConfig: HeightConfig;
  // Slot replaces the deprecated <DropZone>. At the type level it's an
  // array of ComponentData; at render time Puck transforms it into a
  // render component (destructured below as `Content`). Inline data model
  // — child blocks live on `props.content` instead of in a top-level
  // `zones` object on the page data.
  content: Slot;
};

// ---------------------------------------------------------------------------
// Normalizers (defense against legacy localStorage shapes)
// ---------------------------------------------------------------------------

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

const DEFAULT_BG_IMAGE: BackgroundImage = {
  enabled: false,
  src: '',
  size: 'cover',
  position: 'center',
  repeat: 'no-repeat',
};

const DEFAULT_OVERLAY: Overlay = {
  enabled: false,
  color: '#00000080',
};

const DEFAULT_HEIGHT: HeightConfig = {
  fullHeight: false,
  value: { mobile: 0 },
};

// Coerce any value to a valid BackgroundImage. Legacy data (or no data at
// all if a Section pre-dates this field) flows through to the safe defaults.
function normalizeBackgroundImage(value: unknown): BackgroundImage {
  if (!value || typeof value !== 'object') return DEFAULT_BG_IMAGE;
  const v = value as Partial<BackgroundImage>;
  return {
    enabled: typeof v.enabled === 'boolean' ? v.enabled : false,
    src: typeof v.src === 'string' ? v.src : '',
    size: v.size ?? 'cover',
    position: v.position ?? 'center',
    repeat: v.repeat ?? 'no-repeat',
  };
}

function normalizeOverlay(value: unknown): Overlay {
  if (!value || typeof value !== 'object') return DEFAULT_OVERLAY;
  const v = value as Partial<Overlay>;
  return {
    enabled: typeof v.enabled === 'boolean' ? v.enabled : false,
    color: typeof v.color === 'string' ? v.color : DEFAULT_OVERLAY.color,
  };
}

function normalizeHeightConfig(value: unknown): HeightConfig {
  if (!value || typeof value !== 'object') return DEFAULT_HEIGHT;
  const v = value as Partial<HeightConfig>;
  const rv = v.value && typeof v.value === 'object' ? v.value : { mobile: 0 };
  return {
    fullHeight: typeof v.fullHeight === 'boolean' ? v.fullHeight : false,
    value: {
      mobile: Number.isFinite(rv.mobile) ? rv.mobile : 0,
      ...(Number.isFinite(rv.tablet) && { tablet: rv.tablet }),
      ...(Number.isFinite(rv.desktop) && { desktop: rv.desktop }),
    },
  };
}

// ---------------------------------------------------------------------------
// Helpers — converting structured values to CSS strings at the call site
// ---------------------------------------------------------------------------

function spacingResponsiveToString(
  rv: ResponsiveValue<Spacing>,
): ResponsiveValue<string> {
  const out: ResponsiveValue<string> = {
    mobile: spacingToShorthand(normalizeSpacing(rv.mobile)),
  };
  if (rv.tablet) out.tablet = spacingToShorthand(normalizeSpacing(rv.tablet));
  if (rv.desktop)
    out.desktop = spacingToShorthand(normalizeSpacing(rv.desktop));
  return out;
}

// Map a per-breakpoint number to the matching CSS string. `0` is the
// sentinel for "auto" — emitted explicitly so it overrides any larger
// inherited value at this breakpoint. Anything else gets a `px` suffix.
function heightNumberToCss(n: number): string {
  return n === 0 ? 'auto' : `${n}px`;
}

function heightResponsiveToString(
  rv: ResponsiveValue<number>,
): ResponsiveValue<string> {
  const out: ResponsiveValue<string> = {
    mobile: heightNumberToCss(rv.mobile ?? 0),
  };
  if (rv.tablet !== undefined) out.tablet = heightNumberToCss(rv.tablet);
  if (rv.desktop !== undefined) out.desktop = heightNumberToCss(rv.desktop);
  return out;
}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const Section: PuckComponent<SectionProps> = ({
  id,
  sectionId,
  padding,
  margin,
  background,
  backgroundImage,
  overlay,
  heightConfig,
  content: Content,
}) => {
  // Defense-in-depth: even though the field UI strips invalid chars, an
  // older site loaded from localStorage might carry a stale value. Only
  // pass through to the DOM if it matches the allowed shape; otherwise
  // omit the attribute entirely.
  const renderedId =
    typeof sectionId === 'string' && SECTION_ID_RE.test(sectionId)
      ? sectionId
      : undefined;
  const bgImage = normalizeBackgroundImage(backgroundImage);
  const ovl = normalizeOverlay(overlay);
  const heightCfg = normalizeHeightConfig(heightConfig);
  // Pull theme out of context to resolve the background ThemeColorValue.
  // `useTheme()` always returns a valid SiteTheme (defaults when no
  // provider is mounted) so blocks never need a presence guard.
  const theme = useTheme();
  // Normalize defends against legacy data — pre-theme Sections stored a
  // raw string ("transparent" / "#fff"); normalizeThemeColor promotes
  // that into `{ mode: 'custom', customHex: <string> }` so we never break
  // when reading older sites out of localStorage.
  const bgValue = normalizeThemeColor(background);
  const resolvedBackground = resolveThemeColor(bgValue, theme);

  // Build the responsive CSS for padding/margin and (when not fullHeight)
  // height. Image / overlay / fullHeight live on inline style because they
  // are non-responsive (`fullHeight: 100vh` always; image url + size/pos
  // global). Per-breakpoint height goes through generated CSS so users can
  // dial in different mobile vs desktop heights.
  const outerStyles: ResponsiveStyles = {
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  if (!heightCfg.fullHeight) {
    outerStyles.height = heightResponsiveToString(heightCfg.value);
  }
  const css = generateResponsiveCSS(id, outerStyles);

  // The image URL lands inside a CSS `url("...")` literal, a different
  // injection surface than HTML attributes. Even after the regex check,
  // escape `"` so a URL containing a quote can't break out of the literal.
  // `isValidImageSrc` already rejects `javascript:` etc.
  //
  // Gated on `enabled` so flipping the toggle off in the editor immediately
  // drops the image layer regardless of whether a valid URL is still
  // stored — the URL persists in data so toggling back on restores it.
  const safeImageUrl =
    bgImage.enabled && isValidImageSrc(bgImage.src)
      ? bgImage.src.trim().replace(/"/g, '%22')
      : null;

  // Position string transformation: `"top-left"` → `"top left"` so it's
  // a valid CSS background-position pair.
  const cssPosition = bgImage.position.replace('-', ' ');

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section
        id={renderedId}
        data-puck-id={id}
        style={{
          // Use `backgroundColor` (longhand) so it doesn't clobber the
          // backgroundImage longhand below — the `background` shorthand
          // resets all background-* sub-properties to initial.
          backgroundColor: resolvedBackground,
          backgroundImage: safeImageUrl ? `url("${safeImageUrl}")` : undefined,
          backgroundSize: safeImageUrl ? bgImage.size : undefined,
          backgroundPosition: safeImageUrl ? cssPosition : undefined,
          backgroundRepeat: safeImageUrl ? bgImage.repeat : undefined,
          // `position: relative` so the absolutely-positioned overlay layer
          // pins to this section, not to the page.
          position: 'relative',
          // fullHeight = 100vh hard floor. Doesn't conflict with
          // generated `height: auto` (auto + min-height: 100vh = 100vh
          // floor). When fullHeight is off, no min-height — height comes
          // from generated CSS per breakpoint.
          minHeight: heightCfg.fullHeight ? '100vh' : undefined,
        }}
      >
        {/*
          Overlay element. Removed from the DOM entirely when disabled — not
          hidden via CSS — because:
          1. No layout cost when off.
          2. Cleaner DOM in dev tools / screen readers.
          3. `pointer-events: none` keeps clicks passing through to inner
             content, but defense-in-depth: not rendering at all is stronger
             than relying on a single CSS property.
        */}
        {ovl.enabled && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: ovl.color,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        )}

        {/* Content wrapper sits at z-index 1 so it stacks above the overlay.
            Sections are always full-bleed now — drop a Container inside if you
            want the contained `.container` max-widths. */}
        <Content as="div" style={{ position: 'relative', zIndex: 1 }} />
      </section>
    </>
  );
};

// ---------------------------------------------------------------------------
// Field-render helpers
// ---------------------------------------------------------------------------

// Strips characters that aren't allowed in a section id as the user
// types. Identifiers must start with a letter; everything after that can
// be letters / digits / hyphen / underscore. Keystrokes that would
// produce an invalid value are discarded silently (no inline error
// message — the empty input is itself the cue that the value was
// rejected).
function sanitizeSectionIdInput(raw: string): string {
  // First pass: drop disallowed characters anywhere in the string.
  let cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '');
  // Second pass: ensure it starts with a letter. Trim leading
  // digits/hyphens/underscores until we find one (or the string is
  // empty).
  while (cleaned.length > 0 && !/^[a-zA-Z]/.test(cleaned)) {
    cleaned = cleaned.slice(1);
  }
  return cleaned;
}

function SectionIdFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string | undefined) => void;
}) {
  const current = typeof value === 'string' ? value : '';

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="section-id-field" className="text-xs font-medium">
        Section ID
      </Label>
      <Input
        id="section-id-field"
        type="text"
        value={current}
        placeholder="e.g. menu"
        onChange={(e) => {
          const cleaned = sanitizeSectionIdInput(e.target.value);
          // Persist `undefined` (not '') for the empty case so the
          // serialized data doesn't carry a no-op key. Render-side guard
          // also treats empty as "no id".
          onChange(cleaned.length === 0 ? undefined : cleaned);
        }}
        className="font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Used for anchor links (e.g. &lsquo;menu&rsquo; lets links target this
        section). Leave blank if not needed.
      </p>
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
  const safe: ResponsiveValue<Spacing> = value ?? {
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

// Background image — combined custom field. Title row mirrors the Overlay
// pattern (label left, checkbox + label right). When enabled, the URL +
// size/position/repeat controls reveal below; when disabled, the section
// renders without an image layer but the stored URL/size/position/repeat
// values are preserved so toggling back restores them.
function BackgroundImageFieldRender({
  value,
  onChange,
}: {
  value: BackgroundImage | undefined;
  onChange: (v: BackgroundImage) => void;
}) {
  const v = normalizeBackgroundImage(value);
  const checkboxId = 'section-background-image-enabled';
  const set = <K extends keyof BackgroundImage>(
    key: K,
    next: BackgroundImage[K],
  ) => onChange({ ...v, [key]: next });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">
          Background image
        </span>
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={checkboxId}
            checked={v.enabled}
            onCheckedChange={(c) => set('enabled', c === true)}
          />
          Enable
        </label>
      </div>

      {v.enabled && (
        <>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Background image URL</Label>
            <Input
              type="text"
              value={v.src}
              placeholder="https://example.com/photo.jpg"
              onChange={(e) => set('src', e.target.value)}
              className="font-mono text-xs"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Size</Label>
            <Select
              value={v.size}
              onValueChange={(next) =>
                set('size', next as BackgroundImage['size'])
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cover">Cover</SelectItem>
                <SelectItem value="contain">Contain</SelectItem>
                <SelectItem value="auto">Auto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Position</Label>
            <Select
              value={v.position}
              onValueChange={(next) =>
                set('position', next as BackgroundImage['position'])
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="top">Top</SelectItem>
                <SelectItem value="bottom">Bottom</SelectItem>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="right">Right</SelectItem>
                <SelectItem value="top-left">Top Left</SelectItem>
                <SelectItem value="top-right">Top Right</SelectItem>
                <SelectItem value="bottom-left">Bottom Left</SelectItem>
                <SelectItem value="bottom-right">Bottom Right</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Repeat</Label>
            <Select
              value={v.repeat}
              onValueChange={(next) =>
                set('repeat', next as BackgroundImage['repeat'])
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no-repeat">No repeat</SelectItem>
                <SelectItem value="repeat">Repeat</SelectItem>
                <SelectItem value="repeat-x">Repeat horizontally</SelectItem>
                <SelectItem value="repeat-y">Repeat vertically</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      )}
    </div>
  );
}

// Overlay — single combined custom field so the toggle and the color
// picker share state without a sibling-reactivity hack. Title row mirrors
// SpacingField's "Same all" pattern (label left, checkbox + label right).
function OverlayFieldRender({
  value,
  onChange,
}: {
  value: Overlay | undefined;
  onChange: (v: Overlay) => void;
}) {
  const v = normalizeOverlay(value);
  const checkboxId = 'section-overlay-enabled';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">Overlay</span>
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={checkboxId}
            checked={v.enabled}
            onCheckedChange={(c) => onChange({ ...v, enabled: c === true })}
          />
          Enable
        </label>
      </div>

      {v.enabled && (
        <ColorPicker
          label="Overlay color"
          value={v.color}
          onChange={(color) => onChange({ ...v, color })}
        />
      )}
    </div>
  );
}

// Height — single combined custom field. Toggle on the right says "Full
// screen"; when off, a viewport-aware number input appears below with
// "0 = auto" helper text. When on, the input is replaced by helper text
// announcing 100vh so the user knows what's being applied.
function HeightFieldRender({
  value,
  onChange,
}: {
  value: HeightConfig | undefined;
  onChange: (v: HeightConfig) => void;
}) {
  const v = normalizeHeightConfig(value);
  const bp = usePuckViewport();
  const checkboxId = 'section-full-height';
  const inputId = 'section-height-value';

  const activeNum = resolveResponsiveValue(v.value, bp);
  const safeActive = Number.isFinite(activeNum) ? activeNum : 0;

  const setHeightAtBreakpoint = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const next = Math.max(0, parsed);
    onChange({ ...v, value: { ...v.value, [bp]: next } });
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">Height</span>
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Checkbox
            id={checkboxId}
            checked={v.fullHeight}
            onCheckedChange={(c) => onChange({ ...v, fullHeight: c === true })}
          />
          Full screen
        </label>
      </div>

      {v.fullHeight ? (
        <p className="text-xs text-muted-foreground">
          Full screen height (100vh)
        </p>
      ) : (
        <>
          <Input
            id={inputId}
            type="number"
            step={1}
            min={0}
            value={safeActive}
            onChange={(e) => setHeightAtBreakpoint(e.target.value)}
            className="font-mono text-xs"
          />
          <p className="text-xs text-muted-foreground">0 = auto</p>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const sectionConfig: ComponentConfig<SectionProps> = {
  label: 'Section',
  fields: {
    // Anchor-target id. Placed at the top of the sidebar — it's a
    // page-structure concern, not a styling concern. Empty input
    // means "no id" (rendered as omitted attribute).
    sectionId: {
      type: 'custom',
      label: 'Section ID',
      render: ({ value, onChange }) => (
        <SectionIdFieldRender
          value={value as string | undefined}
          onChange={onChange}
        />
      ),
    },
    heightConfig: {
      type: 'custom',
      label: 'Height',
      render: ({ value, onChange }) => (
        <HeightFieldRender
          value={value as HeightConfig | undefined}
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
    background: {
      type: 'custom',
      label: 'Background',
      render: ({ value, onChange }) => (
        <ThemeColorField
          label="Background"
          value={normalizeThemeColor(value)}
          onChange={onChange}
        />
      ),
    },
    backgroundImage: {
      type: 'custom',
      label: 'Background image',
      render: ({ value, onChange }) => (
        <BackgroundImageFieldRender
          value={value as BackgroundImage | undefined}
          onChange={onChange}
        />
      ),
    },
    overlay: {
      type: 'custom',
      label: 'Overlay',
      render: ({ value, onChange }) => (
        <OverlayFieldRender
          value={value as Overlay | undefined}
          onChange={onChange}
        />
      ),
    },
    // Slot field — replaces the legacy <DropZone>. Renders no UI in the
    // sidebar (the slot is a drop target inside the canvas, not a form
    // input). Field name `content` matches the old DropZone `zone="content"`
    // so Puck's `migrate()` helper folds existing zone data into this prop
    // automatically — no manual data migration needed.
    content: {
      type: 'slot',
    },
  },
  defaultProps: {
    sectionId: undefined,
    padding: {
      mobile: { top: 100, right: 0, bottom: 100, left: 0 },
      tablet: { top: 100, right: 0, bottom: 100, left: 0 },
      desktop: { top: 100, right: 0, bottom: 100, left: 0 },
    },
    margin: {
      mobile: { top: 0, right: 0, bottom: 0, left: 0 },
      tablet: { top: 0, right: 0, bottom: 0, left: 0 },
      desktop: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    // Default tracks the theme's `background` token. Users can flip the
    // "Use theme" toggle off to set a one-off custom color per section.
    background: DEFAULT_THEME_COLOR_BG,
    backgroundImage: DEFAULT_BG_IMAGE,
    overlay: DEFAULT_OVERLAY,
    heightConfig: DEFAULT_HEIGHT,
    content: [],
  },
  render: Section,
};

export default Section;
