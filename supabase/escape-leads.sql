create table if not exists public.escape_leads (
  id bigint generated always as identity primary key,
  request_id text not null unique,
  created_at timestamptz not null default now(),
  payload jsonb not null,
  sheet_synced boolean not null default false
);

alter table public.escape_leads enable row level security;
revoke all on public.escape_leads from anon, authenticated;
grant select, insert, update on public.escape_leads to service_role;
grant usage on sequence public.escape_leads_id_seq to service_role;

create index if not exists escape_leads_pending
  on public.escape_leads (id) where not sheet_synced;
