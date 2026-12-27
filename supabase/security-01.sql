-- Security 01. Run the entire file in the project's Supabase SQL Editor.
-- The classroom Edge Function uses service_role. Browser clients use it via HTTPS.
-- No student records or existing policies are changed. Safe to rerun.
begin;
set local lock_timeout = '5s';
alter table public.dp_people enable row level security;
alter table public.dp_attempts enable row level security;
alter table public.dp_usage enable row level security;
revoke all on table public.dp_people, public.dp_attempts, public.dp_usage,
  public.dp_roster from public, anon, authenticated;
grant select, insert, update on public.dp_people, public.dp_attempts, public.dp_usage to service_role;
grant select on public.dp_roster to service_role;

do $checks$
declare
  f regprocedure;
  found_tick boolean := false;
  r text;
  t text;
begin
  for f in select p.oid::regprocedure from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname = 'dp_tick'
      and p.prokind = 'f'
  loop
    found_tick := true;
    execute format('revoke execute on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
    if has_function_privilege('anon', f, 'EXECUTE')
       or has_function_privilege('authenticated', f, 'EXECUTE') then
      raise exception 'Unexpected inherited access to %', f;
    end if;
  end loop;
  if not found_tick then raise exception 'Missing public.dp_tick'; end if;
  foreach r in array array['anon','authenticated'] loop
    foreach t in array array['public.dp_people','public.dp_attempts','public.dp_usage','public.dp_roster'] loop
      if has_any_column_privilege(r,t,'SELECT, INSERT, UPDATE, REFERENCES')
         or has_table_privilege(r,t,'DELETE, TRUNCATE, TRIGGER') then
        raise exception 'Unexpected remaining privileges for % on %', r,t;
      end if;
    end loop;
  end loop;
  if not exists (select 1 from pg_roles where rolname='service_role' and rolbypassrls) then
    raise exception 'Check service_role before enabling RLS';
  end if;
end;
$checks$;
commit;
select 'Security 01 - classroom permission checks passed' as result;
