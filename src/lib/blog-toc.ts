export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

/** Convert heading text to a stable, URL-safe id. */
export function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/`/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section"
  );
}

/** Strip inline markdown (code spans, bold, links) from heading text. */
function cleanHeadingText(raw: string): string {
  return raw
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/**
 * Extract level-2 and level-3 headings from a markdown string.
 * Fenced code blocks are skipped so `#` comments inside code
 * are never mistaken for headings. Duplicate texts get -2, -3 suffixes.
 */
export function extractHeadings(markdown: string): TocItem[] {
  if (!markdown) return [];

  const items: TocItem[] = [];
  const usedIds = new Map<string, number>();
  let inFence = false;

  for (const line of markdown.split("\n")) {
    const fenceMatch = line.match(/^\s*(```|~~~)/);
    if (fenceMatch) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const headingMatch = line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (!headingMatch) continue;

    const depth = headingMatch[1].length === 2 ? 2 : 3;
    const text = cleanHeadingText(headingMatch[2]);
    if (!text) continue;

    const base = slugifyHeading(text);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;

    items.push({ id, text, depth: depth as 2 | 3 });
  }

  return items;
}

/** Estimated read time from markdown body; falls back for posts without one. */
export function estimateReadTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}
