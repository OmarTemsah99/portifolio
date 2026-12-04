function normalizeSiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, "")
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed
  }
  return `https://${trimmed}`
}

export function getSiteUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL

  if (envUrl && envUrl.trim().length > 0) {
    return normalizeSiteUrl(envUrl)
  }

  return "https://omartemsah.dev"
}

export const SITE_URL = getSiteUrl()
export const SITE_URL_OBJECT = new URL(SITE_URL)
