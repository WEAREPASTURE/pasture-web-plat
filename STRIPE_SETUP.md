# Stripe Connect Integration Setup

This document explains how to set up Stripe Connect for the trader onboarding flow.

## Prerequisites

1. **Stripe Account Setup**
   - Create a Stripe account at https://stripe.com
   - Complete your platform profile and business details
   - Customize your brand settings (business name, icon, brand color)
   - Decide on pricing ownership (platform vs Stripe)

2. **Environment Variables**
   Add these to your `.env.local` file:
   ```
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   ```

## Stripe Connect Configuration

### 1. Platform Settings
- Go to your Stripe Dashboard → Connect → Settings
- Configure your platform profile
- Set up brand customization
- Configure email settings

### 2. Webhook Configuration
- Create a webhook endpoint: `https://yourdomain.com/api/stripe/webhooks`
- Select these events:
  - `account.updated`
  - `capability.updated`
  - `checkout.session.completed`
  - `checkout.session.async_payment_succeeded`
  - `checkout.session.async_payment_failed`
  - `charge.dispute.created`

### 3. Embedded Components URLs
Configure these URLs in your Connect settings:
- **Notification banner**: `https://yourdomain.com/trader/account`
- **Account management**: `https://yourdomain.com/trader/account`
- **Payments**: `https://yourdomain.com/trader/payments`
- **Payouts**: `https://yourdomain.com/trader/payouts`
- **Balances**: `https://yourdomain.com/trader/balances`
- **Documents**: `https://yourdomain.com/trader/documents`

## Implementation Details

### Account Creation
The system creates Express accounts with:
- `controller.stripe_dashboard.type = 'none'` (no Stripe Dashboard access)
- `controller.losses.payments = 'stripe'` (Stripe manages risk)
- `controller.fees.payer = 'account'` (connected account pays fees)
- `controller.requirement_collection = 'stripe'` (Stripe collects requirements)

### Embedded Components
The integration includes:
- **Account Onboarding**: For initial account setup
- **Account Management**: For ongoing account management
- **Notification Banner**: For compliance and risk notifications
- **Documents**: For tax invoices and 1099s

### Payment Processing
- Uses direct charges with application fees
- Connected accounts are responsible for disputes
- Supports multiple payment methods

## Testing

1. **Test Account Creation**
   - Use test mode with test keys
   - Create test connected accounts
   - Verify embedded components work

2. **Test Payment Flow**
   - Use test cards for payments
   - Test various payment scenarios
   - Verify webhook events are received

3. **Test Webhooks**
   - Use Stripe CLI for local testing
   - Verify webhook signature validation
   - Test all event handlers

## Production Deployment

1. **Switch to Live Mode**
   - Update environment variables with live keys
   - Configure production webhook endpoints
   - Test with real accounts

2. **Monitor and Maintain**
   - Monitor webhook delivery
   - Handle failed webhooks
   - Update embedded component URLs as needed

## Support

For Stripe-specific issues:
- Stripe Documentation: https://docs.stripe.com/connect
- Stripe Support: https://support.stripe.com

For implementation questions:
- Check the code comments in `lib/stripe-service.ts`
- Review the webhook handlers in `app/api/stripe/webhooks/route.ts`