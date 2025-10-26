-- Add missing tables to Supabase

-- User Profiles Table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id uuid references auth.users(id) primary key,
  email text not null,
  name text,
  role text default 'customer' check (role in ('customer', 'vendor', 'admin')),
  stripe_account_id text,
  stripe_onboarded boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Shipping Profiles Table
CREATE TABLE IF NOT EXISTS public.shipping_profiles (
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
CREATE TABLE IF NOT EXISTS public.shop_customizations (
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
CREATE TABLE IF NOT EXISTS public.traders (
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

-- Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_customizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.traders ENABLE ROW LEVEL SECURITY;

-- User Profiles Policies
CREATE POLICY "Users can view their own profile" ON public.user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.user_profiles
  FOR UPDATE USING (auth.uid() = id);

-- Shipping Profiles Policies
CREATE POLICY "Traders can manage their own shipping profiles" ON public.shipping_profiles
  FOR ALL USING (auth.uid() = trader_id);

-- Shop Customizations Policies
CREATE POLICY "Traders can manage their own shop customizations" ON public.shop_customizations
  FOR ALL USING (auth.uid() = trader_id);

-- Traders Policies
CREATE POLICY "Users can view their own trader profile" ON public.traders
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own trader profile" ON public.traders
  FOR UPDATE USING (auth.uid() = id);

-- Function for automatic timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_user_profiles_updated_at 
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shipping_profiles_updated_at 
  BEFORE UPDATE ON public.shipping_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shop_customizations_updated_at 
  BEFORE UPDATE ON public.shop_customizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_traders_updated_at 
  BEFORE UPDATE ON public.traders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


