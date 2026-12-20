-- Verification helper.
-- This does not mutate data. It shows the current trigger function definition.
SELECT pg_get_functiondef(
  'public.validate_blog_post_before_publish()'::regprocedure
);
