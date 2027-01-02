-- Only the server connection may access account, session and game records.
create table public.pip_records (
  key text primary key,
  data jsonb not null,
  version bigint not null default 1
);
alter table public.pip_records enable row level security;
revoke all on public.pip_records from public, anon, authenticated;
