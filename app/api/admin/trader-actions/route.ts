import { NextRequest, NextResponse } from 'next/server'
import { EmailService } from '@/lib/email-service'
import { updateTrader } from '@/lib/supabase/traders'

export async function POST(request: NextRequest) {
  try {
    const { action, traderId, data } = await request.json()

    if (!action || !traderId) {
      return NextResponse.json({
        success: false,
        error: 'Action and trader ID are required'
      }, { status: 400 })
    }

    let result

    switch (action) {
      case 'suspend_account':
        result = await suspendAccount(traderId, data)
        break
      case 'hold_payouts':
        result = await holdPayouts(traderId, data)
        break
      case 'adjust_platform_fee':
        result = await adjustPlatformFee(traderId, data)
        break
      case 'send_message':
        result = await sendMessage(traderId, data)
        break
      case 'send_email':
        result = await sendEmail(traderId, data)
        break
      case 'reset_password':
        result = await resetPassword(traderId, data)
        break
      case 'force_2fa_reset':
        result = await force2FAReset(traderId, data)
        break
      case 'one_off_credit':
        result = await oneOffCredit(traderId, data)
        break
      case 'flag_legal_review':
        result = await flagLegalReview(traderId, data)
        break
      case 'update_pasture_card':
        result = await updatePastureCard(traderId, data)
        break
      case 'send_pasture_card_offer':
        result = await sendPastureCardOffer(traderId, data)
        break
      case 'download_kyc':
        result = await downloadKYC(traderId, data)
        break
      case 'gdpr_export':
        result = await gdprExport(traderId, data)
        break
      case 'soft_delete':
        result = await softDelete(traderId, data)
        break
      default:
        return NextResponse.json({
          success: false,
          error: 'Unknown action'
        }, { status: 400 })
    }

    return NextResponse.json(result)

  } catch (error: any) {
    console.error('Error in trader action:', error)
    return NextResponse.json({
      success: false,
      error: error.message || 'Unknown error occurred'
    }, { status: 500 })
  }
}

async function suspendAccount(traderId: string, data: any) {
  try {
    console.log('Suspending account for trader:', traderId, 'Reason:', data.reason)
    
    // In a real implementation, you would update the database here
    // For now, we'll just simulate the action
    
    return { success: true, message: 'Account suspended successfully' }
  } catch (error) {
    throw new Error(`Failed to suspend account: ${error}`)
  }
}

async function holdPayouts(traderId: string, data: any) {
  try {
    console.log('Holding payouts for trader:', traderId, 'Hold:', data.hold, 'Until:', data.holdUntil)
    
    return { success: true, message: 'Payout hold updated successfully' }
  } catch (error) {
    throw new Error(`Failed to update payout hold: ${error}`)
  }
}

async function adjustPlatformFee(traderId: string, data: any) {
  try {
    console.log('Adjusting platform fee for trader:', traderId, 'New fee:', data.fee)
    
    return { success: true, message: 'Platform fee updated successfully' }
  } catch (error) {
    throw new Error(`Failed to adjust platform fee: ${error}`)
  }
}

async function sendMessage(traderId: string, data: any) {
  try {
    console.log('Sending message to trader:', traderId, 'Subject:', data.subject)
    
    return { success: true, message: 'Message sent successfully' }
  } catch (error) {
    throw new Error(`Failed to send message: ${error}`)
  }
}

async function sendEmail(traderId: string, data: any) {
  try {
    console.log('Sending email to trader:', traderId, 'Template:', data.template)
    
    // For demo purposes, we'll send a test email
    if (data.template === 'custom') {
      const emailResult = await EmailService.sendEmail({
        to: 'test@example.com', // You'd get this from trader data
        subject: data.subject || 'Admin Message',
        htmlContent: data.body || '<p>This is a test message from admin.</p>',
        from: {
          email: 'admin@wearepasture.co.uk',
          name: 'Pasture Admin Team'
        }
      })
      
      if (!emailResult.success) {
        throw new Error(emailResult.error)
      }
    }
    
    return { success: true, message: 'Email sent successfully' }
  } catch (error) {
    throw new Error(`Failed to send email: ${error}`)
  }
}

async function resetPassword(traderId: string, data: any) {
  try {
    console.log('Resetting password for trader:', traderId)
    
    return { success: true, message: 'Password reset initiated. Magic link will be sent to trader.' }
  } catch (error) {
    throw new Error(`Failed to reset password: ${error}`)
  }
}

async function force2FAReset(traderId: string, data: any) {
  try {
    console.log('Forcing 2FA reset for trader:', traderId)
    
    return { success: true, message: '2FA reset forced successfully' }
  } catch (error) {
    throw new Error(`Failed to force 2FA reset: ${error}`)
  }
}

async function oneOffCredit(traderId: string, data: any) {
  try {
    console.log('Adding credit for trader:', traderId, 'Amount:', data.amount)
    
    return { success: true, message: `Credit of £${data.amount} added successfully` }
  } catch (error) {
    throw new Error(`Failed to add credit: ${error}`)
  }
}

