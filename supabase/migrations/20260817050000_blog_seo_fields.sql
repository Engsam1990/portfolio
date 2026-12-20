-- SEO fields for all current and future blog posts.
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS seo_title text,
  ADD COLUMN IF NOT EXISTS meta_description text,
  ADD COLUMN IF NOT EXISTS primary_keyword text,
  ADD COLUMN IF NOT EXISTS canonical_url text;

CREATE INDEX IF NOT EXISTS blog_posts_published_updated_idx
  ON public.blog_posts (published, updated_at DESC);

CREATE INDEX IF NOT EXISTS blog_posts_source_topic_idx
  ON public.blog_posts (source_topic);
