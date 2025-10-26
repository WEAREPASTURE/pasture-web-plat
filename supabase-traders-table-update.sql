-- Add missing columns to traders table

ALTER TABLE traders 
ADD COLUMN IF NOT EXISTS first_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS last_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS email VARCHAR(255) UNIQUE,
ADD COLUMN IF NOT EXISTS phone VARCHAR(50),
ADD COLUMN IF NOT EXISTS date_of_birth DATE,
ADD COLUMN IF NOT EXISTS postcode VARCHAR(20),
ADD COLUMN IF NOT EXISTS address TEXT,
ADD COLUMN IF NOT EXISTS shop_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS shop_handle VARCHAR(255) UNIQUE,
ADD COLUMN IF NOT EXISTS shop_description TEXT,
ADD COLUMN IF NOT EXISTS product_category VARCHAR(255),
ADD COLUMN IF NOT EXISTS business_type VARCHAR(100),
ADD COLUMN IF NOT EXISTS estimated_monthly_sales VARCHAR(50),
ADD COLUMN IF NOT EXISTS website_url TEXT,
ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'pending_approval',
ADD COLUMN IF NOT EXISTS stripe_account_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS stripe_verification_status VARCHAR(50) DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS admin_reviewed BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS average_dispatch_time VARCHAR(50),
ADD COLUMN IF NOT EXISTS already_sell_online BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS existing_website_url TEXT,
ADD COLUMN IF NOT EXISTS creative_style TEXT,
ADD COLUMN IF NOT EXISTS instagram_handle VARCHAR(255),
ADD COLUMN IF NOT EXISTS twitter_handle VARCHAR(255),
ADD COLUMN IF NOT EXISTS home_address TEXT,
ADD COLUMN IF NOT EXISTS stripe_data_sharing BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS bank_sort_code VARCHAR(20),
ADD COLUMN IF NOT EXISTS bank_account_number VARCHAR(50),
ADD COLUMN IF NOT EXISTS terms_accepted BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_accepted BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS marketing_opt_in BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS age_confirmed BOOLEAN DEFAULT false;

-- Create index on shop_handle for faster lookups
CREATE INDEX IF NOT EXISTS idx_traders_shop_handle ON traders(shop_handle);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_traders_email ON traders(email);

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_traders_user_id ON traders(user_id);

-- Update RLS policies
ALTER TABLE traders ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Traders are viewable by everyone" ON traders;
DROP POLICY IF EXISTS "Traders are insertable by the user" ON traders;
DROP POLICY IF EXISTS "Traders are editable by the user" ON traders;

-- Create new RLS policies
CREATE POLICY "Traders are viewable by everyone" 
ON traders FOR SELECT 
USING (true);

CREATE POLICY "Users can insert their own trader records" 
ON traders FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own trader records" 
ON traders FOR UPDATE 
USING (auth.uid() = user_id);
