-- Run once in Supabase SQL Editor before deploying the updated classroom function.
begin;
create table if not exists public.dp_encouragement (
 student uuid primary key references public.dp_people(id) on delete cascade,
 teacher uuid not null references public.dp_people(id) on delete cascade,
 body text not null check (char_length(body) between 1 and 300)
);
alter table public.dp_encouragement enable row level security;
revoke all on public.dp_encouragement from public,anon,authenticated;
grant select,insert,update,delete on public.dp_encouragement to service_role;
commit;
