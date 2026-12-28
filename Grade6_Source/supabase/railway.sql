-- Railway Adventure. Run once in Supabase SQL Editor after classroom setup.
begin;
create table if not exists public.dp_rail_results (
 student uuid not null references public.dp_people(id) on delete cascade,
 attempt uuid not null, created_at timestamptz not null default now(),
 body jsonb not null check (octet_length(body::text)<=20000),
 primary key(student,attempt)
);
alter table public.dp_rail_results enable row level security;
revoke all on public.dp_rail_results from anon,authenticated,public;
create or replace function public.rail_results(pupil uuid default null,payload jsonb default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); target uuid:=coalesce(pupil,auth.uid()); k integer; n integer; wins integer; stamp bigint;
begin
 if not exists(select 1 from public.dp_people p where p.id=u and p.enabled and coalesce(p.valid_after,0)<= (auth.jwt()->>'iat')::bigint)
 then raise exception 'Sign in required'; end if;
 if target<>u and not exists(select 1 from public.dp_people where id=target and teacher=u)
 then raise exception 'Not your student'; end if;
 if payload is null then
 return coalesce((select jsonb_agg(body order by created_at) from public.dp_rail_results where student=target),'[]'::jsonb);
 end if;
 if target<>u or not exists(select 1 from public.dp_people where id=u and teacher is not null) then raise exception 'Student only'; end if;
 k:=(payload->>'k')::integer;
 n:=case when k=36 then 20 else 5 end;
 if k is null or k not between 1 and 36 or jsonb_array_length(payload->'rows') is distinct from n
 or jsonb_typeof(payload->'practice') is distinct from 'boolean' or jsonb_typeof(payload->'seed') is distinct from 'number'
 or exists(select from jsonb_array_elements(payload->'rows') x where jsonb_typeof(x->'given') is distinct from 'array' or jsonb_typeof(x->'answer') is distinct from 'array' or jsonb_typeof(x->'ok') is distinct from 'boolean')
 then raise exception 'Invalid railway result'; end if;
 select count(*) into wins from jsonb_array_elements(payload->'rows') x where x->'ok'='true'::jsonb;
 stamp:=(extract(epoch from now())*1000)::bigint;
 insert into public.dp_rail_results(student,attempt,body) values (u,(payload->>'id')::uuid,
 jsonb_build_object('k',k,'at',stamp,'id',payload->>'id','seed',(payload->>'seed')::integer,'score',wins*100/n,'rows',payload->'rows','practice',payload->'practice','seconds',greatest(0,least((payload->>'seconds')::int,86400))))
 on conflict do nothing;
 return '[]'::jsonb;
end $$;
revoke all on function public.rail_results(uuid,jsonb) from public,anon;
grant execute on function public.rail_results(uuid,jsonb) to authenticated;
commit;