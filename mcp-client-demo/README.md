# Syndicated Blog — MCP client demo

A standalone MCP client that pulls published articles from this portfolio's MCP
server and renders them as a blog page on a *different* site. No database
access, no API keys — only the public MCP endpoint.

## Run

```bash
cd mcp-client-demo
MCP_URL="https://<project-ref>.supabase.co/functions/v1/mcp" node fetch-posts.mjs --limit 12
open blog.html
```

Options: `--limit <n>`, `--tag <tag>`, `--search <keyword>`.

## What it does

1. `initialize` handshake over Streamable HTTP (JSON-RPC 2.0).
2. `tools/list` to confirm the server's catalogue.
3. `tools/call` on `list_blog_posts`.
4. Renders the returned posts (title, excerpt, cover image, tags, canonical
   link back to samuelmuthui.top) into `blog.html`.

Drop the same logic into any site's build step or server route to keep a
syndicated feed of the portfolio's articles in sync.

> The MCP server must be published before external clients can reach it.
