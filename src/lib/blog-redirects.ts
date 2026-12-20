import redirects from "./blog-redirects.json";

const legacySlugs: Record<string, string> = redirects;

export function canonicalBlogSlug(slug: string): string {
  return legacySlugs[slug] ?? slug;
}

export function canonicalBlogLink(href: string): string {
  const site = "https://samuelmuthui.top";
  if (!href.startsWith("/blog/") && !href.startsWith(`${site}/blog/`)) return href;
  const url = new URL(href, site);
  const match = url.pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!match) return href;
  const slug = canonicalBlogSlug(match[1]);
  if (slug === match[1]) return href;
  return `${site}/blog/${slug}${url.search}${url.hash}`;
}