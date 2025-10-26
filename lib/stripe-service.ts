import Stripe from 'stripe'
import { stripeConfig, getStripeApiVersion, isStripeTestMode } from './stripe-config'

// Initialize Stripe with the appropriate key based on environment
let stripe: Stripe | null = null

try {
  if (stripeConfig.secretKey) {
    stripe = new Stripe(stripeConfig.secretKey, {
      apiVersion: getStripeApiVersion(),
    })
    console.log(`Stripe initialized successfully in ${isStripeTestMode() ? 'TEST' : 'LIVE'} mode`)
  } else {
    console.error('Stripe secret key not found in environment variables')
  }
} catch (error) {
  console.error('Failed to initialize Stripe:', error)
}

// Helper function to format UK phone numbers for Stripe
function formatPhoneForStripe(phone: string): string {
  if (!phone) return ''
  
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '')
  
  // If it starts with 0, replace with +44
  if (digits.startsWith('0')) {
    return '+44' + digits.substring(1)
  }
  
  // If it already starts with 44, add the +
  if (digits.startsWith('44')) {
    return '+' + digits
  }
  
  // Default: assume it's a UK number and add +44
  return '+44' + digits
}

export interface StripeAccountData {
  email: string
  firstName: string
  lastName: string
  phone: string
  dateOfBirth: string
  address: string
  postcode: string
  businessType: string
  country: string
  websiteUrl?: string
}

export class StripeService {
  /**
   * Create a connected account for a trader
   * This follows the fully embedded Connect integration pattern
   */
  static async createConnectedAccount(data: StripeAccountData): Promise<{
    success: boolean
    accountId?: string
    accountSessionId?: string
    error?: string
  }> {
    try {
      console.log('Stripe service called with data:', { 
        email: data.email, 
        firstName: data.firstName, 
        lastName: data.lastName,
        hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
        stripeKeyLength: process.env.STRIPE_SECRET_KEY?.length || 0
      })
      
      if (!stripe) {
        console.error('Stripe not initialized. STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? 'Present' : 'Missing')
        return {
          success: false,
          error: 'Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.'
        }
      }
      // Parse date of birth (DD/MM/YYYY format)
      const dobParts = data.dateOfBirth.split('/')
      if (dobParts.length !== 3) {
        return {
          success: false,
          error: 'Invalid date of birth format. Expected DD/MM/YYYY'
        }
      }
      
      const day = parseInt(dobParts[0])
      const month = parseInt(dobParts[1])
      const year = parseInt(dobParts[2])
      
      // Validate date components
      if (isNaN(day) || isNaN(month) || isNaN(year) || 
          day < 1 || day > 31 || month < 1 || month > 12 || year < 1900) {
        return {
          success: false,
          error: 'Invalid date of birth values'
        }
      }

      // Create connected account with FULL data for proper onboarding
      let account
      try {
        console.log('Creating Stripe account with FULL data for proper onboarding')
        
        // Parse address properly - split into components
        const addressParts = data.address.split(',')
        const line1 = addressParts[0]?.trim() || data.address
        const line2 = addressParts[1]?.trim() || ''
        const city = addressParts[addressParts.length - 2]?.trim() || ''
        const postalCode = data.postcode || ''
        
        console.log('Parsed address:', { line1, line2, city, postalCode })
        
        account = await stripe.accounts.create({
          type: 'express',
          country: data.country || 'GB',
          email: data.email,
          business_type: data.businessType === 'Sole trader' ? 'individual' : 'company',
          
          // Individual information - ALL data upfront
          individual: {
            first_name: data.firstName,
            last_name: data.lastName,
            email: data.email,
            phone: formatPhoneForStripe(data.phone || ''),
            dob: {
              day,
              month,
              year
            },
            address: {
              line1: line1,
              line2: line2,
              city: city,
              postal_code: postalCode,
              country: data.country || 'GB'
            }
          },
          
          // Business information if applicable
          business_profile: {
            url: data.websiteUrl || '',
            mcc: '5999' // General retail
          }
        })
        
        console.log('Stripe account created with FULL data:', account.id)
        
      } catch (error: any) {
        console.error('Stripe account creation error:', error)
        console.error('Error stack:', error.stack)
        return {
          success: false,
          error: `Stripe account creation failed: ${error.message || 'Unknown error'}`
        }
      }

      // ✅ CREATE ACCOUNT SESSION for embedded components
      let accountSession
      try {
        console.log('Creating Account Session for embedded components...')
        
        accountSession = await stripe.accountSessions.create({
          account: account.id,
          components: {
            account_onboarding: { enabled: true }
          }
        })
        
        console.log('Account Session created:', accountSession.client_secret)
        
      } catch (error: any) {
        console.error('Account Session creation error:', error)
        // Don't fail the whole process if Account Session fails
        console.log('Continuing without Account Session...')
      }

      return {
        success: true,
        accountId: account.id,
        accountSessionId: accountSession?.client_secret
      }

    } catch (error: any) {
      console.error('Error creating Stripe connected account:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Create an Account Session for embedded components
   * This allows the connected account to access embedded components
   */
  static async createAccountSession(accountId: string): Promise<{
    success: boolean
    sessionId?: string
    error?: string
  }> {
    try {
      if (!stripe) {
        return {
          success: false,
          error: 'Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.'
        }
      }
      const accountSession = await stripe.accountSessions.create({
        account: accountId,
        components: {
          account_onboarding: { enabled: true }
        }
      })

      return {
        success: true,
        sessionId: accountSession.client_secret
      }

    } catch (error: any) {
      console.error('Error creating account session:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Update account with additional information
   * This can be used to prefill information before onboarding
   */
  static async updateAccount(accountId: string, data: Partial<StripeAccountData>): Promise<{
    success: boolean
    error?: string
  }> {
    try {
      if (!stripe) {
        return {
          success: false,
          error: 'Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.'
        }
      }
      await stripe.accounts.update(accountId, {
        individual: {
          first_name: data.firstName,
          last_name: data.lastName,
          email: data.email,
          phone: formatPhoneForStripe(data.phone || ''),
          address: {
            line1: data.address,
            postal_code: data.postcode,
            country: data.country || 'GB'
          }
        }
      })

      return { success: true }

    } catch (error: any) {
      console.error('Error updating Stripe account:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Get account requirements
   * This helps determine what information is needed for onboarding
   */
  static async getAccountRequirements(accountId: string): Promise<{
    success: boolean
    requirements?: any
    error?: string
  }> {
    try {
      if (!stripe) {
        return {
          success: false,
          error: 'Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.'
        }
      }
      const account = await stripe.accounts.retrieve(accountId)
      
      return {
        success: true,
        requirements: account.requirements
      }

    } catch (error: any) {
      console.error('Error getting account requirements:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Create a Checkout Session for direct charges
   * This allows customers to pay directly to the connected account
   */
  static async createCheckoutSession(
    accountId: string,
    priceId: string,
    successUrl: string,
    cancelUrl: string,
    applicationFeeAmount?: number
  ): Promise<{
    success: boolean
    sessionId?: string
    url?: string
    error?: string
  }> {
    try {
      if (!stripe) {
        return {
          success: false,
          error: 'Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.'
        }
      }
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [
          {
            price: priceId,
            quantity: 1
          }
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        payment_intent_data: applicationFeeAmount ? {
          application_fee_amount: applicationFeeAmount
        } : undefined
      }, {
        stripeAccount: accountId // This makes it a direct charge
      })

      return {
        success: true,
        sessionId: session.id,
        url: session.url || undefined
      }

    } catch (error: any) {
      console.error('Error creating checkout session:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}
