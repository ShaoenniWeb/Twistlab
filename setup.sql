-- Run in the Supabase SQL Editor before enabling config.js.
begin;
create table if not exists public.twistlab_v12 (
 owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
 item text not null check(length(item) between 1 and 180),
 payload jsonb,
 rev bigint generated always as identity,
 primary key(owner,item)
);
create index if not exists twistlab_changes on public.twistlab_v12(owner,rev);
alter table public.twistlab_v12 enable row level security;
revoke all on public.twistlab_v12 from anon,authenticated;
grant select on public.twistlab_v12 to authenticated;
drop policy if exists own_data on public.twistlab_v12;
create policy own_data on public.twistlab_v12 for select to authenticated using ((select auth.uid())=owner);
-- Serialize batches per account. Tombstones propagate deletions to offline devices.
create or replace function public.twistlab_push(batch jsonb) returns void
language plpgsql security definer set search_path='' as $$
declare who uuid:=auth.uid(); rowdata jsonb;
begin
 if who is null or jsonb_typeof(batch)<>'array' or jsonb_array_length(batch)>100 then raise exception 'invalid request'; end if;
 perform pg_advisory_xact_lock(hashtextextended(who::text,0));
 for rowdata in select value from jsonb_array_elements(batch) loop
  if (rowdata->>'item') !~ '^(s:|d:|g:|p:|m:)' or pg_column_size(rowdata)>1500000 then raise exception 'invalid item'; end if;
  insert into public.twistlab_v12(owner,item,payload)
   values(who,rowdata->>'item',nullif(rowdata->'payload','null'::jsonb))
   on conflict(owner,item) do update set payload=excluded.payload,rev=default;
 end loop;
end $$;
create or replace function public.twistlab_usage() returns jsonb
language sql security invoker set search_path='' as $$
 select jsonb_build_object('total',pg_database_size(current_database()),'bytes',coalesce(sum(pg_column_size(t)),0),
 'poses',count(*) filter(where item like 'p:%' and payload is not null),
 'solves',count(*) filter(where item like 's:%' and payload is not null))
 from public.twistlab_v12 t where owner=auth.uid();
$$;
revoke all on function public.twistlab_push(jsonb),public.twistlab_usage() from public,anon;
grant execute on function public.twistlab_push(jsonb),public.twistlab_usage() to authenticated;
commit;
