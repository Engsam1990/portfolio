import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const required = [
  "src/pages/BlogPost.tsx",
  "src/pages/TopicHub.tsx",
  "src/lib/breadcrumb-schema.ts",
  "supabase/functions/generate-blog-post/index.ts",
]

const missing = required.filter((f) => !fs.existsSync(path.join(root, f)))
if (missing.length) {
  console.error(`Missing: ${missing.join(", ")}`)
  process.exit(1)
}

const post = fs.readFileSync(path.join(root, "src/pages/BlogPost.tsx"), "utf8")
const hub = fs.readFileSync(path.join(root, "src/pages/TopicHub.tsx"), "utf8")
const gen = fs.readFileSync(path.join(root, "supabase/functions/generate-blog-post/index.ts"), "utf8")

const checks = [
  ["breadcrumb helper", post.includes("buildBreadcrumbSchema")],
  ["service CTA", post.includes('data-track="blog_service_cta"')],
  ["commercial hub link", hub.includes("Explore development services")],
  ["freshness rule", gen.includes("EDITORIAL_FRESHNESS_RULE") || gen.includes("Do not refresh `updated_at`")],
]

for (const [name, ok] of checks) {
  if (!ok) {
    console.error(`FAIL: ${name}`)
    process.exit(1)
  }
}

console.log("BLOG GROWTH AUDIT PASS")
