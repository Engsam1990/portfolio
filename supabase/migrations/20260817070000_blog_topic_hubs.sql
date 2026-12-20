ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS topic_hub text;

CREATE INDEX IF NOT EXISTS blog_posts_topic_hub_published_idx
  ON public.blog_posts (topic_hub, published_at DESC)
  WHERE published = true;
