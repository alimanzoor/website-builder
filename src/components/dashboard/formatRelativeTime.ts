const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEK = 7 * DAY

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp
  if (diff < MINUTE) return "just now"
  if (diff < HOUR) {
    const m = Math.floor(diff / MINUTE)
    return `${m} minute${m === 1 ? "" : "s"} ago`
  }
  if (diff < DAY) {
    const h = Math.floor(diff / HOUR)
    return `${h} hour${h === 1 ? "" : "s"} ago`
  }
  if (diff < WEEK) {
    const d = Math.floor(diff / DAY)
    return `${d} day${d === 1 ? "" : "s"} ago`
  }
  return new Date(timestamp).toLocaleDateString()
}
