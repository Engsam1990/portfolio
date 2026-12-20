-- Prepared only: not applied while the database is unavailable.
-- Reversible: duplicate records remain as drafts with their original content.
BEGIN;
CREATE TEMP TABLE blog_consolidation_map (old_slug text PRIMARY KEY, canonical_slug text NOT NULL) ON COMMIT DROP;
INSERT INTO blog_consolidation_map VALUES
('how-much-does-full-stack-web-development-cost-in-2026-2', 'how-much-does-full-stack-web-development-cost-in-2026'),
('how-much-does-full-stack-web-development-cost-in-2026-3', 'how-much-does-full-stack-web-development-cost-in-2026'),
('how-much-does-full-stack-web-development-cost-in-2026-4', 'how-much-does-full-stack-web-development-cost-in-2026'),
('how-much-does-full-stack-web-development-cost-in-2026-5', 'how-much-does-full-stack-web-development-cost-in-2026'),
('how-much-does-full-stack-web-development-cost-in-2026-6', 'how-much-does-full-stack-web-development-cost-in-2026'),
('state-management-in-modern-react-apps-2', 'state-management-in-modern-react-apps'),
('building-cross-platform-mobile-apps-with-react-native-2', 'building-cross-platform-mobile-apps-with-react-native'),
('building-cross-platform-mobile-apps-with-react-native-3', 'building-cross-platform-mobile-apps-with-react-native'),
('building-cross-platform-mobile-apps-with-react-native-4', 'building-cross-platform-mobile-apps-with-react-native'),
('caching-strategies-for-web-applications-2', 'caching-strategies-for-web-applications'),
('caching-strategies-for-web-applications-3', 'caching-strategies-for-web-applications'),
('web-design-principles-that-improve-conversion-rates-2', 'web-design-principles-that-improve-conversion-rates'),
('setting-up-a-ci-cd-pipeline-from-scratch-with-docker-2', 'setting-up-a-ci-cd-pipeline-from-scratch-with-docker'),
('setting-up-a-ci-cd-pipeline-from-scratch-with-docker-3', 'setting-up-a-ci-cd-pipeline-from-scratch-with-docker'),
('responsive-web-design-a-practical-developer-s-guide-2', 'responsive-web-design-a-practical-developer-s-guide'),
('responsive-web-design-a-practical-developer-s-guide-3', 'responsive-web-design-a-practical-developer-s-guide'),
('from-wireframe-to-website-a-web-design-workflow-2', 'from-wireframe-to-website-a-web-design-workflow'),
('from-wireframe-to-website-a-web-design-workflow-3', 'from-wireframe-to-website-a-web-design-workflow'),
('from-wireframe-to-website-a-web-design-workflow-4', 'from-wireframe-to-website-a-web-design-workflow'),
('api-security-preventing-common-vulnerabilities-2', 'api-security-preventing-common-vulnerabilities'),
('api-security-preventing-common-vulnerabilities-3', 'api-security-preventing-common-vulnerabilities'),
('typescript-advanced-patterns-and-best-practices-2', 'typescript-advanced-patterns-and-best-practices'),
('choosing-the-right-web-hosting-for-your-business-2', 'choosing-the-right-web-hosting-for-your-business'),
('kenyan-tech-ecosystem-and-opportunities-2', 'kenyan-tech-ecosystem-and-opportunities'),
('kenyan-tech-ecosystem-and-opportunities-3', 'kenyan-tech-ecosystem-and-opportunities'),
('kenyan-tech-ecosystem-and-opportunities-4', 'kenyan-tech-ecosystem-and-opportunities'),
('what-does-a-full-stack-software-developer-do-day-to-day-2', 'what-does-a-full-stack-software-developer-do-day-to-day'),
('what-does-a-full-stack-software-developer-do-day-to-day-3', 'what-does-a-full-stack-software-developer-do-day-to-day'),
('authentication-and-authorization-best-practices-2', 'authentication-and-authorization-best-practices'),
('authentication-and-authorization-best-practices-3', 'authentication-and-authorization-best-practices'),
('authentication-and-authorization-best-practices-4', 'authentication-and-authorization-best-practices'),
('authentication-and-authorization-best-practices-5', 'authentication-and-authorization-best-practices'),
('authentication-and-authorization-best-practices-6', 'authentication-and-authorization-best-practices'),
('integrating-m-pesa-payments-in-web-applications-2', 'integrating-m-pesa-payments-in-web-applications'),
('integrating-m-pesa-payments-in-web-applications-3', 'integrating-m-pesa-payments-in-web-applications'),
('integrating-m-pesa-payments-in-web-applications-4', 'integrating-m-pesa-payments-in-web-applications'),
('full-stack-web-development-what-it-actually-involves-2', 'full-stack-web-development-what-it-actually-involves'),
('full-stack-web-development-what-it-actually-involves-3', 'full-stack-web-development-what-it-actually-involves'),
('full-stack-web-development-what-it-actually-involves-4', 'full-stack-web-development-what-it-actually-involves'),
('setting-up-ssl-dns-and-domains-for-a-new-website-2', 'setting-up-ssl-dns-and-domains-for-a-new-website'),
('building-restful-apis-with-node-js-and-express-2', 'building-restful-apis-with-node-js-and-express'),
('building-restful-apis-with-node-js-and-express-3', 'building-restful-apis-with-node-js-and-express'),
('css-grid-and-flexbox-layout-mastery-2', 'css-grid-and-flexbox-layout-mastery'),
('css-grid-and-flexbox-layout-mastery-3', 'css-grid-and-flexbox-layout-mastery'),
('react-performance-optimization-techniques-2', 'react-performance-optimization-techniques'),
('react-performance-optimization-techniques-3', 'react-performance-optimization-techniques'),
('web-hosting-explained-shared-vps-and-cloud-compared-2', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-3', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-4', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-5', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-6', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-7', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('web-hosting-explained-shared-vps-and-cloud-compared-8', 'web-hosting-explained-shared-vps-and-cloud-compared'),
('graphql-vs-rest-when-to-use-which-2', 'graphql-vs-rest-when-to-use-which'),
('next-js-vs-vite-choosing-the-right-tool-2', 'next-js-vs-vite-choosing-the-right-tool'),
('next-js-vs-vite-choosing-the-right-tool-3', 'next-js-vs-vite-choosing-the-right-tool'),
('next-js-vs-vite-choosing-the-right-tool-4', 'next-js-vs-vite-choosing-the-right-tool'),
('working-with-supabase-for-backend-development-2', 'working-with-supabase-for-backend-development'),
('working-with-supabase-for-backend-development-3', 'working-with-supabase-for-backend-development'),
('seo-optimization-for-single-page-applications-2', 'seo-optimization-for-single-page-applications'),
('seo-optimization-for-single-page-applications-3', 'seo-optimization-for-single-page-applications'),
('designing-rest-apis-developers-actually-want-to-use-2', 'designing-rest-apis-developers-actually-want-to-use'),
('designing-rest-apis-developers-actually-want-to-use-3', 'designing-rest-apis-developers-actually-want-to-use'),
('web-development-vs-web-design-what-s-the-difference-2', 'web-development-vs-web-design-what-s-the-difference'),
('web-development-vs-web-design-what-s-the-difference-3', 'web-development-vs-web-design-what-s-the-difference'),
('web-development-vs-web-design-what-s-the-difference-4', 'web-development-vs-web-design-what-s-the-difference'),
('docker-and-container-orchestration-for-developers-2', 'docker-and-container-orchestration-for-developers'),
('docker-and-container-orchestration-for-developers-3', 'docker-and-container-orchestration-for-developers'),
('building-e-commerce-platforms-with-react-a-developer-s-guide-2', 'building-e-commerce-platforms-with-react-a-developer-s-guide'),
('building-e-commerce-platforms-with-react-a-developer-s-guide-3', 'building-e-commerce-platforms-with-react-a-developer-s-guide'),
('database-design-patterns-for-scalable-apps-2', 'database-design-patterns-for-scalable-apps'),
('database-design-patterns-for-scalable-apps-3', 'database-design-patterns-for-scalable-apps'),
('modern-php-development-composer-psr-standards-and-frameworks-2', 'modern-php-development-composer-psr-standards-and-frameworks'),
('modern-php-development-composer-psr-standards-and-frameworks-3', 'modern-php-development-composer-psr-standards-and-frameworks'),
('tailwind-css-tips-for-production-apps-2', 'tailwind-css-tips-for-production-apps'),
('tailwind-css-tips-for-production-apps-3', 'tailwind-css-tips-for-production-apps'),
('tailwind-css-tips-for-production-apps-4', 'tailwind-css-tips-for-production-apps'),
('react-native-vs-flutter-a-developer-s-comparison-2', 'react-native-vs-flutter-a-developer-s-comparison'),
('react-native-vs-flutter-a-developer-s-comparison-3', 'react-native-vs-flutter-a-developer-s-comparison'),
('react-native-vs-flutter-a-developer-s-comparison-4', 'react-native-vs-flutter-a-developer-s-comparison'),
('microservices-architecture-patterns-a-practical-guide-2', 'microservices-architecture-patterns-a-practical-guide'),
('building-e-commerce-platforms-with-react-a-comprehensive-guide-2', 'building-e-commerce-platforms-with-react-a-comprehensive-guide'),
('building-dashboards-with-react-and-chart-js-a-practical-guide-2', 'building-dashboards-with-react-and-chart-js-a-practical-guide'),
('mysql-to-postgresql-migration-strategies-2', 'mysql-to-postgresql-migration-strategies');
-- Abort rather than archive an article whose destination is missing/unpublished.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM blog_consolidation_map m
             JOIN public.blog_posts old ON old.slug=m.old_slug AND old.published
             LEFT JOIN public.blog_posts dest ON dest.slug=m.canonical_slug AND dest.published
             WHERE dest.id IS NULL) THEN
    RAISE EXCEPTION 'Missing published canonical destination; consolidation cancelled';
  END IF;
