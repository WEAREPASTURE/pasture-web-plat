// Stripe Configuration Helper
// Automatically selects test or production keys based on environment

export const getStripeConfig = () => {
  const isDevelopment = process.env.NODE_ENV === 'development'
  const isTestMode = process.env.STRIPE_TEST_MODE === 'true'
  
  // Check if we have test keys available (look for pk_test_ or sk_test_ prefixes)
  const hasTestKeys = process.env.STRIPE_SECRET_KEY_TEST || 
                     process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_TEST ||
                     (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.startsWith('sk_test_')) ||
                     (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.startsWith('pk_test_'))

  // Use test keys if in development, explicitly in test mode, or if test keys are detected
  const useTestKeys = isDevelopment || isTestMode || hasTestKeys

  if (useTestKeys) {
    return {
      secretKey: process.env.STRIPE_SECRET_KEY_TEST || process.env.STRIPE_SECRET_KEY,
      publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_TEST || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET_TEST || process.env.STRIPE_WEBHOOK_SECRET,
      connectClientId: process.env.STRIPE_CONNECT_CLIENT_ID_TEST || process.env.STRIPE_CONNECT_CLIENT_ID,
      mode: 'test' as const
    }
  } else {
    return {
      secretKey: process.env.STRIPE_SECRET_KEY_PROD || process.env.STRIPE_SECRET_KEY,
      publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY_PROD || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET_PROD || process.env.STRIPE_WEBHOOK_SECRET,
      connectClientId: process.env.STRIPE_CONNECT_CLIENT_ID_PROD || process.env.STRIPE_CONNECT_CLIENT_ID,
      mode: 'live' as const
    }
  }
}

export const stripeConfig = getStripeConfig()

// Helper to check if we're in test mode
export const isStripeTestMode = () => {
  return stripeConfig.mode === 'test'
}

// Helper to get the correct API version
export const getStripeApiVersion = (): '2023-10-16' => {
  return '2023-10-16'
}
