-- Pasture Marketplace Database Schema for Supabase

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- User Profiles Table (extends auth.users)
create table public.user_profiles (
  id uuid references auth.users(id) primary key,
  email text not null,
  name text,
  role text default 'customer' check (role in ('customer', 'vendor', 'admin')),
  stripe_account_id text,
  stripe_onboarded boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Products Table
create table public.products (
  id uuid default gen_random_uuid() primary key,
  trader_id uuid references auth.users(id) not null,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  category text,
  stock integer default 0,
  sku text,
  status text default 'draft' check (status in ('draft', 'active', 'inactive')),
  tags text[],
  shipping_class text,
  weight decimal(10, 2),
  dimensions jsonb,
  image_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Orders Table
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  order_number text unique not null,
  customer_email text not null,
  customer_name text,
  shipping_address jsonb not null,
  billing_address jsonb,
  status text default 'pending' check (status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  total_amount decimal(10, 2) not null,
  shipping_cost decimal(10, 2) default 0,
  items jsonb not null,
  vendor_orders jsonb,
  stripe_payment_intent_id text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Shipping Profiles Table
create table public.shipping_profiles (
  id uuid default gen_random_uuid() primary key,
  trader_id uuid references auth.users(id) not null,
  name text not null,
  base_cost decimal(10, 2) not null default 0,
  cost_per_item decimal(10, 2) not null default 0,
  free_shipping_threshold decimal(10, 2),
  estimated_days integer not null,
  regions text[] not null default array[]::text[],
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Shop Customizations Table
create table public.shop_customizations (
  id uuid default gen_random_uuid() primary key,
  trader_id uuid references auth.users(id) unique not null,
  settings jsonb not null,
  blocks jsonb not null,
  published_settings jsonb,
  published_blocks jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Traders Table (extended trader information)
create table public.traders (
  id uuid references auth.users(id) primary key,
  business_name text,
  shop_handle text unique,
  phone text,
  address jsonb,
  average_dispatch_time text,
  agreed_to_data_sharing boolean default false,
  stripe_verification_status text,
  application_status text default 'pending' check (application_status in ('pending', 'approved', 'rejected')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
alter table public.user_profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.shipping_profiles enable row level security;
alter table public.shop_customizations enable row level security;
alter table public.traders enable row level security;

-- User Profiles Policies
create policy "Users can view their own profile" on public.user_profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on public.user_profiles
  for update using (auth.uid() = id);

-- Products Policies
create policy "Anyone can view active products" on public.products
  for select using (status = 'active');

create policy "Traders can manage their own products" on public.products
  for all using (auth.uid() = trader_id);

-- Orders Policies
create policy "Users can view their own orders" on public.orders
  for select using (auth.uid()::text = any(select jsonb_array_elements_text((items->'items')::jsonb->>0))->>'traderId'::text) 
  or customer_email = (select email from auth.users where id = auth.uid()));

create policy "Admins can view all orders" on public.orders
  for select using (
    exists (
      select 1 from public.user_profiles 
      where id = auth.uid() and role = 'admin'
    )
  );

-- Shipping Profiles Policies
create policy "Traders can manage their own shipping profiles" on public.shipping_profiles
  for all using (auth.uid() = trader_id);

-- Shop Customizations Policies
create policy "Traders can manage their own shop customizations" on public.shop_customizations
  for all using (auth.uid() = trader_id);

-- Traders Policies
create policy "Users can view their own trader profile" on public.traders
  for select using (auth.uid() = id);

create policy "Users can update their own trader profile" on public.traders
  for update using (auth.uid() = id);

-- Functions for automatic timestamps
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
create trigger update_user_profiles_updated_at before update on public.user_profiles
  for each row execute function update_updated_at_column();

create trigger update_products_updated_at before update on public.products
  for each row execute function update_updated_at_column();

create trigger update_orders_updated_at before update on public.orders
  for each row execute function update_updated_at_column();

create trigger update_shipping_profiles_updated_at before update on public.shipping_profiles
  for each row execute function update_updated_at_column();

create trigger update_shop_customizations_updated_at before update on public.shop_customizations
  for each row execute function update_updated_at_column();

create trigger update_traders_updated_at before update on public.traders
  for each row execute function update_updated_at_column();


