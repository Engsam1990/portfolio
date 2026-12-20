-- 1. Fix mutable search_path
CREATE OR REPLACE FUNCTION public.validate_blog_post_before_publish()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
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

-- 2. Restrict admin/user policies to signed-in users only
DROP POLICY IF EXISTS "Admins can manage all blog posts" ON public.blog_posts;
CREATE POLICY "Admins can manage all blog posts" ON public.blog_posts
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage bookings" ON public.bookings;
CREATE POLICY "Admins can manage bookings" ON public.bookings
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Only admins can view bookings" ON public.bookings;
CREATE POLICY "Only admins can view bookings" ON public.bookings
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage projects" ON public.projects;
CREATE POLICY "Admins can manage projects" ON public.projects
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage services" ON public.services;
CREATE POLICY "Admins can manage services" ON public.services
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage site settings" ON public.site_settings;
CREATE POLICY "Admins can manage site settings" ON public.site_settings
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage testimonials" ON public.testimonials;
CREATE POLICY "Admins can manage testimonials" ON public.testimonials
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;
CREATE POLICY "Admins can manage all roles" ON public.user_roles
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- 3. Remove anon discoverability/read of private tables
REVOKE ALL ON public.bookings FROM anon;
REVOKE ALL ON public.user_roles FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.bookings TO authenticated;
GRANT ALL ON public.bookings TO service_role;
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

-- 4. Public visitors should not be able to call the role-check helper
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;