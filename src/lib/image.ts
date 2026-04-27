// Shared image-source validation. Used by:
//   - The (eventual) Image block when accepting a pasted URL
//   - Section's background image field at field input *and* render time
//
// Defense-in-depth: every consumer should validate at the input boundary
// (so invalid URLs can show inline errors) AND at render time (so stale
// or hand-edited data can't smuggle a non-http scheme into a CSS `url(...)`
// expression). Both call sites use this same helper so the rules don't
// drift.

// Allow http(s) only — explicitly rejects `javascript:`, `data:`,
// `vbscript:`, `file:`, etc. Any URL that survives this gate still gets
// `"` escaped before going into a CSS `url("...")` literal at the call
// site (see Section.tsx).
const HTTP_URL_RE = /^https?:\/\/.+/

export function isValidImageSrc(src: string): boolean {
  if (!src) return false
  return HTTP_URL_RE.test(src.trim())
}
