-- Sabna Gym — Supabase schema + seed data
-- Run in the Supabase SQL editor.

-- ---------- Tables ----------
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price decimal(10,2) not null,
  compare_at_price decimal(10,2),
  category_id uuid references categories(id),
  images text[] default '{}',
  in_stock boolean default true,
  stock_count integer default 0,
  rating decimal(2,1) default 0,
  review_count integer default 0,
  features text[] default '{}',
  specs jsonb default '{}',
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  status text default 'pending',
  total_amount decimal(10,2) not null,
  shipping_amount decimal(10,2) default 0,
  shipping_address jsonb,
  stripe_session_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  quantity integer not null,
  price_at_purchase decimal(10,2) not null,
  created_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

-- ---------- RLS ----------
alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table newsletter_subscribers enable row level security;

create policy "Anyone can subscribe" on newsletter_subscribers
  for insert with check (true);

create policy "Public read categories" on categories for select using (true);
create policy "Public read products" on products for select using (true);

create policy "Users view own orders" on orders
  for select using (auth.uid() = user_id);
create policy "Users insert own orders" on orders
  for insert with check (auth.uid() = user_id);

create policy "Users view own order items" on order_items
  for select using (
    exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid())
  );

-- ---------- Seed categories ----------
insert into categories (name, slug) values
  ('Dumbbells', 'dumbbells'),
  ('Racks & Storage', 'racks-storage'),
  ('Benches', 'benches'),
  ('Cardio', 'cardio'),
  ('Weights & Bars', 'weights-bars')
on conflict (slug) do nothing;

-- ---------- Seed products ----------
insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select 'Rubber Hex Dumbbell Pair', 'rubber-hex-dumbbell-pair',
  'Commercial-grade rubber hex dumbbells, sold as a matched pair.',
  17.99, 25.00, c.id, array['/products/rubber-hex-dumbbell.webp'], true, 240, 4.8, 132,
  array['Virgin rubber heads', 'Knurled chrome handle', 'Hexagonal shape', '1kg-50kg']
from categories c where c.slug = 'dumbbells'
on conflict (slug) do nothing;

insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select '3-Tier Hex Dumbbell Rack', '3-tier-hex-dumbbell-rack',
  'Heavy-duty 3-tier rack for a full commercial dumbbell set.',
  549.99, 629.00, c.id, array['/products/3-tier-dumbbell-rack.webp'], true, 18, 4.9, 47,
  array['Welded steel frame', 'Angled saddles', 'Holds 5-30kg set', 'Powder-coated']
from categories c where c.slug = 'racks-storage'
on conflict (slug) do nothing;

insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select 'Vertical Dumbbell Rack', 'vertical-dumbbell-rack',
  'Compact vertical rack for studios and home gyms.',
  249.99, 299.00, c.id, array['/products/vertical-dumbbell-rack.webp'], true, 26, 4.7, 38,
  array['Space-saving', 'Tiered saddles', 'Stable base', '2.5-15kg sets']
from categories c where c.slug = 'racks-storage'
on conflict (slug) do nothing;

insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select 'Dumbbell Storage Rack', 'dumbbell-storage-rack',
  'Robust two-tier dumbbell storage rack.',
  449.99, 519.00, c.id, array['/products/dumbbell-storage-rack.webp'], true, 12, 4.8, 29,
  array['Two-tier design', 'Reinforced base', 'Fits mixed sizes', 'Commercial-grade']
from categories c where c.slug = 'racks-storage'
on conflict (slug) do nothing;

insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select 'Adjustable Weight Bench', 'adjustable-weight-bench',
  'Fully adjustable weight bench for serious pressing.',
  189.99, 239.00, c.id, array['/products/adjustable-weight-bench.jpg'], true, 34, 4.9, 84,
  array['7 incline positions', 'Anti-slip padding', 'Steel frame', 'Folding design']
from categories c where c.slug = 'benches'
on conflict (slug) do nothing;

insert into products (name, slug, description, price, compare_at_price, category_id, images, in_stock, stock_count, rating, review_count, features)
select 'Commercial Cardio Machine', 'commercial-cardio-machine',
  'Quiet, smooth commercial cardio machine built for continuous use.',
  1199.00, 1399.00, c.id, array['/products/cardio-equipment-row.jpg'], false, 0, 4.6, 21,
  array['Continuous-duty motor', 'Cushioned deck', 'Programmable modes', 'Quiet operation']
from categories c where c.slug = 'cardio'
on conflict (slug) do nothing;
