import { NextRequest, NextResponse } from 'next/server'
import { StripeService } from '@/lib/stripe-service'
import { updateTrader } from '@/lib/supabase/traders'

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
  
  // If it's already in international format, return as is
  if (digits.startsWith('44')) {
    return '+' + digits
  }
  
  // Default: assume it's a UK number and add +44
  return '+44' + digits
}

export async function POST(request: NextRequest) {
  try {
    console.log('Create Stripe account API called')
    console.log('Environment check:', {
      hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
      stripeKeyPrefix: process.env.STRIPE_SECRET_KEY?.substring(0, 10) || 'Not found'
    })
    
    const { traderId, email, firstName, lastName, phone, businessType, dateOfBirth, address, postcode, websiteUrl } = await request.json()

    if (!traderId || !email || !firstName || !lastName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Format phone number for Stripe (UK numbers need +44 format)
    const formattedPhone = formatPhoneForStripe(phone || '')
    
    // Create Stripe Connect account
    const stripeResult = await StripeService.createConnectedAccount({
      email,
      firstName,
      lastName,
      phone: formattedPhone,
      dateOfBirth: dateOfBirth || '1990-01-01', // Default if not provided
      address: address || 'Address not provided',
      postcode: postcode || 'SW1A 1AA', // Default if not provided
      businessType: businessType || 'individual',
      country: 'GB',
      websiteUrl: websiteUrl || ''
    })

    if (!stripeResult.success) {
      return NextResponse.json(
        { success: false, error: stripeResult.error },
        { status: 500 }
      )
    }

    // Update trader record with Stripe account ID
    await updateTrader(traderId, {
      stripe_account_id: stripeResult.accountId,
      stripe_verification_status: 'pending'
    })

    return NextResponse.json({
      success: true,
      message: 'Stripe Connect account created successfully',
      accountId: stripeResult.accountId
    })
  } catch (error: any) {
    console.error('Error creating Stripe account:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
