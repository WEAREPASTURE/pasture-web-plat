import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    nodeEnv: process.env.NODE_ENV,
    stripeTestMode: process.env.STRIPE_TEST_MODE,
    hasSecretKeyTest: !!process.env.STRIPE_SECRET_KEY_TEST,
    hasSecretKey: !!process.env.STRIPE_SECRET_KEY,
    hasWebhookSecretTest: !!process.env.STRIPE_WEBHOOK_SECRET_TEST,
    hasWebhookSecret: !!process.env.STRIPE_WEBHOOK_SECRET,
    hasConnectClientIdTest: !!process.env.STRIPE_CONNECT_CLIENT_ID_TEST,
    hasConnectClientId: !!process.env.STRIPE_CONNECT_CLIENT_ID,
    hasPublishableKeyTest: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_TEST,
    hasPublishableKey: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    // Show first few characters of keys (safely)
    secretKeyPreview: process.env.STRIPE_SECRET_KEY_TEST?.substring(0, 10) || process.env.STRIPE_SECRET_KEY?.substring(0, 10) || 'Not found',
    publishableKeyPreview: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_TEST?.substring(0, 10) || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.substring(0, 10) || 'Not found',
  })
}

