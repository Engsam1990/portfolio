import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const required = [
  "src/lib/seo-intent.ts",
  "src/lib/service-links.ts",
  "supabase/functions/generate-blog-post/index.ts",
]
const missing = required.filter((f) => !fs.existsSync(path.join(root,f)))
if (missing.length) {
  console.error(`Missing: ${missing.join(", ")}`)
  process.exit(1)
}
const gen = fs.readFileSync(path.join(root,"supabase/functions/generate-blog-post/index.ts"),"utf8")
if (!gen.includes("CTR_ORIENTED_SEO_RULES")) {
  console.error("Generator missing CTR-oriented SEO rules")
  process.exit(1)
}
console.log("CTR/SERVICE SEO AUDIT PASS")
