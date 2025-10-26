# Supabase Setup - Add These to .env.local

Create a `.env.local` file in the root directory with these values:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://fszgrbnmsfbtjktoinaj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_sLiRFlfpFR2uoieOtYb9AQ_Lhi1h8Am
SUPABASE_SERVICE_ROLE_KEY=sb_secret_RYM61QFkSzVJ6VzP3iRbpw_HwA9k9zm

# Firebase (keeping for now during migration)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDW2HznD1a6hF9jgPAR2wBwLv2eqQ9ec2s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=pasture-marketplace1.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=pasture-marketplace1
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=pasture-marketplace1.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=996698094715
NEXT_PUBLIC_FIREBASE_APP_ID=1:996698094715:web:e49f24b70551e6149d36de
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-PZ74M6Q6L4

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_51SLcW9CJMc8fE9bT8gKz8v4iE8gF5Y5pN4k9V6w3x2y1z0
STRIPE_SECRET_KEY=sk_live_51SLcW9CJMc8fE9bTE6M0Q9pL8K2Y5z6qN4w7x3y2z1u0v

# Brevo
BREVO_API_KEY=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

# Other
GEOPIFY_API_KEY=fddf6a3cc7354605b06ffbe0aecaf43b
```

## Next Steps

1. Copy these environment variables into your `.env.local` file
2. Run the database setup SQL in Supabase (I'll create that next)
3. Set up storage buckets for product images


