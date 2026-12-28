-- NUME STUDIO Global DTC Storefront Schema (Strict RLS + Zero-Leak PII Policies)

create table if not exists public.nume_products (
  slug text primary key,
  product_id text not null unique,
  name text not null,
  batch_code text not null default 'FOUNDING BATCH #01',
  batch_reserved integer not null default 0 check (batch_reserved >= 0),
  batch_total integer not null default 200 check (batch_total > 0),
  price_us numeric(10,2) not null,
  price_uk numeric(10,2) not null,
  price_au numeric(10,2) not null,
  price_eu numeric(10,2) not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.nume_archive_items (
  id text primary key,
  archive_code text not null unique,
  product_slug text not null references public.nume_products(slug) on delete cascade,
  eu_size integer not null,
  price_us numeric(10,2) not null,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  updated_at timestamptz not null default now()
);

create table if not exists public.nume_checkout_orders (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  mode text not null,
  market text not null check (market in ('US', 'UK', 'AU', 'EU')),
  currency text not null,
  subtotal numeric(10,2) not null check (subtotal > 0),
  klarna_installment numeric(10,2) not null,
  express_method text not null default 'stripe',
  ddp_summary text not null,
  items jsonb not null,
  status text not null default 'pending_payment',
  created_at timestamptz not null default now()
);

create table if not exists public.nume_wholesale_applications (
  id uuid primary key default gen_random_uuid(),
  application_id text not null unique,
  store_name text not null,
  contact_name text,
  email text not null,
  city_country text not null,
  store_type text,
  website_or_ig text,
  pack_tier text not null,
  silhouettes text[] not null default '{}',
  notes text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.nume_newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  locale text not null default 'en' check (locale in ('en', 'zh')),
  market text not null default 'US' check (market in ('US', 'UK', 'AU', 'EU')),
  source text not null default 'footer',
  created_at timestamptz not null default now()
);

create index if not exists idx_nume_orders_created_at on public.nume_checkout_orders (created_at desc);
create index if not exists idx_nume_orders_market on public.nume_checkout_orders (market);
create index if not exists idx_nume_wholesale_created_at on public.nume_wholesale_applications (created_at desc);
create index if not exists idx_nume_archive_slug on public.nume_archive_items (product_slug);

alter table public.nume_products enable row level security;
alter table public.nume_archive_items enable row level security;
alter table public.nume_checkout_orders enable row level security;
alter table public.nume_wholesale_applications enable row level security;
alter table public.nume_newsletter_subscribers enable row level security;

grant select on public.nume_products to anon, authenticated;
grant select on public.nume_archive_items to anon, authenticated;
grant insert on public.nume_checkout_orders to anon, authenticated;
grant insert on public.nume_wholesale_applications to anon, authenticated;
grant insert on public.nume_newsletter_subscribers to anon, authenticated;

create policy "Public can view nume products"
  on public.nume_products for select
  to anon, authenticated
  using (true);

create policy "Public can view nume archive items"
  on public.nume_archive_items for select
  to anon, authenticated
  using (true);

create policy "Public can submit validated checkout orders"
  on public.nume_checkout_orders for insert
  to anon, authenticated
  with check (
    subtotal > 0
    and jsonb_typeof(items) = 'array'
    and jsonb_array_length(items) > 0
    and market in ('US', 'UK', 'AU', 'EU')
  );

create policy "Public can submit validated wholesale applications"
  on public.nume_wholesale_applications for insert
  to anon, authenticated
  with check (
    char_length(trim(store_name)) > 0
    and char_length(trim(city_country)) > 0
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );

create policy "Public can subscribe to nume newsletter"
  on public.nume_newsletter_subscribers for insert
  to anon, authenticated
  with check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and locale in ('en', 'zh')
    and market in ('US', 'UK', 'AU', 'EU')
  );

insert into public.nume_products (slug, product_id, name, batch_code, batch_reserved, batch_total, price_us, price_uk, price_au, price_eu)
values
  ('gat-nume', 'nume-01-gat', '01 / GAT Nume', 'FOUNDING BATCH #01', 164, 200, 175.00, 134.00, 265.00, 165.00),
  ('nogi-low', 'nume-02-nogi', '02 / Nogi Low', 'FOUNDING BATCH #01', 148, 200, 175.00, 134.00, 265.00, 165.00),
  ('atelier-derby', 'nume-03-derby', '03 / Atelier Derby', 'FOUNDING BATCH #01', 121, 150, 185.00, 134.00, 279.00, 175.00)
on conflict (slug) do nothing;

insert into public.nume_archive_items (id, archive_code, product_slug, eu_size, price_us, status)
values
  ('arch-01', 'ARC-014', 'gat-nume', 42, 95.00, 'available'),
  ('arch-02', 'ARC-019', 'nogi-low', 41, 95.00, 'available'),
  ('arch-03', 'ARC-023', 'gat-nume', 43, 95.00, 'available'),
  ('arch-04', 'ARC-027', 'atelier-derby', 40, 95.00, 'available')
on conflict (id) do nothing;
