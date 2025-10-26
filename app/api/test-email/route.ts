import { NextRequest, NextResponse } from 'next/server'
import { EmailService } from '@/lib/email-service'

export async function POST(request: NextRequest) {
  try {
    const { email, firstName, shopName, shopHandle } = await request.json()

    const result = await EmailService.sendTraderConfirmationEmail({
      email: email || 'johnblack0601@gmail.com',
      firstName: firstName || 'John',
      shopName: shopName || 'Test Shop',
      shopHandle: shopHandle || 'test-shop'
    })

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Test email sent successfully!'
      })
    } else {
      console.log('Brevo API error details:', result.error)
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 500 })
    }

  } catch (error: any) {
    console.error('Error sending test email:', error)
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to send test email'
    }, { status: 500 })
  }
}
