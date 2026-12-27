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
-- Check the columns the classroom function uses without reading student records.
do $verify$
begin
 perform completed, teacher, class_name, enabled from public.dp_roster limit 0;
 perform student, teacher, body from public.dp_encouragement limit 0;
 if not exists (select 1 from pg_class where oid='public.dp_encouragement'::regclass and relrowsecurity)
    or has_any_column_privilege('anon','public.dp_encouragement','select,insert,update')
    or has_any_column_privilege('authenticated','public.dp_encouragement','select,insert,update')
    or has_table_privilege('anon','public.dp_encouragement','delete')
    or has_table_privilege('authenticated','public.dp_encouragement','delete')
 then raise exception 'Check classroom note permissions'; end if;
end;
$verify$;
commit;
select 'Classroom community setup passed' as result;
