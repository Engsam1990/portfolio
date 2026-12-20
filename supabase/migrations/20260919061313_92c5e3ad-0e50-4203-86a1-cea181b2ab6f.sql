create or replace function public.verify_blog_cron_secret(_provided text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from private.cron_config
    where key = 'blog_cron_secret' and value = _provided
  );
$$;

revoke all on function public.verify_blog_cron_secret(text) from public, anon, authenticated;
grant execute on function public.verify_blog_cron_secret(text) to service_role;