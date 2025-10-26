import { NextRequest, NextResponse } from 'next/server'
import { getAllTraders } from '@/lib/supabase/traders'
import { createSupabaseAdmin } from '@/lib/supabase-admin'

export async function POST(request: NextRequest) {
  try {
    const { email, role } = await request.json()

    if (!email || !role) {
      return NextResponse.json(
        { success: false, error: 'Email and role are required' },
        { status: 400 }
      )
    }

    if (!['admin', 'vendor', 'customer'].includes(role)) {
      return NextResponse.json(
        { success: false, error: 'Role must be admin, vendor, or customer' },
        { status: 400 }
      )
    }

    const supabase = createSupabaseAdmin()
    
    // Get trader data if they exist in the traders collection
    const traders = await getAllTraders()
    const traderData = traders.find(t => t.email === email)

    // Update or create user profile
    const { data: existingProfile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('email', email)
      .single()

    const userData: any = {
      email: email,
      role: role
    }

    if (traderData) {
      userData.display_name = `${traderData.first_name} ${traderData.last_name}`
      userData.business_name = traderData.shop_name
      userData.contact_name = `${traderData.first_name} ${traderData.last_name}`
    } else {
      const name = email.split('@')[0]
      userData.display_name = name
      userData.business_name = ''
      userData.contact_name = name
    }

    if (existingProfile) {
      await supabase
        .from('user_profiles')
        .update(userData)
        .eq('email', email)
    } else {
      await supabase
        .from('user_profiles')
        .insert(userData)
    }

    return NextResponse.json({
      success: true,
      message: `User role updated successfully to ${role}`,
      user: {
        email: email,
        role: role,
        name: userData.display_name
      }
    })

  } catch (error: any) {
    console.error('Error updating user role:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Unknown error' },
      { status: 500 }
    )
  }
}
