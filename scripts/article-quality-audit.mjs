import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const required = [
  "src/components/SEO.tsx",
  "src/pages/BlogPost.tsx",
  "src/pages/TopicHub.tsx",
  "src/lib/topic-hubs.ts",
  "src/lib/article-schema.ts",
  "supabase/functions/generate-blog-post/index.ts",
]

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)))
if (missing.length) {
  console.error(`Missing files: ${missing.join(", ")}`)
  process.exit(1)
}

const hub = fs.readFileSync(path.join(root, "src/lib/topic-hubs.ts"), "utf8")
const post = fs.readFileSync(path.join(root, "src/pages/BlogPost.tsx"), "utf8")
const gen = fs.readFileSync(path.join(root, "supabase/functions/generate-blog-post/index.ts"), "utf8")

for (const check of [
  ["hub title", hub.includes('title:')],
  ["hub description", hub.includes('description:')],
  ["BlogPosting", post.includes('"@type": "BlogPosting"')],
  ["publisher Organization", post.includes('"@type": "Organization"')],
  ["author profile", post.includes('"/about"')],
  ["topic hub schema", post.includes("isPartOf:") && post.includes("CollectionPage")],
  ["related hub ranking", post.includes("hubMatch")],
  ["generator intent rule", gen.includes("opening paragraph should answer the primary search intent")],
]) {
  if (!check[1]) {
    console.error(`FAIL: ${check[0]}`)
    process.exit(1)
  }
}

console.log("ARTICLE QUALITY AUDIT PASS")
