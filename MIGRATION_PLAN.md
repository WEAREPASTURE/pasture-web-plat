# Complete Migration from Firebase to Supabase

## Overview
This document outlines the complete migration from Firebase (Auth + Firestore + Storage) to Supabase (Auth + PostgreSQL + Storage).

## What Needs to Change

### 1. Authentication (`contexts/AuthContext.tsx`)
- Replace `firebase/auth` with Supabase Auth
- Use `supabase.auth.signInWithPassword()`
- Use `supabase.auth.signOut()`
- Use `supabase.auth.onAuthStateChange()`
- Replace Firestore profile fetching with Supabase `user_profiles` table

### 2. Database Operations
All files in `lib/firestore/` need to be replaced:
- `lib/firestore/products.ts` → `lib/supabase/products.ts`
- `lib/firestore/orders.ts` → `lib/supabase/orders.ts`
- `lib/firestore/shipping-profiles.ts` → `lib/supabase/shipping-profiles.ts`
- `lib/firestore/shop-customization.ts` → `lib/supabase/shop-customization.ts`

### 3. Storage Operations (`lib/storage.ts`)
- Replace Firebase Storage with Supabase Storage
- Use `supabase.storage.from('product-images')`

### 4. Environment Variables
Already added to `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### 5. Supabase Setup Required
- ✅ Tables created (user_profiles, products, orders, shipping_profiles, shop_customizations, traders)
- ⏳ Storage bucket created (`product-images`)
- ⏳ Row Level Security policies set up
- ⏳ Auth enabled

## Migration Steps

### Step 1: Update AuthContext
- Replace Firebase imports with Supabase
- Update all auth methods
- Update profile fetching from `user_profiles` table

### Step 2: Create Supabase Service Functions
- Products CRUD
- Orders CRUD
- Shipping profiles CRUD
- Shop customization CRUD
- Storage uploads

### Step 3: Update All Components
- Replace imports from `lib/firestore/*` to `lib/supabase/*`
- Replace Firebase Storage with Supabase Storage
- Update all query methods

### Step 4: Test
- Authentication flow
- Product creation/editing
- Order management
- Storage uploads

## Next Actions
1. Create Supabase auth context
2. Create Supabase product service
3. Create Supabase storage service
4. Update all components


