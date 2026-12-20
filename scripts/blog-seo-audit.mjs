import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx|sql|mjs)$/.test(entry.name)) files.push(full);
  }
}

walk(root);

const findings = [];

const seoFile = path.join(root, "src/components/SEO.tsx");
if (!fs.existsSync(seoFile)) findings.push("SEO component missing");
else {
  const seo = fs.readFileSync(seoFile, "utf8");
  for (const field of ["canonical", "og:title", "twitter:title", "description"]) {
    if (!seo.includes(field)) findings.push(`SEO component missing ${field}`);
  }
}

const postFile = path.join(root, "src/pages/BlogPost.tsx");
if (fs.existsSync(postFile)) {
  const post = fs.readFileSync(postFile, "utf8");
  if (!post.includes("seo_title")) findings.push("BlogPost does not consume seo_title");
  if (!post.includes("meta_description")) findings.push("BlogPost does not consume meta_description");
  if (!post.includes('"@type": "Organization"')) findings.push("BlogPost publisher schema is not Organization");
}

const generator = path.join(root, "supabase/functions/generate-blog-post/index.ts");
if (fs.existsSync(generator)) {
  const g = fs.readFileSync(generator, "utf8");
  for (const field of ["primary_keyword", "seo_title", "meta_description", "canonical_url"]) {
    if (!g.includes(field)) findings.push(`Generator missing ${field}`);
  }
  if (!g.includes("BLOG_CRON_SECRET")) findings.push("Generator cron secret guard missing");
  if (!g.includes("AUTO_PUBLISH_GENERATED_POSTS")) findings.push("Generator publish gate missing");
}

const migrationFiles = files.filter(f => f.includes("supabase/migrations"));
const qualityMigration = migrationFiles.find(f => f.includes("blog_quality_guard"));
if (!qualityMigration) findings.push("Blog quality guard migration missing");

console.log(findings.length ? findings.join("\n") : "BLOG SEO AUDIT PASS");
process.exitCode = findings.length ? 1 : 0;
