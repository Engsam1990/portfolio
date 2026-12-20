# Architecture

This repository powers [samuelmuthui.top](https://samuelmuthui.top): a static
React frontend backed by Supabase for content, authentication, booking, contact
delivery, and MCP syndication.

## System context

```mermaid
flowchart LR
  Visitor[Browser visitor] --> SPA[React + Vite SPA]
  Admin[Site admin] --> SPA
  MCPSyndication[External MCP client] --> MCP[Supabase MCP Edge Function]

  SPA -->|Read public content / auth| Auth[Supabase Auth]
  SPA -->|PostgREST with publishable key| DB[(Postgres + RLS)]
  SPA -->|Contact form| Contact[send-contact-email]
  SPA -->|Booking form| Booking[create-booking]
  SPA -->|OAuth consent| OAuth[MCP OAuth]

  Contact --> Resend[Resend email API]
  Booking -->|Service-role insert| DB
  MCP -->|Caller-scoped OAuth token| DB
  MCP --> SPA

  Build[Build pipeline] -->|generate-sitemap| DB
  Build --> Static[Static assets + dist]
  Static --> CDN[Static host / cPanel]
  CDN --> Visitor
```

## Frontend

- **Framework:** React 18, TypeScript, Vite, React Router.
- **Presentation:** Tailwind CSS, shadcn/ui, Radix UI, Framer Motion, Recharts.
- **Data layer:** Supabase JS client with TanStack Query and generated database types.
- **Forms and validation:** React Hook Form, Zod, and server-side validation in Edge Functions.
- **Routes:** portfolio home, services, about, contact, case studies, blog listing,
  blog posts, topic hubs, FAQ, legal pages, admin login/dashboard, and OAuth consent.

The frontend only receives browser-safe environment values:

```text
VITE_SUPABASE_PROJECT_ID
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
```

Service-role keys and third-party provider credentials stay in Supabase Edge
Function secrets.

## Backend and data

Supabase provides Postgres, row-level access policies, auth, and Deno Edge
Functions. Schema changes are versioned under `supabase/migrations/`; Drizzle
configuration and migration support live under `drizzle/`.

### Edge Functions

| Function | Responsibility | Trust boundary |
| --- | --- | --- |
| `send-contact-email` | Validates and escapes contact submissions, rate-limits by email, sends via Resend | Public endpoint with strict input checks and origin allowlist |
| `create-booking` | Validates booking payloads with Zod, rate-limits, inserts through service-role client | Public endpoint with server-side validation; client never receives service-role credentials |
| `generate-blog-post` | Creates drafts from configured providers, enforces publish policy, supports cron with `BLOG_CRON_SECRET` | Secret-gated automation; draft-by-default publishing |
| `blog-sitemap` | Serves a dynamic sitemap for blog content | Publishable Supabase key only |
| `mcp` | Exposes read-only MCP tools for published articles | Managed OAuth; caller-scoped Supabase client built from the verified user token |

### Content lifecycle

1. Content is stored in Supabase Postgres and published through guarded workflows.
2. The database publish contract enforces title/meta/keyword canonical and minimum
   content requirements.
3. Duplicate-topic detection uses location-aware and subject-token comparison so
   automatically generated posts are archived or redirected rather than silently
   duplicated.
4. Canonical redirects are stored explicitly and mirrored in cPanel 301 rules.
5. `scripts/generate-sitemap.mjs` fails the production build if published content
   cannot be fetched, avoiding silent sitemap loss.

Policies and schemas are documented in
[`BLOG_AUTOMATION_POLICY.md`](../BLOG_AUTOMATION_POLICY.md) and
[`BLOG_SEO_CONTRACT.md`](../BLOG_SEO_CONTRACT.md).

## MCP syndication

`supabase/functions/mcp/` exposes read-only tools for published blog content,
including search, tag filtering, and paging. Each request constructs a Supabase
client from the caller's verified OAuth token so database permissions follow the
caller instead of a shared privileged key.

`mcp-client-demo/` contains a dependency-free client that completes an MCP
handshake and renders published posts on another site.

## Security controls

- **Browser/server separation:** only publishable/anon credentials reach the Vite client.
- **Input handling:** booking payloads are Zod-validated; contact input is bounded
  and HTML-escaped before email rendering.
- **Origin allowlist:** browser-facing Edge Functions restrict CORS to the site origin.
- **Data access:** admin views rely on role checks and row-level policies; MCP calls
  are caller-scoped.
- **Injection hardening:** PostgREST filter values are quoted before being interpolated,
  and structured data is serialized safely before insertion into script elements.
- **Abuse controls:** contact and booking functions apply in-memory rate limits.
  These are appropriate for basic single-instance protection; multi-instance
  deployments should move counters to shared storage.

## Reliability and operations

- Versioned migrations make schema and policy changes reviewable.
- Production audit scripts cover SEO contracts, content quality, performance,
  growth, CTR, database guards, and topic hubs.
- Static deployment helpers (`public/.htaccess`, `sitemap.php`, and
  `postbuild-copy-dotfiles.mjs`) support cPanel-style hosting alongside the Vite build.
- Vitest covers client helpers and content behavior.

## Deployment model

1. Configure frontend environment variables in the hosting environment.
2. Apply Supabase migrations and deploy Edge Functions with secrets configured in Supabase.
3. Run `npm run build`; the sitemap generation step validates published content access.
4. Upload the generated `dist/` output, including dotfiles copied by the postbuild step.
5. Verify canonical redirects, sitemap output, contact/booking functions, and the admin/MCP surfaces.
