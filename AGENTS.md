# Restaurant Website Builder — Project Context

## What this project is

A multi-tenant SaaS website builder targeting restaurants. Owners pick from pre-built templates and customize them with a visual editor. MVP scope: single-page restaurant sites only.

## Tech stack

- Next.js 16 (App Router, Turbopack, TypeScript, `src/` directory)
- React 19
- Tailwind CSS v4
- shadcn/ui (Radix base, Nova preset)
- Puck (`@puckeditor/core` 0.21+) — visual editor
- Zustand with `persist` + `devtools` middleware
- date-fns
- lucide-react

## Folder structure

```
src/
  app/                   — Next.js App Router pages
    dashboard/           — site list, template picker
    sites/[slug]/        — public preview
    sites/[slug]/edit/   — Puck editor (imports puck.css here only)
  components/
    ui/                  — shadcn components
    dashboard/           — dashboard-specific components
    sites/               — preview/editor shared components (e.g. SiteNotFound)
    puck/
      config.ts          — single Puck Config; registers all blocks
      EditorHeader.tsx   — custom header replacing Puck's default
      blocks/            — Puck blocks (Section, Navbar, Container, Grid, Block, Spacer, Heading, Text, Rating, Quotation, Link, Image, future: Hero, MenuGrid, etc.)
      fields/            — reusable Puck custom fields (ColorPicker, SpacingField, BorderRadiusField, BorderField, FontField, ThemeColorField, ThemeFontField, …)
      plugins/           — Puck plugin objects (rail panels, e.g. ThemePlugin)
      Root.tsx           — Puck root render component (theme provider + CSS vars)
  lib/                   — utilities, store, types, helpers
                           includes theme.ts (tokens + ThemeContext), fonts.ts (registry),
                           border.ts (Border type + borderToCSS — separate from breakpoints.ts
                           because the color side depends on theme.ts),
                           flex.ts (FlexGap type + extractGapAxis helper — primitive for any
                           future block that wants split horizontal/vertical gap; currently
                           only consumed by GapField)
```

## Architecture decisions

### MVP scope

- No auth, no API, no database — localStorage via Zustand `persist`
- 3 starter templates as static data
- Editor + public preview routes
- Responsive editing across 3 breakpoints
- **Single-page sites only.** No multi-page navigation, no routing within a restaurant site. All "navigation" is anchor scrolling within the page or external links to other domains. Architectural decisions should not assume multi-page support.

### Two-system styling (CRITICAL — do not violate)

Two separate styling systems by purpose:

**Editor chrome (Tailwind + shadcn)** — dashboard, editor UI, sidebar fields, modals. Standard patterns.

**User-built websites (generated CSS via inline `<style>` tags)** — the Puck blocks users edit. Inside blocks:

- Structural wrapper styles → Tailwind OK
- User-controlled non-responsive values → inline `style` prop
- User-controlled responsive values → `generateResponsiveCSS` + `<style>` tag, scoped by `data-puck-id`

Reason: users need arbitrary values (`padding: 5px 3px 6px 7px`) and per-breakpoint overrides that Tailwind utilities can't express. Inline `<style>` after the element wins over Tailwind classes by source order — no specificity wars.

### Responsive system

Three breakpoints, mobile-first: `mobile: 0`, `tablet: 768`, `desktop: 1024`.

Per-breakpoint values use `ResponsiveValue<T>` (`mobile` required, `tablet` and `desktop` optional). Undefined breakpoints inherit from the next-smaller defined one via the natural CSS cascade.

Shared structured types live alongside `ResponsiveValue` in `src/lib/breakpoints.ts`:

- `Spacing` (`{ top, right, bottom, left }`) + `spacingToShorthand` — used for padding/margin. Always wrapped in `ResponsiveValue<Spacing>` at the block level.
- `BorderRadius` (`{ topLeft, topRight, bottomRight, bottomLeft }` — clockwise from top-left, matching CSS shorthand order) + `borderRadiusToShorthand`. Currently used non-responsively (one value across viewports) — most restaurants want consistent rounding. Can wrap in `ResponsiveValue<BorderRadius>` later if a block needs per-breakpoint radius.

