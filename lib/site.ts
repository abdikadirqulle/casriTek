const FALLBACK = "https://casritek.com"

/** Absolute site origin. Accepts bare hostnames from Hostinger env. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK
  if (/^https?:\/\//i.test(raw)) return raw.replace(/\/$/, "")
  return `https://${raw.replace(/\/$/, "")}`
}
