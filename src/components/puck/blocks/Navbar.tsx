'use client';

import {
  type ComponentConfig,
  type PuckComponent,
  type Slot,
} from '@puckeditor/core';
import { useState, type CSSProperties } from 'react';

import { brandHeadingConfig } from '@/components/puck/blocks/Heading';
import { navLinkConfig } from '@/components/puck/blocks/Link';
import { BorderRadiusField } from '@/components/puck/fields/BorderRadiusField';
import { SpacingField } from '@/components/puck/fields/SpacingField';
import { ThemeColorField } from '@/components/puck/fields/ThemeColorField';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import {
  generateResponsiveCSS,
  type ResponsiveStyles,
} from '@/lib/css-generator';
import {
  DEFAULT_THEME_COLOR_BG,
  normalizeThemeColor,
  resolveThemeColor,
  useTheme,
  type ThemeColorValue,
} from '@/lib/theme';
import { usePuckViewport } from '@/lib/usePuckViewport';

import './Navbar.css';

export type NavbarPosition = 'relative' | 'fixed';
export type NavbarFixedSide = 'top' | 'bottom';

export type NavbarProps = {
  // Theme-aware: see Section's `background` for the rationale and storage
  // shape. Defaults to the page's `background` token so the navbar reads
  // as part of the page surface unless the user opts into a custom color.
  background: ThemeColorValue;
  padding: ResponsiveValue<Spacing>;
  margin: ResponsiveValue<Spacing>;
  borderRadius: BorderRadius;

  // Positioning. Non-responsive — the same intent applies across viewports.
  // `fixed` pins the navbar to the chosen side of the viewport; `relative`
  // is the default in-flow behavior.
  position: NavbarPosition;
  // Only meaningful when position === 'fixed'. Persisted regardless so the
  // user can flip back and forth without losing their choice.
  fixedSide: NavbarFixedSide;
  // Always applied. Default 50 sits above typical page content but below
  // common modal/toast layers (which conventionally use 1000+).
  zIndex: number;

  // Brand slot — seeded with one BrandHeading. Mirrors the `links` slot:
  // user can duplicate brand headings inside the navbar (BrandHeading is
  // an inline Heading variant), but `brandHeadingConfig.resolvePermissions`
  // locks `delete` on the sole remaining one so the navbar always has at
  // least one brand heading. Edited by clicking the heading on the canvas;
  // the field is hidden from Navbar's right sidebar via `resolveFields`.
  brand: Slot;

  // Raw user-authored CSS injected after the generated responsive CSS,
  // scoped to this navbar instance via [data-puck-id="<id>"]. Empty
  // string disables. See buildCustomCSS for the sanitization contract:
  // fails closed on </style>, <script>, javascript:, expression(),
  // @import, @charset. Native CSS nesting wraps user rules so a stray
  // `body { ... }` becomes `[data-puck-id="..."] body { ... }` (a
  // descendant selector, not a global override) — content can't escape
  // the navbar wrapper. Inline-style props (background, position, etc.)
  // still win the cascade unless the user adds `!important`.
  customCSS: string;

  // Center links slot — constrained to `NavLink` and seeded with one
  // Home link. NavLink is an inline Link variant (see navLinkConfig)
  // whose `resolvePermissions` locks `delete` on the sole remaining
  // entry so the slot is never empty. Edited by clicking links on the
  // canvas; the field is hidden from Navbar's right sidebar via
  // `resolveFields`.
  links: Slot;

  // Right-side actions slot — same shape and behavior as `links`, with
  // its own independent data. Intended for CTAs (Contact, Book a table,
  // etc.). Constrained to `NavLink`, seeded with one Contact link, and
  // hidden from the right sidebar via `resolveFields`.
  actions: Slot;
};

// Same defensive coercion as Section: legacy/missing data flows through to
// 0 instead of emitting `undefinedpx undefinedpx ...` (browser ignores) or
// triggering uncontrolled-input warnings in the field components.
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

// Mirrors the css-generator's puck id allowlist so the wrapping
// selector is safe to inject without escaping. See Link.tsx's
// buildHoverCSS for the same pattern.
const PUCK_ID_RE = /^[a-zA-Z0-9_-]+$/;

