/**
 * Normalized NEXT_PUBLIC_API_BASE_URL: trimmed, no trailing slash.
 * Prevents accidental `origin//path` URLs (redirect → CORS errors in browsers).
 */
function normalize(raw: string | undefined): string {
  if (typeof raw !== "string") return ""
  const t = raw.trim()
  if (!t) return ""
  return t.replace(/\/+$/, "")
}

export const apiBaseUrl = normalize(process.env.NEXT_PUBLIC_API_BASE_URL)
