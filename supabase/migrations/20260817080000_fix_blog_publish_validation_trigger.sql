-- Fix: metadata-only SEO updates must not be blocked by content-length validation.
-- The publish guard should run when an article is being published or when publication-critical
-- fields change, not when only SEO metadata is edited.

CREATE OR REPLACE FUNCTION public.validate_blog_post_before_publish()
RETURNS trigger
LANGUAGE plpgsql
AS $function$
DECLARE
  word_count integer;
  should_validate_content boolean;
BEGIN
  should_validate_content :=
    NEW.published = true
    AND (
      COALESCE(OLD.published, false) = false
      OR NEW.content IS DISTINCT FROM OLD.content
      OR NEW.title IS DISTINCT FROM OLD.title
      OR NEW.slug IS DISTINCT FROM OLD.slug
    );

  -- Always validate SEO metadata when it is explicitly changed on a published post.
  IF NEW.published = true THEN
    IF NEW.primary_keyword IS NULL OR btrim(NEW.primary_keyword) = '' THEN
      RAISE EXCEPTION 'Published blog content must have a primary keyword';
    END IF;

    IF NEW.seo_title IS NULL
       OR char_length(btrim(NEW.seo_title)) < 25
       OR char_length(btrim(NEW.seo_title)) > 70 THEN
      RAISE EXCEPTION 'Published blog SEO title must be between 25 and 70 characters';
    END IF;

    IF NEW.meta_description IS NULL
       OR char_length(btrim(NEW.meta_description)) < 110
       OR char_length(btrim(NEW.meta_description)) > 180 THEN
      RAISE EXCEPTION 'Published blog meta description must be between 110 and 180 characters';
    END IF;

    IF NEW.canonical_url IS NULL
       OR NEW.canonical_url !~ '^https://samuelmuthui\.top/blog/[a-z0-9][a-z0-9-]*$' THEN
      RAISE EXCEPTION 'Published blog canonical_url is invalid';
    END IF;
  END IF;

  -- Only enforce content length when publication/content itself is changing.
  IF should_validate_content THEN
    word_count := array_length(
      regexp_split_to_array(
        regexp_replace(COALESCE(NEW.content, ''), '<[^>]+>', ' ', 'g'),
        '\s+'
      ),
      1
    );

    IF COALESCE(word_count, 0) < 700 THEN
      RAISE EXCEPTION 'Published blog content must contain at least 700 words';
    END IF;
  END IF;

  RETURN NEW;
END;
$function$;
