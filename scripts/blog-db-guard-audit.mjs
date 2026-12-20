import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const migrations = path.join(root, "supabase", "migrations")
const fix = path.join(
  migrations,
  "20260817080000_fix_blog_publish_validation_trigger.sql"
)

if (!fs.existsSync(fix)) {
  console.error("Missing trigger fix migration")
  process.exit(1)
}

const text = fs.readFileSync(fix, "utf8")
for (const marker of [
  "should_validate_content",
  "NEW.content IS DISTINCT FROM OLD.content",
  "Published blog content must contain at least 700 words",
  "Published blog SEO title must be between 25 and 70 characters"
]) {
  if (!text.includes(marker)) {
    console.error(`Missing guard marker: ${marker}`)
    process.exit(1)
  }
}

console.log("BLOG DB GUARD AUDIT PASS")
