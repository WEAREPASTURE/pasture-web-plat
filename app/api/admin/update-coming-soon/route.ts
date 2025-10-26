import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseAdmin } from '@/lib/supabase-admin'

export async function POST(request: NextRequest) {
  try {
    const { enabled } = await request.json()

    if (typeof enabled !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'Enabled parameter must be a boolean' },
        { status: 400 }
      )
    }

    const supabase = createSupabaseAdmin()
    
    // Update the coming soon setting in Supabase
    const { error } = await supabase
      .from('settings')
      .upsert({
        key: 'general',
        coming_soon_enabled: enabled,
        updated_at: new Date().toISOString()
      })

    if (error) {
      console.error('Error updating coming soon setting:', error)
      return NextResponse.json(
        { success: false, error: error.message || 'Database error' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Coming soon mode ${enabled ? 'enabled' : 'disabled'} successfully`,
      comingSoonEnabled: enabled
    })

  } catch (error: any) {
    console.error('Error updating coming soon setting:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Unknown error' },
      { status: 500 }
    )
  }
}
