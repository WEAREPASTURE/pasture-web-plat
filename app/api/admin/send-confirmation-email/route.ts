import { NextRequest, NextResponse } from 'next/server'
import { EmailService } from '@/lib/email-service'

export async function POST(request: NextRequest) {
  try {
    const { email, firstName, shopName, shopHandle } = await request.json()

    if (!email || !firstName || !shopName || !shopHandle) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send confirmation email
    const result = await EmailService.sendTraderConfirmationEmail({
      email,
      firstName,
      shopName,
      shopHandle
    })

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Confirmation email sent successfully'
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Error sending confirmation email:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}