// Patterns that MUST NOT appear in user CSS — each can break out of the
// <style> block, fetch arbitrary network resources, or smuggle JS:
//   - </style>, <script>     — break out of the style element
//   - javascript:            — JS pseudo-protocol in url(...) values
//   - expression(            — legacy IE CSS expressions (still parsed
//                              by some engines as a defensive matter)
//   - @import, @charset      — network fetches / encoding overrides
// Case-insensitive. Fail-closed: any match drops the entire block
// rather than trying to surgically strip — partial sanitization is a
// well-known footgun.
const UNSAFE_CSS_RE =
  /<\/style|<script|javascript:|expression\(|@import\b|@charset\b/i;

function buildCustomCSS(puckId: string, raw: string): string {
  if (!PUCK_ID_RE.test(puckId)) return '';
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (UNSAFE_CSS_RE.test(trimmed)) return '';
  // Native CSS nesting scopes the entire block. `[data-puck-id="X"]`
  // becomes the implicit parent for every nested selector — a top-level
  // declaration like `color: red` applies to the wrapper itself, and
  // `&:hover { ... }` / `.child { ... }` resolve relative to it.
  return `[data-puck-id="${puckId}"] { ${trimmed} }`;
}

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

const Navbar: PuckComponent<NavbarProps> = ({
  id,
  background,
  padding,
  margin,
  borderRadius,
  position,
  fixedSide,
  zIndex,
  brand: Brand,
  links: Links,
  actions: Actions,
  customCSS,
  puck,
}) => {
  // Local-only UI state. Intentionally not in Zustand or Puck data —
  // it's transient interaction state, not site content. Resets if the
  // component remounts (e.g. on navigation), which is the right behavior:
  // a freshly-loaded page should always start with the menu closed.
  const [menuOpen, setMenuOpen] = useState(false);

  const outerStyles: ResponsiveStyles = {
    padding: spacingResponsiveToString(padding),
    margin: spacingResponsiveToString(margin),
  };
  const generatedCSS = generateResponsiveCSS(id, outerStyles);
  // Concatenate AFTER generated CSS so user rules win equal-specificity
  // ties via source order. Inline-style props on <nav> still beat both
  // unless the user uses `!important` in their custom CSS.
  const customScopedCSS = buildCustomCSS(id, customCSS ?? '');
  const css = customScopedCSS
    ? `${generatedCSS}\n${customScopedCSS}`
    : generatedCSS;

  // borderRadius is non-responsive (one value across all viewports), so it
  // ships as a static inline style. Same for background.
  const radius = normalizeBorderRadius(borderRadius);
  const theme = useTheme();
  const resolvedBackground = resolveThemeColor(
    normalizeThemeColor(background),
    theme,
  );

  // Position-related style assembly. Defensive defaults so legacy data
  // missing these keys still renders with the documented behavior.
  //
  // In the editor canvas we deliberately suppress `position: fixed`. Two
  // problems otherwise:
  //   1. Puck's selection overlay and component action bar paint at
  //      z-index 0–2 (inspected in @puckeditor/core CSS); a fixed navbar
  //      with our default zIndex of 50 sits above them, hiding the
  //      action bar and intercepting clicks so the navbar can't be
  //      reselected.
  //   2. Inside Puck's iframe canvas, `fixed` pins to the iframe viewport
  //      rather than the page flow, which makes the bounding box Puck
  //      uses for selection diverge from where the user sees the navbar.
  // Forcing `relative` in edit mode keeps the navbar in flow, selectable,
  // and overlay-friendly. Public preview (`/sites/[slug]`) honors the
  // user's choice.
  const isEditing = puck?.isEditing ?? false;
  const desiredPosition: NavbarPosition =
    position === 'fixed' ? 'fixed' : 'relative';
  const safePosition: NavbarPosition = isEditing ? 'relative' : desiredPosition;
  const safeSide: NavbarFixedSide = fixedSide === 'bottom' ? 'bottom' : 'top';
  // In edit mode also drop our z-index back to `auto` so we don't paint
  // over Puck's overlay layer. The user's chosen value is preserved on
  // data and re-applied in the public preview.
  const userZIndex = Number.isFinite(zIndex) ? zIndex : 50;

  // Build the inline style imperatively — conditional spread inside a
  // CSSProperties literal is awkward to type and the explicit assembly
  // keeps each branch self-documenting.
  const navStyle: CSSProperties = {
    background: resolvedBackground,
    borderRadius: borderRadiusToShorthand(radius),
    position: safePosition,
  };
  if (!isEditing) {
    navStyle.zIndex = userZIndex;
  }
  if (safePosition === 'fixed') {
    // Pin to the chosen edge and stretch full-width. Using `left: 0` +
    // `right: 0` rather than `width: 100%` so margins/padding behave the
    // way users expect inside a fixed positioning context.
    navStyle[safeSide] = 0;
    navStyle.left = 0;
    navStyle.right = 0;
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <nav data-puck-id={id} style={navStyle}>
        <div className="container navbar-inner">
          <div className="navbar-left">
            {/* Slot constrained to BrandHeading via `allow: ['BrandHeading']`
                on the field config. Seeded with one "Brand Name" heading
                users can click to edit (full Heading sidebar), and
                brandHeadingConfig.resolvePermissions locks `delete` on the
                last remaining one so there's always at least one. Rendered
                as a flex row (.navbar-brand) so multiple brand headings
                line up horizontally if the user duplicates. */}
            <Brand
              as="div"
              className="navbar-brand"
              disallow={['Section', 'Navbar', 'Link', 'Heading']}
            />
          </div>

          <div className="navbar-center">
            {/* Slot constrained to NavLink via `allow: ['NavLink']` on the
                field config. Seeded with one Home/# NavLink in defaultProps,
                and navLinkConfig.resolvePermissions locks delete on the
                last remaining entry so the navbar always has at least
                one. `disallow` is defense-in-depth in case the component
                registry grows. */}
            <Links
              as="div"
              className="navbar-links"
              disallow={[
                'Section',
                'Navbar',
                'Heading',
                'BrandHeading',
                'Link',
              ]}
            />
          </div>

          <div className="navbar-right">
            {/* Right-side actions slot. Same NavLink-based behavior as the
                center `links` slot, with independent data — intended for
                CTAs (Contact, Book a table, etc.). */}
            <Actions
              as="div"
              className="navbar-actions"
              disallow={[
                'Section',
                'Navbar',
                'Heading',
                'BrandHeading',
                'Link',
              ]}
            />
          </div>

          <button
            type="button"
            className="navbar-hamburger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`hamburger-icon${menuOpen ? ' is-open' : ''}`}>
              <span />
              <span />
              <span />
            </span>
          </button>

          <div
            className={`navbar-mobile-panel${menuOpen ? ' is-open' : ''}`}
            aria-hidden={!menuOpen}
          >
            {/* Placeholder — populated in subsequent prompts (mobile menu
                links, CTA, etc.). Kept empty so the layout shell is testable
                without committing to the menu's data shape yet. */}
          </div>
        </div>
      </nav>
    </>
  );
};

// ---------------------------------------------------------------------------
// Field-render helpers. Same pattern as Section: responsive fields read the
// active viewport via usePuckViewport and write only to that breakpoint key.
// ---------------------------------------------------------------------------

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

function BorderRadiusFieldRender({
  value,
  onChange,
}: {
  value: BorderRadius | undefined;
  onChange: (v: BorderRadius) => void;
}) {
  // Non-responsive: no viewport coupling. The field sees one value and
  // writes one value, regardless of the active editor breakpoint.
  const safe = normalizeBorderRadius(value);

  return (
    <BorderRadiusField label="Border radius" value={safe} onChange={onChange} />
  );
}

// ---------------------------------------------------------------------------
// Position fields. `fixedSide` is conditionally pruned from the field set
// via `resolveFields` (see config below) when `position === "relative"` —
// returning null from a custom field render still leaves Puck's wrapping
// label row visible, so we have to omit the field from the field map
// entirely to make the row disappear.
// ---------------------------------------------------------------------------

function PositionFieldRender({
  value,
  onChange,
}: {
  value: NavbarPosition | undefined;
  onChange: (v: NavbarPosition) => void;
}) {
  const current: NavbarPosition = value === 'fixed' ? 'fixed' : 'relative';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Position</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as NavbarPosition)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="relative">Relative</SelectItem>
          <SelectItem value="fixed">Fixed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function FixedSideFieldRender({
  value,
  onChange,
}: {
  value: NavbarFixedSide | undefined;
  onChange: (v: NavbarFixedSide) => void;
}) {
  const current: NavbarFixedSide = value === 'bottom' ? 'bottom' : 'top';
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Fixed side</Label>
      <Select
        value={current}
        onValueChange={(v) => onChange(v as NavbarFixedSide)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="top">Top</SelectItem>
          <SelectItem value="bottom">Bottom</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function CustomCSSFieldRender({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  const current = typeof value === 'string' ? value : '';
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="navbar-custom-css" className="text-xs font-medium">
        Custom CSS
      </Label>
      <Textarea
        id="navbar-custom-css"
        value={current}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          'box-shadow: 0 2px 8px rgba(0,0,0,0.08);\n&:hover { background: red; }'
        }
        rows={8}
        spellCheck={false}
        className="font-mono text-xs"
      />
      <p className="text-xs text-muted-foreground">
        Scoped to this navbar. Use <code>&amp;</code> to target the navbar
        element itself, e.g. <code>&amp;:hover</code>.
      </p>
    </div>
  );
}

function ZIndexFieldRender({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  // No min/max — negative z-index is occasionally useful (push the navbar
  // behind a hero overlay, for example). Step 1 keeps it integer-feeling.
  const current = Number.isFinite(value) && value !== undefined ? value : 50;
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium">Z-index</Label>
      <Input
        type="number"
        step={1}
        value={current}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isFinite(parsed)) return;
          onChange(parsed);
        }}
        className="font-mono text-xs"
      />
    </div>
  );
}

