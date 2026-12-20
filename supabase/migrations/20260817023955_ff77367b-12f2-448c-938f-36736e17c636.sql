UPDATE public.blog_posts SET
  topic_hub = CASE
    WHEN topic_hub IS NOT NULL AND topic_hub <> '' THEN topic_hub
    WHEN EXISTS (SELECT 1 FROM unnest(coalesce(tags,'{}')) t WHERE lower(t) = ANY(ARRAY['postgresql','mysql','database','sql','database optimization','database design'])) THEN 'postgresql'
    WHEN EXISTS (SELECT 1 FROM unnest(coalesce(tags,'{}')) t WHERE lower(t) = ANY(ARRAY['aws','serverless','lambda','devops','docker','ci/cd','cloud hosting','vps hosting','shared hosting','web hosting','kubernetes'])) THEN 'aws-serverless'
    WHEN EXISTS (SELECT 1 FROM unnest(coalesce(tags,'{}')) t WHERE lower(t) = ANY(ARRAY['react native','flutter','mobile','mobile development','mobile app development','ios','android'])) THEN 'mobile'
    WHEN EXISTS (SELECT 1 FROM unnest(coalesce(tags,'{}')) t WHERE lower(t) = ANY(ARRAY['kenya','kenyan tech ecosystem','m-pesa','startup','nairobi'])) THEN 'kenya-tech'
    ELSE 'web-development'
  END,
  canonical_url = 'https://samuelmuthui.top/blog/' || slug,
  primary_keyword = CASE
    WHEN primary_keyword IS NOT NULL AND btrim(primary_keyword) <> '' THEN primary_keyword
    ELSE lower(coalesce(nullif(tags[1], ''), split_part(title, ':', 1)))
  END,
  seo_title = CASE
    WHEN seo_title IS NOT NULL AND char_length(btrim(seo_title)) BETWEEN 25 AND 70 THEN seo_title
    WHEN char_length(title) <= 52 THEN title || ' | Samuel Muthui'
    WHEN char_length(title) <= 70 THEN title
    ELSE left(title, 67) || '...'
  END,
  meta_description = CASE
    WHEN meta_description IS NOT NULL AND char_length(btrim(meta_description)) BETWEEN 110 AND 180 THEN meta_description
    ELSE left(
      CASE
        WHEN char_length(coalesce(nullif(excerpt,''), title)) >= 110 THEN coalesce(nullif(excerpt,''), title)
        ELSE coalesce(nullif(excerpt,''), title) || ' Practical guidance, examples, and implementation notes from developer Samuel Muthui.'
      END, 178)
  END;

WITH pool(idx, pid) AS (
  VALUES
    (0,'photo-1555066931-4365d14bab8c'),(1,'photo-1516116216624-53e697fedbea'),
    (2,'photo-1563013544-824ae1b704d3'),(3,'photo-1544383835-bda2bc66a55d'),
    (4,'photo-1451187580459-43490279c0fa'),(5,'photo-1551288049-bebda4e38f71'),
    (6,'photo-1461749280684-dccba630e2f6'),(7,'photo-1518770660439-4636190af475'),
    (8,'photo-1487058792275-0ad4aaf24ca7'),(9,'photo-1498050108023-c5249f4df085'),
    (10,'photo-1504384308090-c894fdcc538d'),(11,'photo-1533750349088-cd871a92f312'),
    (12,'photo-1526379095098-d400fd0bf935'),(13,'photo-1573164713988-8665fc963095'),
    (14,'photo-1591696205602-2f950c417cb9'),(15,'photo-1581091226825-a6a2a5aee158'),
    (16,'photo-1522071820081-009f0129c71c'),(17,'photo-1517180102446-f3ece451e9d8'),
    (18,'photo-1502945015378-0e284ca1a5be'),(19,'photo-1555949963-aa79dcee981c'),
    (20,'photo-1607252650355-f7fd0460ccdb'),(21,'photo-1517245386807-bb43389510f5'),
    (22,'photo-1454165804606-c3d57bc86b40'),(23,'photo-1460925895917-afdab827c52f')
)
UPDATE public.blog_posts b
SET cover_image = 'https://images.unsplash.com/' || p.pid || '?w=1200&h=630&fit=crop&q=80'
FROM pool p
WHERE p.idx = (abs(hashtext(b.slug)) % 24)
  AND (
    b.cover_image IS NULL
    OR b.cover_image = ''
    OR b.cover_image LIKE '%photo-1555066931-4365d14bab8c%'
  );