import { NextResponse } from 'next/server'
import { getUserProfile } from '@/lib/supabase/user-profiles'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const email = searchParams.get('email')

  if (!email) {
    return NextResponse.json(
      { error: 'Email parameter is required' },
      { status: 400 }
    )
  }

  try {
    const profile = await getUserProfile(email)
    
    if (!profile) {
      return NextResponse.json({
        found: false,
        email: email,
        message: 'User not found'
      })
    }

    return NextResponse.json({
      found: true,
      email: profile.email,
      uid: profile.id,
      role: profile.role || 'customer',
      name: profile.display_name,
      stripeAccountId: profile.stripe_account_id
    })

  } catch (error: any) {
    console.error('Error checking user role:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
