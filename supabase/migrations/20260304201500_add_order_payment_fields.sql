alter table public.orders
  add column if not exists payment_provider text,
  add column if not exists payment_order_id text,
  add column if not exists payment_id text,
  add column if not exists payment_signature text;

create index if not exists idx_orders_payment_order_id on public.orders(payment_order_id);