export const navbarConfig: ComponentConfig<NavbarProps> = {
  label: 'Navbar',
  fields: {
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
    position: {
      type: 'custom',
      label: 'Position',
      render: ({ value, onChange }) => (
        <PositionFieldRender
          value={value as NavbarPosition | undefined}
          onChange={onChange}
        />
      ),
    },
    fixedSide: {
      type: 'custom',
      label: 'Fixed side',
      render: ({ value, onChange }) => (
        <FixedSideFieldRender
          value={value as NavbarFixedSide | undefined}
          onChange={onChange}
        />
      ),
    },
    zIndex: {
      type: 'custom',
      label: 'Z-index',
      render: ({ value, onChange }) => (
        <ZIndexFieldRender
          value={value as number | undefined}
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
    // Brand slot — only `BrandHeading` is droppable. Sidebar UI is
    // suppressed via `resolveFields` (edited on canvas, not in the
    // navbar's right panel). The "always at least one brand heading"
    // rule is enforced by brandHeadingConfig.resolvePermissions, not here.
    brand: {
      type: 'slot',
      allow: ['BrandHeading'],
    },
    // Last in the field map — visually reads as an "advanced override"
    // escape hatch. Sanitized + scoped at render time via buildCustomCSS.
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
    // Links slot — only `NavLink` is droppable. Sidebar UI is suppressed
    // via `resolveFields` (edited on canvas, not in the navbar's right
    // panel). The "always at least one link" rule is enforced by
    // navLinkConfig.resolvePermissions, not here.
    links: {
      type: 'slot',
      allow: ['NavLink'],
    },
    // Actions slot — same shape as `links`, independent data, intended
    // for right-side CTAs.
    actions: {
      type: 'slot',
      allow: ['NavLink'],
    },
  },
  defaultProps: {
    background: DEFAULT_THEME_COLOR_BG,
    padding: {
      mobile: { top: 12, right: 16, bottom: 12, left: 16 },
      tablet: { top: 16, right: 24, bottom: 16, left: 24 },
      desktop: { top: 20, right: 40, bottom: 20, left: 40 },
    },
    margin: {
      mobile: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    borderRadius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
    position: 'relative',
    fixedSide: 'top',
    zIndex: 50,
    customCSS: '',
    // Seed one BrandHeading ("Brand Name"). Props inherit from
    // brandHeadingConfig.defaultProps so any later tweak to brand
    // defaults flows through automatically. Puck assigns a unique id
    // when the navbar is dropped — we deliberately don't supply one.
    brand: [
      {
        type: 'BrandHeading',
        props: brandHeadingConfig.defaultProps!,
      },
    ],
    // Seed exactly one NavLink as "Home" pointing at `#`. Inherits from
    // navLinkConfig.defaultProps so any later tweak to NavLink defaults
    // flows through automatically.
    links: [
      {
        type: 'NavLink',
        props: navLinkConfig.defaultProps!,
      },
    ],
    // Seed one CTA NavLink as "Contact" pointing at `#contact`. Same
    // base defaults as the center links, with text/href overridden so
    // the right side reads as a CTA out of the box.
    actions: [
      {
        type: 'NavLink',
        props: {
          ...navLinkConfig.defaultProps!,
          text: 'Contact',
          href: '#contact',
        },
      },
    ],
  },
  // Four prunes:
  //   1. `fixedSide` — removed from the sidebar when position is
  //      "relative" (the field is meaningless without a fixed position
  //      and a returned-null custom render still leaves Puck's wrapper
  //      row visible, so omission is the only way to truly hide it).
  //   2. `brand` — always removed from the sidebar. The brand is edited
  //      by clicking it on the canvas, not via Navbar's own sidebar.
  //      Slot fields would otherwise render an empty wrapper row.
  //   3. `links` — same reasoning as `brand`. Edited by clicking the
  //      individual links on the canvas; slot field would otherwise
  //      render an empty wrapper row.
  //   4. `actions` — same reasoning as `links`. Edited by clicking the
  //      individual right-side links on the canvas.
  // The cast satisfies Puck's typing of `Fields<Props>` as a fully-
  // required record; at runtime Puck is happy to render any subset.
  resolveFields: (data, { fields }) => {
    const {
      brand: _omitBrand,
      links: _omitLinks,
      actions: _omitActions,
      ...rest
    } = fields;
    void _omitBrand;
    void _omitLinks;
    void _omitActions;
    if (data.props.position === 'fixed') return rest as typeof fields;
    const { fixedSide: _omitSide, ...withoutSide } = rest;
    void _omitSide;
    return withoutSide as typeof fields;
  },
  render: Navbar,
};

export default Navbar;
