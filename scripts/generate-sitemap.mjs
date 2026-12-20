import fs from 'fs/promises';
import path from 'path';

const projectRoot = process.cwd();
const envPath = path.join(projectRoot, '.env');

function parseEnv(text) {
  const env = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeBaseUrl(value) {
  return String(value || 'https://samuelmuthui.top').replace(/\/$/, '');
}

async function loadEnv() {
  try {
    const envText = await fs.readFile(envPath, 'utf8');
    return parseEnv(envText);
  } catch (error) {
    console.warn('Could not read .env, falling back to process.env only.');
    return {};
  }
}

async function fetchPublishedPosts(supabaseUrl, anonKey) {
  const endpoint = new URL('/rest/v1/blog_posts', supabaseUrl);
  endpoint.searchParams.set('select', 'slug,updated_at,published_at');
  endpoint.searchParams.set('published', 'eq.true');
  endpoint.searchParams.set('order', 'published_at.desc');

  const response = await fetch(endpoint, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Supabase sitemap fetch failed: ${response.status} ${response.statusText} - ${body}`);
  }

  return response.json();
}

function buildUrlXml(loc, lastmod) {
  return [
    '  <url>',
    `    <loc>${xmlEscape(loc)}</loc>`,
    lastmod ? `    <lastmod>${xmlEscape(lastmod)}</lastmod>` : null,
    '  </url>',
  ].filter(Boolean).join('\n');
}

async function main() {
  const fileEnv = await loadEnv();
  const env = { ...fileEnv, ...process.env };

  const supabaseUrl = env.VITE_SUPABASE_URL;
  const anonKey = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const siteUrl = normalizeBaseUrl(env.SITE_URL || env.VITE_SITE_URL || 'https://samuelmuthui.top');

  const staticRoutes = [
    '',
    '/services',
    '/blog',
    '/privacy-policy',
    '/terms-of-service',
  ];

  const urlEntries = staticRoutes.map((route) => buildUrlXml(`${siteUrl}${route}`));

  if (supabaseUrl && anonKey) {
    try {
      const posts = await fetchPublishedPosts(supabaseUrl, anonKey);
      for (const post of posts) {
        if (!post?.slug) continue;
        const lastmod = post.updated_at || post.published_at || undefined;
        urlEntries.push(buildUrlXml(`${siteUrl}/blog/${post.slug}`, lastmod));
      }
      console.log(`Included ${posts.length} published blog post(s) in sitemap.`);
    } catch (error) {
      console.error(String(error));
      process.exit(1);
    }
  } else {
    console.warn('Supabase env vars missing; generating sitemap with core pages only. This is intended for local builds only.');
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  const outputPath = path.join(projectRoot, 'public', 'sitemap.xml');
  await fs.writeFile(outputPath, xml, 'utf8');
  console.log(`Sitemap written to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
