-- Search Console-informed SEO metadata for existing high-impression pages.
-- Values are deliberately limited to pages that already have measurable search signals.

UPDATE public.blog_posts
SET primary_keyword = 'improve query performance postgresql',
    seo_title = 'PostgreSQL Query Optimization: Improve Query Performance',
    meta_description = 'Learn how to improve PostgreSQL query performance using EXPLAIN, indexes, joins, statistics, pagination, caching, and practical optimization techniques.',
    canonical_url = 'https://samuelmuthui.top/blog/postgresql-query-optimization-a-step-by-step-guide-to-faster-performance'
WHERE slug = 'postgresql-query-optimization-a-step-by-step-guide-to-faster-performance';

UPDATE public.blog_posts
SET primary_keyword = 'kenya tech startup ecosystem',
    seo_title = 'Kenya Tech Startup Ecosystem: Opportunities & Market',
    meta_description = 'Explore Kenya''s tech startup ecosystem, web development market, opportunities, challenges, and where developers and digital businesses can compete.',
    canonical_url = 'https://samuelmuthui.top/blog/kenyan-tech-ecosystem-and-opportunities'
WHERE slug = 'kenyan-tech-ecosystem-and-opportunities';

UPDATE public.blog_posts
SET primary_keyword = 'api security best practices',
    seo_title = 'API Security: Common Vulnerabilities & Best Practices',
    meta_description = 'Practical API security guide covering authentication, authorization, validation, rate limiting, common vulnerabilities, and safer production API design.',
    canonical_url = 'https://samuelmuthui.top/blog/api-security-preventing-common-vulnerabilities-2'
WHERE slug = 'api-security-preventing-common-vulnerabilities-2';

UPDATE public.blog_posts
SET primary_keyword = 'tailwind css production tips',
    seo_title = 'Tailwind CSS Production Tips for Scalable Apps',
    meta_description = 'Practical Tailwind CSS production tips for maintainable design systems, responsive layouts, performance, component reuse, and scalable frontend projects.',
    canonical_url = 'https://samuelmuthui.top/blog/tailwind-css-tips-for-production-apps-scaling-beyond-the-basics'
WHERE slug = 'tailwind-css-tips-for-production-apps-scaling-beyond-the-basics';

UPDATE public.blog_posts
SET primary_keyword = 'mysql to postgresql data migration',
    seo_title = 'MySQL to PostgreSQL Migration: A Practical Guide',
    meta_description = 'A practical MySQL to PostgreSQL migration guide covering schema changes, data transfer, compatibility, testing, performance, and production cutover.',
    canonical_url = 'https://samuelmuthui.top/blog/small-steps-to-big-data-a-guide-to-mysql-to-postgresql-migration-strategy'
WHERE slug = 'small-steps-to-big-data-a-guide-to-mysql-to-postgresql-migration-strategy';

UPDATE public.blog_posts
SET primary_keyword = 'next js vs vite',
    seo_title = 'Next.js vs Vite: Which Should You Choose?',
    meta_description = 'Compare Next.js and Vite for modern web applications, including routing, rendering, performance, developer experience, deployment, and project fit.',
    canonical_url = 'https://samuelmuthui.top/blog/next-js-vs-vite-choosing-the-right-tool-for-your-next-web-app-1775402437163'
WHERE slug = 'next-js-vs-vite-choosing-the-right-tool-for-your-next-web-app-1775402437163';
