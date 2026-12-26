-- Run once in a dedicated Supabase project. Only the Edge Function reads these tables.
begin;
create table public.dp_people(
 id uuid primary key references auth.users on delete cascade,
 code text unique not null, name text not null, class_name text not null default '',
 grade smallint not null default 6 check(grade between 6 and 11),
 medium text not null default 'si' check(medium in ('si','en')),
 teacher uuid references public.dp_people(id), enabled boolean not null default true,
 valid_after bigint not null default 0, last_seen timestamptz,
 active_seconds bigint not null default 0);
create table public.dp_attempts(
 student uuid references public.dp_people on delete cascade,
 event_id uuid not null, area text not null, game smallint not null, score numeric(8,3) not null,
 hints smallint not null, practice boolean not null, extra jsonb not null default '{}',
 created_at timestamptz not null default now(), primary key(student,event_id));
create index dp_by_date on public.dp_attempts(student,created_at);
create table public.dp_usage(student uuid references public.dp_people on delete cascade, day date not null, seconds integer not null, primary key(student,day));
alter table public.dp_people enable row level security;
alter table public.dp_attempts enable row level security;
alter table public.dp_usage enable row level security;
create view public.dp_roster with(security_invoker=true) as
select p.id,p.teacher,p.code,p.name,p.class_name,p.grade,p.medium,p.enabled,p.last_seen,p.active_seconds,
 count(a.student)::int attempts,(count(distinct (a.area,a.game)) filter(where a.student is not null and not a.practice))::int completed,
 round(avg(a.score) filter(where not(a.area='place' and a.game=10)),1) average,
 (count(a.student) filter(where a.practice))::int practice_count,
 coalesce(sum(a.hints),0) hints
from public.dp_people p left join public.dp_attempts a on p.id=a.student group by p.id;
create function public.dp_tick(person uuid,elapsed integer) returns void language plpgsql set search_path='' as $$
declare credit integer;
begin
 select least(greatest(elapsed,0),90,greatest(0,floor(extract(epoch from now()-last_seen))::int)) into credit from public.dp_people where id=person for update;
 update public.dp_people set last_seen=now(), active_seconds=active_seconds+credit where id=person;
 insert into public.dp_usage values(person,(now() at time zone 'Asia/Colombo')::date,credit)
 on conflict(student,day) do update set seconds=public.dp_usage.seconds+excluded.seconds;
end $$;
revoke all on public.dp_people,public.dp_attempts,public.dp_usage,public.dp_roster from public,anon,authenticated;
grant all on public.dp_people,public.dp_attempts,public.dp_usage,public.dp_roster to service_role;
revoke all on function public.dp_tick(uuid,integer) from public,anon,authenticated;
grant execute on function public.dp_tick(uuid,integer) to service_role;
commit;