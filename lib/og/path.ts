/** Stable OG URL for JSON-LD and other non-metadata consumers. */
export function ogApiPath(title: string, kicker: string) {
  const params = new URLSearchParams({ title, kicker })
  return `/api/og?${params.toString()}`
}
