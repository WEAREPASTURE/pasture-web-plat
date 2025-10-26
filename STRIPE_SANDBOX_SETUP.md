# 🚀 Stripe Sandbox Setup Guide

## Step 1: Create Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# Firebase Configuration (keep existing)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDW2HznD1a6hF9jgPAR2wBwLv2eqQ9ec2s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=pasture-marketplace1.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=pasture-marketplace1
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=pasture-marketplace1.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=996698094715
NEXT_PUBLIC_FIREBASE_APP_ID=1:996698094715:web:e49f24b70551e6149d36de
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-PZ74M6Q6L4

# Firebase Admin (for server-side operations)
FIREBASE_PROJECT_ID=pasture-marketplace1
FIREBASE_CLIENT_EMAIL=your-service-account-email@pasture-marketplace1.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"

# Stripe Configuration (TEST MODE)
STRIPE_SECRET_KEY=sk_test_your_test_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_test_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_test_webhook_secret_here

# Stripe Connect (TEST MODE)
STRIPE_CONNECT_CLIENT_ID=ca_test_your_connect_client_id_here

# Email Configuration (Brevo)
BREVO_API_KEY=your_brevo_api_key_here
BREVO_SENDER_EMAIL=noreply@wearepasture.co.uk
BREVO_SENDER_NAME=Pasture Marketplace

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_RETURN_URL=http://localhost:3000/trader/account
NEXT_PUBLIC_STRIPE_REFRESH_URL=http://localhost:3000/trader/account
```

## Step 2: Get Stripe Test Keys

1. **Go to Stripe Dashboard**: https://dashboard.stripe.com/test/apikeys
2. **Copy Test Keys**:
   - `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `Secret key` → `STRIPE_SECRET_KEY`

## Step 3: Set Up Stripe Connect

1. **Go to Connect Settings**: https://dashboard.stripe.com/test/settings/connect
2. **Enable Connect**: Turn on Stripe Connect
3. **Get Client ID**: Copy the `Client ID` → `STRIPE_CONNECT_CLIENT_ID`
4. **Set Redirect URLs**:
   - Return URL: `http://localhost:3000/trader/account`
   - Refresh URL: `http://localhost:3000/trader/account`

## Step 4: Set Up Stripe Issuing (Test Mode)

1. **Go to Issuing**: https://dashboard.stripe.com/test/issuing
2. **Enable Issuing**: Turn on Stripe Issuing
3. **Create Test Card Program**: Set up a test card program
4. **Note**: Issuing is only available in US, UK, and EEA

## Step 5: Set Up Webhooks (Test Mode)

1. **Go to Webhooks**: https://dashboard.stripe.com/test/webhooks
2. **Add Endpoint**: `http://localhost:3000/api/stripe/webhooks`
3. **Select Events**:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `account.updated`
   - `issuing.cardholder.created`
   - `issuing.card.created`
4. **Copy Webhook Secret**: `whsec_...` → `STRIPE_WEBHOOK_SECRET`

## Step 6: Test Cards

Use these test card numbers for testing:

### Successful Payments
- `4242424242424242` - Visa
- `5555555555554444` - Mastercard
- `378282246310005` - American Express

### Declined Payments
- `4000000000000002` - Card declined
- `4000000000009995` - Insufficient funds
- `4000000000009987` - Lost card

### 3D Secure
- `4000002500003155` - Requires authentication
- `4000002760003184` - Authentication required

## Step 7: Test the Integration

1. **Start Development Server**:
   ```bash
   npm run dev
   ```

2. **Test Payment Flow**:
   - Go to `/shop`
   - Add items to cart
   - Go to checkout
   - Use test card numbers
   - Complete payment

3. **Test Stripe Connect**:
   - Go to `/trader-signup`
   - Complete trader registration
   - Test Stripe account creation

4. **Test Stripe Issuing**:
   - Go to `/trader/card/apply`
   - Submit card application
   - Test card creation flow

## Step 8: Switch to Live Mode

When ready for production:

1. **Get Live Keys**: https://dashboard.stripe.com/apikeys
2. **Update Environment Variables**:
   - Change `sk_test_` to `sk_live_`
   - Change `pk_test_` to `pk_live_`
   - Change `ca_test_` to `ca_live_`
3. **Update Webhook Endpoint**: Point to production URL
4. **Test with Real Cards**: Use real card numbers (small amounts)

## Testing Checklist

- [ ] Test payment processing
- [ ] Test Stripe Connect onboarding
- [ ] Test webhook events
- [ ] Test Stripe Issuing (if available)
- [ ] Test error handling
- [ ] Test mobile responsiveness
- [ ] Test different card types
- [ ] Test declined payments
- [ ] Test 3D Secure authentication

## Common Issues

1. **CORS Errors**: Make sure webhook endpoint is accessible
2. **Webhook Failures**: Check webhook secret and endpoint URL
3. **Connect Issues**: Verify redirect URLs match exactly
4. **Issuing Issues**: Ensure you're in supported region (UK/US/EEA)

## Next Steps

1. Set up the environment variables
2. Test the payment flow
3. Test Stripe Connect
4. Test Stripe Issuing
5. Switch to live mode when ready

## Support

- Stripe Documentation: https://stripe.com/docs
- Stripe Test Mode: https://stripe.com/docs/testing
- Stripe Connect: https://stripe.com/docs/connect
- Stripe Issuing: https://stripe.com/docs/issuing

