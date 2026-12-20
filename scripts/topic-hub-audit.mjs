import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const required = [
  "src/lib/topic-hubs.ts",
  "src/pages/TopicHub.tsx",
  "src/pages/BlogPost.tsx",
  "supabase/functions/generate-blog-post/index.ts",
]

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)))
if (missing.length) {
  console.error(`Missing topic-hub files: ${missing.join(", ")}`)
  process.exit(1)
}

const post = fs.readFileSync(path.join(root, "src/pages/BlogPost.tsx"), "utf8")
const topic = fs.readFileSync(path.join(root, "src/pages/TopicHub.tsx"), "utf8")
const generator = fs.readFileSync(
  path.join(root, "supabase/functions/generate-blog-post/index.ts"),
  "utf8"
)

for (const [name, text, checks] of [
  ["BlogPost", post, ["topic-hubs", "getTopicHubForTags"]],
  ["TopicHub", topic, ["CollectionPage", "/topics/"]],
  ["Generator", generator, ["TOPIC_HUBS_ALLOWED", "contextual internal links"]],
]) {
  for (const check of checks) {
    if (!text.includes(check)) {
      console.error(`${name}: missing ${check}`)
      process.exit(1)
    }
  }
}

console.log("TOPIC HUB AUDIT PASS")
