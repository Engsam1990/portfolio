create schema if not exists private;

create table if not exists private.cron_config (
  key text primary key,
  value text not null
);

-- No grants to anon/authenticated/service_role: only postgres (cron) and
-- the service-role key (edge function, bypasses RLS) can read this.
alter table private.cron_config enable row level security;

insert into private.cron_config (key, value)
values ('blog_cron_secret', encode(gen_random_bytes(32), 'hex'))
on conflict (key) do nothing;