`Border` (`{ width: { top, right, bottom, left }, color: ThemeColorValue }`) + `borderToCSS(border, resolvedColor)` live in `src/lib/border.ts` (separate file because the color side depends on the theme system; keeping `breakpoints.ts` theme-free preserves it as the lowest-level structural-shape primitive). `borderToCSS` returns the keyword `"none"` when all four widths are zero — semantically clearer than `"0px 0px 0px 0px solid <color>"`.

Reusable fields in `src/components/puck/fields/`: `ColorPicker`, `SpacingField` (responsive via the block's render helper), `BorderRadiusField` (currently non-responsive — same input-group UX as SpacingField, just clamped to >= 0 since negative radius is meaningless), `BorderField` (combined width + theme-aware color, "Same all" toggle for widths, color picker always shown below), `GapField` (viewport-aware two-input field for `FlexGap` — horizontal/vertical; used by Container).

Sidebar fields show only the **active viewport** (read via `usePuckViewport`, sourced from Puck's built-in viewport switcher). No separate viewport selector in the sidebar.

### Puck integration

- `src/components/puck/config.ts` is the single registry of blocks. Editor and preview consume the same config.
- `puck.css` is imported only in `src/app/sites/[slug]/edit/page.tsx` — never global.
- Block render props shape: `WithId<WithPuckProps<UserProps>>`. Component instance id is `props.id` (top-level). `props.puck` carries Puck's render-time helpers.
- **Block categories** (left rail in the editor): `Layout` (Section, Navbar, Container, Grid — top-level layout primitives), `Content` (Heading, Text, Rating, Quotation, Link, and future text/content blocks), `Media` (Image and future media blocks). Section and Navbar are the only blocks that drop at the page root; Container drops inside a Section's slot and is the universal layout primitive for composing sub-layouts. Navbar is a top-level peer of Section (not nested inside one) because navbars span the full page width and shouldn't inherit a Section's contained-width rules; Navbar uses `.container` internally to keep its inner content aligned with adjacent Sections.
- **Spacer block.** Spacer has two modes: fixed (responsive height/width) and flexible (flex: 1, pushes siblings apart in flex containers). It exposes responsive margin for local spacing adjustments, but no background/padding/border chrome beyond its optional tint — use parent Block spacing/styling for heavier layout chrome.
- **Container block.** Intentionally minimal. Two props: `width` (`"contained" | "full"`) and a `content` slot. Renders a single `<div>` that either applies the global `.container` class (Bootstrap-style stepped max-widths + 16px side gutters from `globals.css`) or omits it for full-bleed layouts. No background, padding, margin, border, flex, or display props — all chrome lives on `Block` instead. Container's only job is "should this child stack hit the `.container` max-widths or not". Sections are always full-bleed, so reach for Container whenever you need contained widths inside a Section (e.g. a hero with a max-width text block on top); reach for Block whenever you need styling or layout control.
- **Slot fields, not `<DropZone>`.** Container blocks declare drop targets as `type: 'slot'` fields on their config (e.g. `content: { type: 'slot' }`). Render functions are typed `PuckComponent<Props>` so the `Slot` prop is transformed into a render component at runtime — destructure with capitalization (`content: Content`) and use as JSX (`<Content as="div" className="..." />`). `<DropZone>` is deprecated in Puck 0.21+; do not use it.
- **No data migration layer (yet).** Editor and preview pages pass `site.data` directly to `<Puck>` / `<Render>`. There are no real users and every site is created from a template we control, so all stored data already matches the current Puck shape. If we later change a prop shape (rename, restructure) or upgrade Puck across a data-shape break, add the migration at the persistence boundary using Zustand's `persist` `version` + `migrate` options — not on every render. **Note:** if Container (or any new block with a slot) was added after a site was already saved in localStorage, clear localStorage to avoid stale page data that doesn't include the new block type.
- Block-specific structural CSS (e.g. `Navbar.css` for `.navbar-inner`, hamburger animation) lives in a co-located `.css` file imported by the block's `.tsx`. Keeps block-specific selectors out of `globals.css`. `globals.css` stays for genuinely cross-block primitives like `.container`.
- **Navbar positioning.** `Navbar` exposes `position: "relative" | "fixed"`, `fixedSide: "top" | "bottom"`, and `zIndex: number` (default 50, no min/max — negative is allowed for cases like pushing the navbar behind a hero overlay). When `position === "fixed"` the navbar pins to `fixedSide` with `left: 0; right: 0` in the public render; **inside the editor canvas the position is forced to `relative` and the user's `zIndex` is dropped** because Puck's selection overlay and component action bar paint at z-index 0–2 — a real fixed navbar paints over them, hides the action bar, and intercepts clicks so the navbar can't be reselected. Trade-off: editor preview doesn't visually match production for fixed navbars, but selection works. The block reads `puck.isEditing` to make the call. the `fixedSide` field is omitted entirely from the sidebar when position is relative, via Puck's `resolveFields` hook on the component config (returning a field map without that key — Puck always wraps custom field renders in a labeled row, so returning null from a render leaves an empty row visible; the only way to truly hide a row is to drop the field from the map).
- **Navbar brand.** Navbar exposes a `brand` slot constrained to `BrandHeading` (an inline Heading variant: `inline: true`, full Heading fields, brand-tuned defaults). The slot is seeded with one "Brand Name" heading via `defaultProps`. `brandHeadingConfig.resolvePermissions` locks `delete` on the sole remaining brand heading (so every navbar always has at least one) but otherwise allows duplicate — the user can clone brand headings inside the navbar's `.navbar-brand` flex row. `BrandHeading` is registered in `config.ts` but absent from every `categories` entry, so it never appears in the left-rail drawer; the only way to materialize one is the Navbar seed (or duplicating an existing one). The slot field is stripped from the right sidebar via `resolveFields` — editing happens on the canvas by clicking the heading. `inline: true` matters: without it Puck wraps each heading in a draggable `<div>`, distorting the flex row; with it Puck passes `puck.dragRef` and the Heading attaches it directly to the `<h*>` element.
- **Navbar links / actions.** Navbar exposes two parallel `Slot` props for navigation: `links` (rendered in `.navbar-center`, justified center) and `actions` (rendered in `.navbar-right`, intended for CTAs). Both are constrained to `NavLink` — an inline Link variant (`inline: true`, full Link fields, defaults inherited from `linkConfig`). `inline: true` is critical for the editor: without it Puck wraps each link in a block-level div, which collapses the row to the start instead of letting `.navbar-center`'s `justify-content: center` take effect — so editor and public preview disagree visually. With it, each `<a>` is its own flex item directly inside `.navbar-links` / `.navbar-actions`. `navLinkConfig.resolvePermissions` locks `delete` on the sole occupant of whichever Navbar slot a NavLink lives in (probed by id membership, since Puck doesn't pass the slot name to `resolvePermissions`). `NavLink` is registered in `config.ts` but absent from every `categories` entry — same pattern as `BrandHeading`. The slot fields are stripped from the right sidebar via `resolveFields`. Plain `Link` is still the public block users drop inside Sections / Containers; `NavLink` is internal to Navbar.
- Section also supports a layered background image (URL-only — no upload yet), an optional color overlay, and a configurable height (per-breakpoint px value, with `0 = auto` as the sentinel, plus a `Full screen` toggle that pins `min-height: 100vh`). The image stacks on top of the solid `background` color via `backgroundColor` + `backgroundImage` longhands on the same `<section>`. URL validation lives in `src/lib/image.ts` (`isValidImageSrc`) and is applied at field input AND render time; the URL is also `"`-escaped before going into a CSS `url("...")` literal as defense-in-depth against quote-bearing inputs.
- **Image block.** URL-only source. No upload. Renders a plain `<img>` tag (not `next/image`, because users control arbitrary responsive width/height strings). Uses two-id CSS targeting: wrapper `[data-puck-id="<id>"]` for margin/display and inner `[data-puck-id="<id>-img"]` for width/height/maxWidth. Source validation uses `src/lib/image.ts` (`isValidImageSrc`) at render time and falls back to a placeholder for empty/invalid URLs.
- **Grid block.** Grid uses auto-flow placement only. Children fill cells left-to-right automatically. Responsive column count via `columns: ResponsiveValue<number>`. No explicit cell placement in MVP.
- **Section anchor IDs.** Section exposes an optional `sectionId` prop (`[a-zA-Z][a-zA-Z0-9_-]*`, sanitised at field input AND render time) which is rendered as `id="..."` on the outer `<section>`. Used by Link blocks to target sections via `#sectionId`. `data-puck-id` is unchanged — it scopes generated CSS regardless of whether `sectionId` is set. Empty/invalid values render no `id` attribute.
- **Overlay convention.** When a block needs a tinted layer (Section's overlay, future Hero darkening, etc.), use a sibling absolutely-positioned `<div>` with `position: absolute; inset: 0; pointer-events: none; z-index: 0` and put content above it via `position: relative; z-index: 1`. The overlay element is **removed from the DOM entirely when disabled** (not hidden via `display: none`) — cleaner DOM and no layout cost when off.
- **Side gutters are owned by `.container`, not by Section.** Sections are always full-bleed; their content stretches edge-to-edge by default. The 16px `padding-inline` gutter only kicks in when a child Container with `width: "contained"` is dropped inside. Users dial up extra side padding via the Section's Padding field if they want a card-like inset without a contained child.
- There is no per-block "inner width" prop — `.container` is the single source of truth for contained widths. Container caps (720, 960) are intentionally NOT the same as BREAKPOINTS (768, 1024): breakpoints control _behavior switches_ (responsive padding, font sizes), container width controls _how wide the content well grows_. Caps sit inside the breakpoint values to avoid dead zones (a 900px viewport with a 768px container would have awkward gutters).
- For blocks that need to style multiple inner elements, give each its own id (e.g. `${id}-inner`) and call `generateResponsiveCSS` per id.
- **Hover (and other pseudo-class) CSS** is hand-built and concatenated with `generatedCSS` before injection — `generateResponsiveCSS` doesn't currently emit pseudo-class rules. The `Link` block is the first user of this pattern: it calls `buildHoverCSS(id, resolvedHoverColor)` which validates the puck id (`^[a-zA-Z0-9_-]+$`, matching the generator's allowlist) and the color value (a permissive CSS-color regex that rejects `;`, `{`, `}`, etc.) before emitting `[data-puck-id="<id>"]:hover { color: <color>; }`. Future blocks needing hover/focus/active state should follow the same defense-in-depth approach: validate both selector and value, fail-closed on a mismatch.
- Reusable fields live in `src/components/puck/fields/`. They're block-agnostic, parameterized over data shape, and use `usePuckViewport` to render only the active breakpoint's input.
- No publish concept — every change auto-saves via `Puck.onChange` → Zustand → localStorage.

### Theme system

A site-wide theme lives on Puck's root config and is exposed to every block at render time. Two parallel surfaces, populated from the same normalised `SiteTheme` object so they can't diverge:

- **CSS variables** on the root wrapper div (`--theme-primary`, `--theme-secondary`, `--theme-text`, `--theme-background`, `--theme-heading-font`, `--theme-body-font`). Cheap reads from generated CSS or inline styles inside blocks.
- **React context** via `useTheme()` (defined in `src/lib/theme.ts`). Used when a block needs the resolved string in JS (e.g. computing a swatch, deriving a hover color). `useTheme()` always returns a valid `SiteTheme` — defaults are baked into the context's initial value, so blocks never need a presence guard.

Tokens (in `src/lib/theme.ts`):

- Colors: `primary`, `secondary`, `text`, `background` (4)
- Fonts: `heading`, `body` (2; resolved through the font registry in `src/lib/fonts.ts` to a CSS `font-family` string)

Editing the theme — the **Theme rail plugin** (`src/components/puck/plugins/ThemePlugin.tsx`) contributes a panel via Puck 0.21's `Plugin` shape (`{ name, label, icon, render }`). The panel renders four `ColorPicker`s and two `FontField`s and dispatches `replaceRoot` to update `data.root.props.theme`. There's no theme field in the right sidebar — the plugin owns the form.

Per-block theme awareness — two wrapper field types in `src/components/puck/fields/`:

- `ThemeColorField` wraps `ColorPicker`. Stores `{ mode: 'custom' | 'theme', customHex, themeToken? }`. A "Use theme" checkbox toggles between modes; `customHex` is preserved across toggles so flipping is non-destructive.
- `ThemeFontField` mirrors the pattern around `FontField`. Stores `{ mode, customId, themeToken? }`.

Resolution at render time goes through `resolveThemeColor(value, theme)` / `resolveThemeFont(value, theme)`. Both fall back to the last known custom value when in `theme` mode but no token has been picked yet, so a freshly-toggled field never renders as `undefined`.

Defaults — **all future blocks with color/font props default to `ThemeColorField` / `ThemeFontField`** (Section/Navbar background → `DEFAULT_THEME_COLOR_BG`; Heading text color → `DEFAULT_THEME_COLOR_TEXT`; Heading font → `DEFAULT_THEME_FONT_HEADING`; etc.). Plain `ColorPicker` / `FontField` are reserved for non-brand contexts: overlay tints, decorative one-off accents, internal editor UI. The two-mode `{ mode, customHex|customId, themeToken? }` shape carries both intents — flipping "Use theme" off preserves the user's last custom value.

Adding a new theme font: load it in `src/app/layout.tsx` via `next/font`, add an entry in `FONT_FAMILIES` referencing the same CSS variable. No block-level changes needed.

### State and persistence

Single Zustand store (`src/lib/store.ts`) with `devtools` + `persist` middleware. Stores site metadata + Puck data per site under localStorage key `restaurant-builder-storage`.

- Touched only at the editor's boundary: load on mount, save on `Puck.onChange`.
- Puck owns fine-grained editor state (undo/redo, drag, selection) — never duplicate it in Zustand.
- Outside-Puck UI state (modals, picker selection) → component `useState`.
- All `set()` calls pass action names for DevTools clarity.

### Routes

- `/` → redirects to `/dashboard`
- `/dashboard` — site list, template picker
- `/sites/[slug]` — public preview (renders `<Render>`)
- `/sites/[slug]/edit` — editor (renders `<Puck>`)

Both `sites/[slug]` and `sites/[slug]/edit` are client components (data is in localStorage). They unwrap async `params` via `React.use()` and render `null` until `useStoreHydrated()` is true, then either the page or `<SiteNotFound>`.

Sites identified by URL-safe slug — both storage key and URL segment.

### CSS generator notes

- Sanitizes property names, IDs, and values; fails closed on invalid input.
- Numeric values default to `px`. Will need a unit-hint mechanism for unitless properties (opacity, line-height) — address when needed.
- Accepts one id per call by design. Multi-element targeting = call per id, concatenate output.

## Conventions

- TypeScript strict, no `any` without justification
- Functional components, hooks
- `PascalCase.tsx` for components, `camelCase.ts` for utilities
- `cn()` from `@/lib/utils` for conditional classes
- Imports use `@/*` alias
- Default shadcn component sizes — don't use `sm`/`xs`/`lg` unless explicitly requested

## What NOT to do

- Don't use Tailwind for user-controllable properties on Puck blocks
- Don't add features outside MVP scope until the editor loop is end-to-end working
- Don't use `@measured/puck` (legacy) — only `@puckeditor/core`
- Don't call `localStorage` directly outside `src/lib/store.ts`
- Don't put fine-grained editor state in Zustand
- Don't introduce CSS-in-JS libraries

## Maintenance

Update this file as architecture evolves, not as files are added. The folder structure section describes _categories of things_, not every file. New file in an existing category? No update needed. New category or new architectural decision? Update.
