import { NextRequest, NextResponse } from 'next/server'
import { getAllTraders, updateTrader } from '@/lib/supabase/traders'
import { getUserProfile, updateUserRole } from '@/lib/supabase/user-profiles'
import { createSupabaseAdmin } from '@/lib/supabase-admin'

export async function POST(request: NextRequest) {
  try {
    console.log('Link Stripe Account API called')
    const { email, stripeAccountId } = await request.json()
    console.log('Request data:', { email, stripeAccountId })

    if (!email || !stripeAccountId) {
      console.log('Missing required fields')
      return NextResponse.json(
        { success: false, error: 'Email and Stripe Account ID are required' },
        { status: 400 }
      )
    }

    // Find trader by email
    console.log('Searching for trader with email:', email)
    const traders = await getAllTraders()
    const trader = traders.find(t => t.email === email)
    
    console.log('Query snapshot size:', traders.length)
    if (!trader) {
      console.log('No trader found with email:', email)
      return NextResponse.json(
        { success: false, error: `No trader found with email: ${email}` },
        { status: 404 }
      )
    }

    console.log('Found trader:', trader.first_name, trader.last_name)
    
    // Update trader record with Stripe account ID
    console.log('Updating trader record with Stripe account ID:', stripeAccountId)
    await updateTrader(trader.id!, {
      stripe_account_id: stripeAccountId,
      stripe_verification_status: 'pending',
      status: 'approved'
    })
    console.log('Trader record updated successfully')

    // Also update the user profile with the Stripe account ID
    console.log('Updating user profile with Stripe account ID:', stripeAccountId)
    const userProfile = await getUserProfile(email)
    if (userProfile) {
      const supabase = createSupabaseAdmin()
      await supabase
        .from('user_profiles')
        .update({ stripe_account_id: stripeAccountId })
        .eq('email', email)
      console.log('User profile updated successfully')
    }
    
    return NextResponse.json({
      success: true,
      message: 'Stripe account linked successfully',
      trader: {
        id: trader.id,
        name: `${trader.first_name} ${trader.last_name}`,
        email: trader.email,
        shopName: trader.shop_name,
        stripeAccountId: stripeAccountId
      }
    })

  } catch (error: any) {
    console.error('Error linking Stripe account:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Unknown error' },
      { status: 500 }
    )
  }
}
