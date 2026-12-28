-- Run once in Supabase SQL Editor. Only the signed-in user can read/write their island.
begin;
create table if not exists public.math_islands (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 state jsonb not null check(jsonb_typeof(state)='object' and octet_length(state::text)<=24000),
 version bigint not null default 1
);
alter table public.math_islands enable row level security;
revoke all on public.math_islands from public,anon,authenticated;
grant select,insert,update on public.math_islands to authenticated;
drop policy if exists own_island on public.math_islands;
create policy own_island on public.math_islands for all to authenticated
 using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
create or replace function public.math_island(payload jsonb default null, expected bigint default 0)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare u uuid:=auth.uid(); r public.math_islands;
begin
 if u is null then raise exception 'Sign in required'; end if;
 if payload is null then
 select * into r from public.math_islands where owner_id=u;
 elsif expected=0 then
 insert into public.math_islands(owner_id,state) values(u,payload) on conflict do nothing returning * into r;
 else
 update public.math_islands set state=payload,version=version+1 where owner_id=u and version=expected returning * into r;
 end if;
 if payload is not null and r.owner_id is null then raise exception 'Island changed'; end if;
 return jsonb_build_object('version',coalesce(r.version,0),'state',r.state);
end $$;
revoke all on function public.math_island(jsonb,bigint) from public,anon;
grant execute on function public.math_island(jsonb,bigint) to authenticated;
commit;