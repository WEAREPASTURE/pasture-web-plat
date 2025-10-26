# Migration from Firebase to Supabase

## Why Supabase?
- **Free tier**: 500MB database, 1GB storage, 2GB bandwidth
- **PostgreSQL**: Industry-standard SQL database (much easier than Firestore)
- **Built-in Auth**: User authentication with social logins
- **Storage**: File uploads with automatic CDN
- **Real-time**: Subscribe to database changes
- **Better UX**: Cleaner dashboard, easier to use

## Setup Steps

### 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up (free account)
3. Click "New Project"
4. Choose organization (or create one)
5. Project name: "pasture-marketplace"
6. Database password: (save this!)
7. Region: Choose closest to you
8. Click "Create new project"

### 2. Get Your API Keys

Once project is created:
1. Go to Project Settings (gear icon)
2. Click on "API" in the sidebar
3. Copy these values:
   - **Project URL**: `https://your-project.supabase.co`
   - **anon/public key**: `eyJhbGc...`
   - **service_role key**: `eyJhbGc...` (keep this secret!)

### 3. Set Environment Variables

Add to `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. Database Schema

You'll need to create these tables in Supabase:

#### Users Table
- Already exists in Supabase Auth
- Additional profile data goes in `public.user_profiles`

#### Products Table
```sql
create table products (
  id uuid default gen_random_uuid() primary key,
  trader_id uuid references auth.users(id) not null,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  category text,
  stock integer default 0,
  sku text,
  status text default 'draft',
  tags text[],
  shipping_class text,
  weight decimal(10, 2),
  dimensions jsonb,
  image_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
```

#### Orders Table
```sql
create table orders (
  id uuid default gen_random_uuid() primary key,
  order_number text unique not null,
  customer_email text not null,
  customer_name text,
  shipping_address jsonb not null,
  billing_address jsonb,
  status text default 'pending',
  total_amount decimal(10, 2) not null,
  shipping_cost decimal(10, 2),
  items jsonb not null,
  vendor_orders jsonb,
  stripe_payment_intent_id text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
```

## Migration Benefits

1. **No more Firebase billing issues**
2. **Better query language**: SQL instead of Firestore queries
3. **Relationships**: Proper foreign keys and joins
4. **Better TypeScript support**: Generate types from your schema
5. **Storage buckets**: Easier to manage than Firebase Storage rules

## Next Steps

Would you like me to:
1. Create the Supabase client setup
2. Set up the database schema
3. Create migration scripts for existing data
4. Replace Firebase functions with Supabase equivalents

Let me know when you've created your Supabase project and I'll help you complete the migration!


