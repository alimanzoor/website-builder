export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function uniqueSlug(desired: string, existing: string[]): string {
  if (!existing.includes(desired)) return desired
  let i = 2
  while (existing.includes(`${desired}-${i}`)) i++
  return `${desired}-${i}`
}

export function uniqueCopyName(baseName: string, existing: string[]): string {
  const first = `${baseName} (copy)`
  if (!existing.includes(first)) return first
  let i = 2
  while (existing.includes(`${baseName} (copy ${i})`)) i++
  return `${baseName} (copy ${i})`
}