END $$;
-- Keep the existing clean URL; use the fullest version of its article content.
WITH candidates AS (
  SELECT dest.id AS destination_id, candidate.content, candidate.excerpt,
         row_number() OVER (PARTITION BY dest.id ORDER BY length(candidate.content) DESC, candidate.published_at DESC) AS rank
  FROM public.blog_posts dest
  JOIN (SELECT DISTINCT canonical_slug FROM blog_consolidation_map) families ON families.canonical_slug=dest.slug
  JOIN public.blog_posts candidate ON candidate.published AND
      (candidate.slug=dest.slug OR candidate.slug IN
       (SELECT old_slug FROM blog_consolidation_map WHERE canonical_slug=dest.slug))
)
UPDATE public.blog_posts p SET content=c.content, excerpt=c.excerpt,
  canonical_url='https://samuelmuthui.top/blog/' || p.slug
FROM candidates c WHERE p.id=c.destination_id AND c.rank=1;
-- Rewrite exact link targets, not plain text or longer slug prefixes.
DO $$ DECLARE m record; BEGIN
 FOR m IN SELECT * FROM blog_consolidation_map LOOP
   UPDATE public.blog_posts SET
     content=regexp_replace(content, '/blog/' || m.old_slug || '([/?#)"''[:space:]]|$)', '/blog/' || m.canonical_slug || '\1', 'g'),
     excerpt=regexp_replace(excerpt, '/blog/' || m.old_slug || '([/?#)"''[:space:]]|$)', '/blog/' || m.canonical_slug || '\1', 'g')
   WHERE content LIKE '%/blog/' || m.old_slug || '%' OR excerpt LIKE '%/blog/' || m.old_slug || '%';
 END LOOP;
END $$;
UPDATE public.blog_posts p SET published=false,
  canonical_url='https://samuelmuthui.top/blog/' || m.canonical_slug
FROM blog_consolidation_map m WHERE p.slug=m.old_slug AND p.published;
COMMIT;
