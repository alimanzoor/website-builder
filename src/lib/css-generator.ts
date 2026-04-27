import { BREAKPOINTS, type Breakpoint, type ResponsiveValue } from "./breakpoints"

export type CSSValue = string | number

export type ResponsiveStyles = Record<string, ResponsiveValue<CSSValue>>

// Property names: letters only (camelCase). Rejects anything with `:`, `;`,
// whitespace, or other punctuation that could break out of a declaration.
const PROPERTY_NAME_RE = /^[a-zA-Z]+$/

// Puck ids in practice are uuid-shaped. Restrict to a safe attribute-selector
// alphabet so we never need to escape inside `[data-puck-id="…"]`.
const PUCK_ID_RE = /^[a-zA-Z0-9_-]+$/

// Patterns that can break out of a declaration or smuggle script into a
// stylesheet. Any match → drop the declaration (fail-closed).
const DANGEROUS_VALUE_RE = /[;{}<>]|javascript:|expression\s*\(|@import|url\s*\(\s*['"]?\s*javascript:/i

function toKebabCase(name: string): string {
  return name.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
}

function sanitizeValue(value: CSSValue): string | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? `${value}px` : null
  }
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  if (trimmed.length === 0) return null
  if (DANGEROUS_VALUE_RE.test(trimmed)) return null
  return trimmed
}

function buildDeclarations(
  styles: ResponsiveStyles,
  breakpoint: Breakpoint,
): string {
  const lines: string[] = []
  for (const [prop, responsive] of Object.entries(styles)) {
    if (!PROPERTY_NAME_RE.test(prop)) continue

    // Mobile is the base layer; tablet/desktop only emit when explicitly set,
    // so the natural CSS cascade handles fallback.
    const raw =
      breakpoint === "mobile"
        ? responsive.mobile
        : breakpoint === "tablet"
          ? responsive.tablet
          : responsive.desktop
    if (raw === undefined) continue

    const safe = sanitizeValue(raw)
    if (safe === null) continue

    lines.push(`  ${toKebabCase(prop)}: ${safe};`)
  }
  return lines.join("\n")
}

export function generateResponsiveCSS(
  puckId: string,
  styles: ResponsiveStyles,
): string {
  if (!PUCK_ID_RE.test(puckId)) return ""

  const selector = `[data-puck-id="${puckId}"]`
  const blocks: string[] = []

  const mobile = buildDeclarations(styles, "mobile")
  if (mobile) {
    blocks.push(`${selector} {\n${mobile}\n}`)
  }

  const tablet = buildDeclarations(styles, "tablet")
  if (tablet) {
    blocks.push(
      `@media (min-width: ${BREAKPOINTS.tablet}px) {\n${selector} {\n${tablet}\n}\n}`,
    )
  }

  const desktop = buildDeclarations(styles, "desktop")
  if (desktop) {
    blocks.push(
      `@media (min-width: ${BREAKPOINTS.desktop}px) {\n${selector} {\n${desktop}\n}\n}`,
    )
  }

  return blocks.join("\n")
}