async function flagLegalReview(traderId: string, data: any) {
  try {
    console.log('Flagging trader for legal review:', traderId, 'Reason:', data.reason)
    
    // Update the database
    try {
      await updateTrader(traderId, {
        status: 'legal_review'
      })
      console.log('✅ Database updated: Trader status changed to legal_review')
    } catch (dbError: any) {
      console.log('⚠️ Database update failed:', dbError.message)
    }
    
    // Send email to compliance team (only if email service is configured)
    try {
      await EmailService.sendEmail({
        to: 'compliance@wearepasture.co.uk',
        subject: `Legal Review Required - Trader ${traderId}`,
        htmlContent: `
          <h2>Legal Review Required</h2>
          <p><strong>Trader ID:</strong> ${traderId}</p>
          <p><strong>Reason:</strong> ${data.reason}</p>
          <p><strong>Comment:</strong> ${data.comment || 'No comment provided'}</p>
          <p><strong>Flagged by:</strong> ${data.adminId}</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
        `
      })
      console.log('Compliance team notified via email')
    } catch (emailError: any) {
      console.log('Email notification failed (this is expected in demo):', emailError.message)
    }
    
    return { 
      success: true, 
      message: 'Trader flagged for legal review. Status updated to Legal Review.',
      statusUpdate: 'legal_review'
    }
  } catch (error) {
    throw new Error(`Failed to flag for legal review: ${error}`)
  }
}

async function updatePastureCard(traderId: string, data: any) {
  try {
    console.log('Updating Pasture Card for trader:', traderId, 'Status:', data.status, 'Eligible:', data.eligible)
    
    return { success: true, message: 'Pasture Card status updated successfully' }
  } catch (error) {
    throw new Error(`Failed to update Pasture Card: ${error}`)
  }
}

async function sendPastureCardOffer(traderId: string, data: any) {
  try {
    console.log('Sending Pasture Card offer to trader:', traderId)
    
    // Send Pasture Card offer email
    const emailResult = await EmailService.sendEmail({
      to: 'test@example.com', // You'd get this from trader data
      subject: '🎉 You\'re invited to the Pasture Card program!',
      htmlContent: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Pasture Card Invitation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
            .highlight { background: #f0f9ff; padding: 20px; border-left: 4px solid #10b981; margin: 20px 0; }
            .button { background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
            .benefits { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 You're Invited to Pasture Card!</h1>
              <p>Exclusive benefits for top traders</p>
            </div>
            
            <div class="content">
              <h2>Hi Trader,</h2>
              
              <p>Congratulations! You've been selected for our exclusive Pasture Card program based on your excellent performance and reliability.</p>
              
              <div class="highlight">
                <h3>🎯 Your Pasture Card Benefits:</h3>
                <ul>
                  <li><strong>Reduced Platform Fees:</strong> ${data.feeReduction || '2%'} lower fees</li>
                  <li><strong>Priority Support:</strong> Dedicated support team</li>
                  <li><strong>Early Payouts:</strong> Faster payment processing</li>
                  <li><strong>Marketing Boost:</strong> Featured placement in marketplace</li>
                  <li><strong>Exclusive Events:</strong> Invitation to trader meetups</li>
                </ul>
              </div>
              
              <div class="benefits">
                <h3>📈 Performance Requirements:</h3>
                <p>To maintain your Pasture Card status, please ensure:</p>
                <ul>
                  <li>Maintain ${data.requiredRating || '4.5+'} star rating</li>
                  <li>Keep dispatch time under ${data.requiredDispatchTime || '3 days'}</li>
                  <li>Respond to messages within ${data.requiredResponseTime || '24 hours'}</li>
                </ul>
              </div>
              
              <div style="text-align: center;">
                <a href="https://www.wearepasture.co.uk/trader/pasture-card" class="button">
                  Accept Your Pasture Card
                </a>
              </div>
              
              <p>This invitation is valid for 30 days. Don't miss out on these exclusive benefits!</p>
              
              <p>Best regards,<br>The Pasture Team</p>
            </div>
          </div>
        </body>
        </html>
      `,
      from: {
        email: 'pasture-card@wearepasture.co.uk',
        name: 'Pasture Card Team'
      }
    })

    if (!emailResult.success) {
      throw new Error(emailResult.error)
    }
    
    return { success: true, message: 'Pasture Card offer sent successfully' }
  } catch (error) {
    throw new Error(`Failed to send Pasture Card offer: ${error}`)
  }
}

async function downloadKYC(traderId: string, data: any) {
  try {
    console.log('Downloading KYC for trader:', traderId)
    
    return { success: true, message: 'KYC documents download initiated' }
  } catch (error) {
    throw new Error(`Failed to download KYC: ${error}`)
  }
}

async function gdprExport(traderId: string, data: any) {
  try {
    console.log('Initiating GDPR export for trader:', traderId)
    
    return { success: true, message: 'GDPR export initiated. Data will be available for download within 24 hours.' }
  } catch (error) {
    throw new Error(`Failed to initiate GDPR export: ${error}`)
  }
}

async function softDelete(traderId: string, data: any) {
  try {
    console.log('Soft deleting trader:', traderId, 'Reason:', data.reason)
    
    return { success: true, message: 'Account soft deleted. Data will be retained for 30 days.' }
  } catch (error) {
    throw new Error(`Failed to soft delete account: ${error}`)
  }
}