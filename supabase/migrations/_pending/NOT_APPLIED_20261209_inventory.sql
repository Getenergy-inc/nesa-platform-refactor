-- NOT APPLIED. Read-only inventory for an authorised isolated instance.
-- Omit cron command bodies, the vault, configuration values and row data.
select n.nspname as schema, c.relname as object, c.relkind, c.relrowsecurity
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relname ~ '(vote|ballot|agc|ticket|order|product|payment|transact|wallet|ledger|settlement|donat|pledge|referral|stat|count|stage|notification)'
  and c.relkind in ('r', 'p', 'v', 'm', 'f')
order by c.relname;

select schemaname, tablename, policyname, permissive, roles, cmd
from pg_policies
where schemaname in ('public', 'storage')
  and (schemaname = 'storage' or tablename ~ '(vote|ballot|agc|ticket|order|product|payment|transact|wallet|ledger|settlement|donat|pledge|referral|stat|count|stage|notification)')
order by schemaname, tablename, policyname;

select event_object_schema, event_object_table, trigger_name, event_manipulation
from information_schema.triggers
where event_object_schema = 'public'
order by event_object_table, trigger_name;

select id, public from storage.buckets order by id;
-- If pg_cron is installed, separately inventory cron.job jobid, jobname, schedule
-- and active only. Review any command details inside approved private tooling.
