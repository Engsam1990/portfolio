-- Track which template topic was used to generate each auto-generated post,
-- so the generator can avoid repeating topics that have already been covered.
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS source_topic text;
