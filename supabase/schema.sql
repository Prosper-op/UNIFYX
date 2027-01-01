-- UNIFYX — Supabase / PostgreSQL schema (production backend equivalent of src/lib/db.ts)
-- Run in the Supabase SQL editor. Row Level Security is ENABLED with NO public policies:
-- all access goes through the Next.js server using the service-role key (server-only env var).
-- Never expose the service-role key or database credentials in frontend code.

create extension if not exists pgcrypto;

create table if not exists enquiries (
  id bigint generated always as identity primary key,
  full_name text not null,
  company text default '',
  email text not null,
  phone text not null,
  location text default '',
  industry text default '',
  service text not null,
  challenge text not null,
  budget text default '',
  contact_method text default 'Email',
  status text default 'New' check (status in ('New','Contacted','In discussion','Proposal sent','Won','Closed')),
  source text default 'website',
  created_at timestamptz default now()
);
create index if not exists enquiries_created_at_idx on enquiries (created_at desc);

create table if not exists projects (
  id bigint generated always as identity primary key,
  slug text unique not null,
  name text not null,
  subtitle text default '',
  industry text default '',
  kind text default 'UNIFYX-built system' check (kind in ('UNIFYX-built system','Demonstration system')),
  problem text default '',
  solution text default '',
  modules jsonb default '[]',
  stack jsonb default '[]',
  outcomes jsonb default '[]',
  accent text default '#22D3EE',
  preview text default 'fuel' check (preview in ('fuel','farm','desk')),
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists pageviews (
  id bigint generated always as identity primary key,
  path text not null,
  referrer text default '',
  user_agent text default '',
  created_at timestamptz default now()
);
create index if not exists pageviews_created_at_idx on pageviews (created_at desc);

alter table enquiries enable row level security;
alter table projects enable row level security;
alter table pageviews enable row level security;
-- Intentionally no permissive policies for anon/authenticated roles.

create or replace function public.unifyx_analytics_summary()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'totalViews', (select count(*) from pageviews),
    'totalEnquiries', (select count(*) from enquiries),
    'newEnquiries', (select count(*) from enquiries where status = 'New'),
    'views7d', (select count(*) from pageviews where created_at >= now() - interval '7 days'),
    'topPages', coalesce((
      select jsonb_agg(jsonb_build_object('path', t.path, 'c', t.c))
      from (select path, count(*) as c from pageviews group by path order by c desc limit 8) t
    ), '[]'::jsonb),
    'byStatus', coalesce((
      select jsonb_agg(jsonb_build_object('status', t.status, 'c', t.c))
      from (select status, count(*) as c from enquiries group by status order by status) t
    ), '[]'::jsonb),
    'byService', coalesce((
      select jsonb_agg(jsonb_build_object('service', t.service, 'c', t.c))
      from (select service, count(*) as c from enquiries group by service order by c desc) t
    ), '[]'::jsonb)
  );
$$;

revoke all on function public.unifyx_analytics_summary() from public, anon, authenticated;
grant execute on function public.unifyx_analytics_summary() to service_role;
