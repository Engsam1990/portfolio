import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const required = [
  "src/lib/server-blog.ts",
  "src/pages/BlogListing.tsx",
  "src/pages/BlogPost.tsx",
]

const missing = required.filter((f) => !fs.existsSync(path.join(root, f)))
if (missing.length) {
  console.error(`Missing: ${missing.join(", ")}`)
  process.exit(1)
}

const listing = fs.readFileSync(path.join(root, "src/pages/BlogListing.tsx"), "utf8")
const post = fs.readFileSync(path.join(root, "src/pages/BlogPost.tsx"), "utf8")

if (!listing.includes("aria-busy")) {
  console.error("BlogListing missing aria-busy loading semantics")
  process.exit(1)
}
if (!post.includes("fetchPriority")) {
  console.error("BlogPost hero image priority missing")
  process.exit(1)
}

console.log("BLOG PERFORMANCE AUDIT PASS")
