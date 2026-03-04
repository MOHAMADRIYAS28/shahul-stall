-- Ensure UUID generation is available
create extension if not exists pgcrypto;

-- Keep updated_at fresh on updates
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql set search_path = public;

-- Products catalog
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  unit text not null default 'kg',
  price numeric(10,2) not null check (price >= 0),
  image_url text,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- User shipping addresses
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'India',
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Customer orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  address_id uuid references public.addresses(id) on delete set null,
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled')
  ),
  payment_status text not null default 'unpaid' check (
    payment_status in ('unpaid', 'paid', 'failed', 'refunded')
  ),
  notes text,
  total_amount numeric(10,2) not null default 0 check (total_amount >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Items in each order (snapshotting product name/price at order time)
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  quantity numeric(10,3) not null check (quantity > 0),
  line_total numeric(10,2) not null check (line_total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helpful indexes
create index idx_products_is_available on public.products(is_available);
create index idx_addresses_user_id on public.addresses(user_id);
create index idx_orders_user_id on public.orders(user_id);
create index idx_orders_status on public.orders(status);
create index idx_orders_created_at on public.orders(created_at desc);
create index idx_order_items_order_id on public.order_items(order_id);
create index idx_order_items_product_id on public.order_items(product_id);

-- Timestamp triggers
create trigger update_products_updated_at
before update on public.products
for each row execute function public.update_updated_at_column();

create trigger update_addresses_updated_at
before update on public.addresses
for each row execute function public.update_updated_at_column();

create trigger update_orders_updated_at
before update on public.orders
for each row execute function public.update_updated_at_column();

create trigger update_order_items_updated_at
before update on public.order_items
for each row execute function public.update_updated_at_column();

-- RLS
alter table public.products enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Products: readable by everyone, managed by service role outside RLS
create policy "Anyone can view products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Addresses: user-owned
create policy "Users can view their own addresses"
  on public.addresses
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own addresses"
  on public.addresses
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own addresses"
  on public.addresses
  for update
  using (auth.uid() = user_id);

create policy "Users can delete their own addresses"
  on public.addresses
  for delete
  using (auth.uid() = user_id);

-- Orders: user-owned
create policy "Users can view their own orders"
  on public.orders
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own orders"
  on public.orders
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own orders"
  on public.orders
  for update
  using (auth.uid() = user_id);

create policy "Users can delete their own orders"
  on public.orders
  for delete
  using (auth.uid() = user_id);

-- Order items: ownership inherited from parent order
create policy "Users can view their own order items"
  on public.order_items
  for select
  using (
    exists (
      select 1
      from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

create policy "Users can insert their own order items"
  on public.order_items
  for insert
  with check (
    exists (
      select 1
      from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

create policy "Users can update their own order items"
  on public.order_items
  for update
  using (
    exists (
      select 1
      from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

create policy "Users can delete their own order items"
  on public.order_items
  for delete
  using (
    exists (
      select 1
      from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );
