#!/usr/bin/env node
/**
 * Minimal, real MCP client (Streamable HTTP transport, JSON-RPC 2.0).
 *
 * It connects to the portfolio MCP server, calls the `list_blog_posts` tool and
 * renders the returned posts as a standalone blog page (blog.html) — i.e. the
 * portfolio's articles syndicated onto a completely separate site.
 *
 * Usage:
 *   MCP_URL="https://<project-ref>.supabase.co/functions/v1/mcp" node fetch-posts.mjs
 *   node fetch-posts.mjs --limit 12 --tag "SEO"
 */

import { writeFileSync } from "node:fs";

const MCP_URL =
  process.env.MCP_URL ||
  "https://vuzmvxizbntfvmfcojff.supabase.co/functions/v1/mcp";

const args = process.argv.slice(2);
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const limit = Number(argOf("limit", 9));
const tag = argOf("tag", undefined);
const search = argOf("search", undefined);

let sessionId = null;
let nextId = 1;

async function rpc(method, params) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;

  const res = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });

  const sid = res.headers.get("mcp-session-id");
  if (sid) sessionId = sid;

  const raw = await res.text();
  if (!res.ok) throw new Error(`${method} failed: HTTP ${res.status} ${raw}`);

  // The transport may answer with plain JSON or a single SSE frame.
  const payload = raw.startsWith("event:") || raw.startsWith("data:")
    ? raw
        .split("\n")
        .filter((l) => l.startsWith("data:"))
        .map((l) => l.slice(5).trim())
        .join("")
    : raw;

  const json = JSON.parse(payload);
  if (json.error) throw new Error(`${method} error: ${json.error.message}`);
  return json.result;
}

async function notify(method, params) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", method, params }),
  });
}

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

function renderBlog(posts, server) {
  const cards = posts
    .map(
      (p) => `
      <article class="card">
        ${p.cover_image ? `<img src="${esc(p.cover_image)}" alt="${esc(p.title)}" loading="lazy">` : ""}
        <div class="card-body">
          <p class="meta">${esc(p.topic_hub || (p.tags || [])[0] || "Article")}${
            p.published_at ? ` · ${new Date(p.published_at).toLocaleDateString()}` : ""
          }${p.read_time ? ` · ${esc(p.read_time)}` : ""}</p>
          <h2><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></h2>
          <p class="excerpt">${esc(p.excerpt)}</p>
          <div class="tags">${(p.tags || []).slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Syndicated Blog — powered by MCP</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin:0; font-family: ui-sans-serif, system-ui, sans-serif; background:#0b1020; color:#e6e9f2; }
  header { padding:64px 24px 32px; text-align:center; border-bottom:1px solid #1e2740; }
  header h1 { margin:0 0 8px; font-size:2rem; }
  header p { margin:0; color:#93a0bf; font-size:.95rem; }
  main { max-width:1100px; margin:0 auto; padding:40px 24px 80px; display:grid; gap:24px; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); }
  .card { background:#111830; border:1px solid #1e2740; border-radius:14px; overflow:hidden; display:flex; flex-direction:column; }
  .card img { width:100%; height:170px; object-fit:cover; }
  .card-body { padding:18px; display:flex; flex-direction:column; gap:10px; }
  .meta { margin:0; font-size:.75rem; letter-spacing:.04em; text-transform:uppercase; color:#7f8cab; }
  h2 { margin:0; font-size:1.05rem; line-height:1.4; }
  h2 a { color:#e6e9f2; text-decoration:none; }
  h2 a:hover { color:#7aa2ff; }
  .excerpt { margin:0; font-size:.9rem; line-height:1.55; color:#aab4cd; }
  .tags { display:flex; flex-wrap:wrap; gap:6px; margin-top:auto; }
  .tags span { font-size:.7rem; padding:3px 8px; border-radius:999px; background:#1b2440; color:#9fb0d6; }
  footer { text-align:center; padding:0 24px 60px; color:#6d7b9c; font-size:.8rem; }
</style>
</head>
<body>
<header>
  <h1>Syndicated Blog</h1>
  <p>${posts.length} articles pulled live from <strong>${esc(server.name)}</strong> v${esc(server.version)} over the Model Context Protocol.</p>
</header>
<main>
${cards || "<p>No posts returned.</p>"}
</main>
<footer>Generated ${new Date().toISOString()} · MCP endpoint: ${esc(MCP_URL)}</footer>
</body>
</html>`;
}

const init = await rpc("initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "syndicated-blog-demo", version: "1.0.0" },
});
await notify("notifications/initialized", {});

const tools = await rpc("tools/list", {});
console.log(
  `Connected to ${init.serverInfo.name} v${init.serverInfo.version}. Tools: ${tools.tools
    .map((t) => t.name)
    .join(", ")}`
);

const call = await rpc("tools/call", {
  name: "list_blog_posts",
  arguments: { limit, ...(tag ? { tag } : {}), ...(search ? { search } : {}) },
});

if (call.isError) throw new Error(call.content?.[0]?.text || "tool call failed");

const posts =
  call.structuredContent?.posts ?? JSON.parse(call.content[0].text);

writeFileSync("blog.html", renderBlog(posts, init.serverInfo));
console.log(`Wrote blog.html with ${posts.length} posts.`);
