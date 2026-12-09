-- Keep existing order reads and refunds while public ordering is disabled.
create policy "Public merchandise orders are paused"
  on public.orders as restrictive for insert to anon, authenticated
  with check (false);

create policy "Public merchandise order items are paused"
  on public.order_items as restrictive for insert to anon, authenticated
  with check (false);

create policy "Public merchandise bulk orders are paused"
  on public.bulk_order_leads as restrictive for insert to anon, authenticated
  with check (false);
