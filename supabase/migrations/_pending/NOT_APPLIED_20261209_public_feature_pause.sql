-- NOT APPLIED. Review DB-HANDOFF.md, capture access baselines and obtain written approval.
-- Assumes the named relations already exist and RLS is active.
-- This draft leaves service-role reconciliation and private jury ballots available.
begin;

create policy "2026 pause public vote inserts"
  on public.votes as restrictive for insert to anon, authenticated
  with check (false);

create policy "2026 pause public vote reads"
  on public.votes as restrictive for select to anon
  using (false);

create policy "2026 pause public counter reads"
  on public.site_stats as restrictive for select to anon, authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- No blanket block on donations or pledges. The separate Support Fund remains
-- under its own controls. Verify deployed payment/order entry points separately.
-- Public merchandise insertion controls are staged in
-- 20261209000000_pause_public_merchandise.sql.

commit;
