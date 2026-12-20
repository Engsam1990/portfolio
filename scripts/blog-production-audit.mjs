import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const checks = []
const read = (p) => fs.readFileSync(path.join(root,p), "utf8")

const seo = read("src/components/SEO.tsx")
checks.push(["SEO supports canonicalUrl", seo.includes("canonicalUrl")])
checks.push(["SEO uses effective canonical", seo.includes("effectiveUrl")])

const post = read("src/pages/BlogPost.tsx")
checks.push(["BlogPost passes canonicalUrl", post.includes("canonicalUrl={post.canonical_url")])
checks.push(["BlogPosting has Organization publisher", post.includes('"@type": "Organization"')])
checks.push(["BlogPosting has articleSection", post.includes("articleSection:")])

const generator = read("supabase/functions/generate-blog-post/index.ts")
checks.push(["Generator SEO title normalization", generator.includes("normalizeSeoTitle")])
checks.push(["Generator meta description normalization", generator.includes("normalizeMetaDescription")])
checks.push(["Generator publishing env gate", generator.includes("AUTO_PUBLISH_GENERATED_POSTS")])
checks.push(["Generator cron secret", generator.includes("BLOG_CRON_SECRET")])

const sitemap = read("scripts/generate-sitemap.mjs")
checks.push(["Sitemap fails on configured Supabase errors", sitemap.includes("process.exit(1)")])
checks.push(["Sitemap uses updated_at", sitemap.includes("updated_at")])

const failed = checks.filter(([,ok]) => !ok)
console.log(checks.map(([name,ok]) => `${ok ? "PASS" : "FAIL"} ${name}`).join("\n"))
if (failed.length) process.exit(1)
