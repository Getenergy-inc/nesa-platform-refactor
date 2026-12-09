-- NOT APPLIED. Only the release approver may authorise restoring these grants.
-- Roll back only the changes introduced by the matching pause draft.
begin;
drop policy if exists "2026 pause public vote inserts" on public.votes;
drop policy if exists "2026 pause public vote reads" on public.votes;
drop policy if exists "2026 pause public counter reads" on public.site_stats;
commit;
