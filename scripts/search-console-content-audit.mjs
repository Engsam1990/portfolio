import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const migrationDir = path.join(root, "supabase", "migrations")
const generator = path.join(root, "supabase", "functions", "generate-blog-post", "index.ts")

const findings = []

if (!fs.existsSync(migrationDir)) findings.push("Migration directory missing")
if (!fs.existsSync(generator)) findings.push("Blog generator missing")

if (fs.existsSync(generator)) {
  const t = fs.readFileSync(generator, "utf8")
  for (const required of [
    "SEARCH_SIGNAL_TOPICS",
    "improve query performance postgresql",
    "kenya tech startup ecosystem",
    "mysql to postgresql data migration",
  ]) {
    if (!t.includes(required)) findings.push(`Generator missing search signal: ${required}`)
  }
}

console.log(findings.length ? findings.join("\n") : "SEARCH CONSOLE CONTENT AUDIT PASS")
process.exitCode = findings.length ? 1 : 0
