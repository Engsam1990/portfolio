export function trackBlogEvent(name: string, data: Record<string, unknown> = {}) {
  try {
    const g = globalThis as typeof globalThis & {
      dataLayer?: Array<Record<string, unknown>>
    }
    g.dataLayer = g.dataLayer || []
    g.dataLayer.push({
      event: name,
      ...data,
    })
  } catch {
    // Analytics must never block page behavior.
  }
}
