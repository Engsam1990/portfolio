-- Shared quality guard for published blog posts.
-- This prevents publishing empty/very short/generated metadata-deficient posts.
CREATE OR REPLACE FUNCTION public.validate_blog_post_before_publish()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
DECLARE
  word_count integer;
BEGIN
  IF NEW.published = true THEN
    word_count := array_length(regexp_split_to_array(trim(COALESCE(NEW.content, '')), '\s+'), 1);

    IF NEW.title IS NULL OR length(trim(NEW.title)) < 25 THEN
      RAISE EXCEPTION 'Published blog title is too short';
    END IF;

    IF NEW.excerpt IS NULL OR length(trim(NEW.excerpt)) < 80 THEN
      RAISE EXCEPTION 'Published blog excerpt/meta description is too short';
    END IF;

    IF word_count IS NULL OR word_count < 700 THEN
      RAISE EXCEPTION 'Published blog content must contain at least 700 words';
    END IF;

    IF NEW.primary_keyword IS NULL OR length(trim(NEW.primary_keyword)) < 3 THEN
      RAISE EXCEPTION 'Published blog primary keyword is required';
    END IF;

    IF NEW.seo_title IS NULL OR length(trim(NEW.seo_title)) < 25 OR length(trim(NEW.seo_title)) > 70 THEN
      RAISE EXCEPTION 'Published blog SEO title must be 25-70 characters';
    END IF;

    IF NEW.meta_description IS NULL OR length(trim(NEW.meta_description)) < 110 OR length(trim(NEW.meta_description)) > 180 THEN
      RAISE EXCEPTION 'Published blog meta description must be 110-180 characters';
    END IF;

    IF NEW.canonical_url IS NULL OR NEW.canonical_url NOT LIKE 'https://samuelmuthui.top/blog/%' THEN
      RAISE EXCEPTION 'Published blog canonical URL is invalid';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS validate_blog_post_before_publish ON public.blog_posts;
CREATE TRIGGER validate_blog_post_before_publish
BEFORE INSERT OR UPDATE ON public.blog_posts
FOR EACH ROW
EXECUTE FUNCTION public.validate_blog_post_before_publish();
