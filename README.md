# Samuel Muthui — Portfolio & Content Platform

Source code for **[samuelmuthui.top](https://samuelmuthui.top)** — a full-stack
personal portfolio, case-study library, technical blog, and content operations
platform.

The project combines a React + TypeScript frontend with Supabase Postgres,
Edge Functions, an OAuth-protected MCP server, and a set of production audit
scripts for SEO, content quality, and database guardrails.

## Live site

- **Website:** https://samuelmuthui.top
- **GitHub:** https://github.com/Engsam1990
- **LinkedIn:** https://www.linkedin.com/in/samkeguru

![Samuel Muthui portfolio homepage](docs/preview.png)

## Highlights

- **Portfolio and case studies** — experience, skills, services, selected
  projects, testimonials, FAQ, and downloadable CV.
- **Technical blog** — topic hubs, canonical URLs, structured data, sitemaps,
  related posts, and a contract-driven publishing workflow.
- **Editorial automation** — optional AI-assisted draft generation with quality
  guards, duplicate-topic detection, canonical redirects, and explicit
  auto-publish controls.
- **Backend workflows** — Supabase Edge Functions for contact email, booking,
  blog sitemap generation, and MCP access.
- **MCP syndication** — OAuth-protected MCP endpoint plus a dependency-free
  client demo that renders published posts on another site.
- **Admin console** — authenticated admin routes for analytics and content
  workflows.
- **Production auditing** — scripts for blog SEO, content quality, performance,
  growth, CTR, database guardrails, and sitemap generation.

## Architecture

```text
React 18 + TypeScript + Vite
  ├─ Tailwind CSS + shadcn/ui + Radix UI
  ├─ React Router + TanStack Query + React Hook Form + Zod
  ├─ Framer Motion + Recharts
  └─ Supabase JS client
            │
            ▼
Supabase
  ├─ Postgres schema + SQL migrations
  ├─ Row-level access rules and role checks
  └─ Edge Functions (Deno)
       ├─ send-contact-email
       ├─ create-booking
       ├─ generate-blog-post
       ├─ blog-sitemap
       └─ mcp
```

## Project structure

```text
src/
  components/        page sections, navigation, theme controls, UI primitives
  pages/             home, about, services, case studies, blog, admin, legal
  hooks/             shared client hooks
  integrations/      Supabase client and generated types
  lib/               content, SEO, routing, and data helpers
  test/              Vitest test suites
supabase/
  functions/         Deno Edge Functions
  migrations/        versioned database migrations
scripts/             SEO, content, performance, and production audit tooling
drizzle/             Drizzle schema and SQL migration support
public/              static assets, robots.txt, sitemap helper, CV, .htaccess
mcp-client-demo/     standalone MCP client example for syndicated posts
```

## Getting started

Requires Node.js 18+ and npm.

```bash
git clone https://github.com/Engsam1990/portfolio.git
cd portfolio
npm install
cp .env.example .env
npm run dev
```

Populate `.env` with your Supabase project URL and **publishable** key before
starting the app. The frontend must only receive browser-safe values.

### Frontend environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_PROJECT_ID` | Supabase project reference |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable/anon key |

### Edge Function secrets

Configure sensitive values in Supabase secrets, never in the repository:

- `SUPABASE_SERVICE_ROLE_KEY` — server-side privileged workflows
- `RESEND_API_KEY` — contact email delivery
- `BLOG_CRON_SECRET` — protects scheduled blog generation
- Optional content/media providers: `UNSPLASH_API_KEY`, `PEXELS_API_KEY`,
  `LOVABLE_API_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`
- `AUTO_PUBLISH_GENERATED_POSTS` — defaults to safe draft mode unless explicitly set

Never expose a Supabase service-role key or third-party secret in a `VITE_*`
variable or frontend code.

## Scripts

```bash
npm run dev                    # start the Vite dev server
npm run build                  # production build + postbuild copy step
npm run preview                # preview the production build
npm test                       # run Vitest
npm run lint                   # run ESLint

npm run blog:seo-audit         # blog SEO checks
npm run blog:quality-audit     # content quality checks
npm run blog:performance-audit # blog performance checks
npm run audit:blog-production  # production content audit
npm run blog:topic-hub-audit   # topic hub checks
npm run blog:growth-audit      # growth audit
npm run blog:ctr-service-audit # CTR/service audit
npm run blog:db-guard-audit    # database guardrail checks
```

## Engineering notes

- See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for system boundaries, Edge
  Functions, MCP syndication, security controls, and the deployment model.
- Publishing rules and content constraints live in
  [`BLOG_AUTOMATION_POLICY.md`](BLOG_AUTOMATION_POLICY.md) and
  [`BLOG_SEO_CONTRACT.md`](BLOG_SEO_CONTRACT.md).
- Structured data is serialized safely before insertion into script elements.
- Caller-controlled PostgREST filters are quoted so input remains data.
- Admin and MCP access are scoped to the caller instead of using shared
  privileged clients.
- Database migrations are versioned so content and schema changes can be
  reviewed and rolled back deliberately.

## Deployment

The production build outputs static assets to `dist/`. The repository includes
cPanel-friendly static deployment files (`public/.htaccess`, sitemap helpers,
and dotfile copy scripts) alongside Supabase Edge Functions deployed separately.

Before deploying, configure the frontend environment variables and apply the
required Supabase migrations. Run the production audit scripts after content
changes and verify canonical URLs, redirects, and sitemap output.

## Contact

- **Website:** [samuelmuthui.top](https://samuelmuthui.top)
- **Email:** info@samuelmuthui.top
- **LinkedIn:** [in/samkeguru](https://www.linkedin.com/in/samkeguru)
