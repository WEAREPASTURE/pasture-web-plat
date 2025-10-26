// Brevo API integration using fetch
const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email'

export interface EmailData {
  to: string
  subject: string
  htmlContent: string
  textContent?: string
  from?: {
    email: string
    name: string
  }
}

export class EmailService {
  static async sendEmail(data: EmailData): Promise<{
    success: boolean
    messageId?: string
    error?: string
  }> {
    try {
      if (!process.env.BREVO_API_KEY) {
        return {
          success: false,
          error: 'Brevo API key not configured'
        }
      }

      const emailPayload = {
        sender: data.from || {
          email: 'noreply@wearepasture.co.uk',
          name: 'Pasture Marketplace'
        },
        to: [{ email: data.to }],
        subject: data.subject,
        htmlContent: data.htmlContent,
        textContent: data.textContent
      }

      const response = await fetch(BREVO_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': process.env.BREVO_API_KEY
        },
        body: JSON.stringify(emailPayload)
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Brevo API Error Response:', errorData)
        console.error('Response Status:', response.status)
        console.error('Response Headers:', response.headers)
        throw new Error(errorData.message || errorData.error || 'Failed to send email')
      }

      const result = await response.json()
      
      return {
        success: true,
        messageId: result.messageId
      }

    } catch (error: any) {
      console.error('Error sending email via Brevo:', error)
      return {
        success: false,
        error: error.message || 'Failed to send email'
      }
    }
  }

  static async sendTraderConfirmationEmail(data: {
    email: string
    firstName: string
    shopName: string
    shopHandle: string
  }): Promise<{
    success: boolean
    error?: string
  }> {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Pasture!</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .button { background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          .highlight { background: #f0f9ff; padding: 20px; border-left: 4px solid #10b981; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Welcome to Pasture!</h1>
            <p>You're almost famous!</p>
          </div>
          
          <div class="content">
            <h2>Hi ${data.firstName},</h2>
            
            <p>Wow, you're almost famous! We're just putting the finishing touches on your store and it will be ready soon!</p>
            
            <div class="highlight">
              <h3>📝 Your Shop Details:</h3>
              <p><strong>Shop Name:</strong> ${data.shopName}</p>
              <p><strong>Shop Handle:</strong> @${data.shopHandle}</p>
            </div>
            
            <h3>⏰ What happens next?</h3>
            <ul>
              <li><strong>Processing time:</strong> We're on average processing signups within 4 working hours</li>
              <li><strong>Email confirmation:</strong> You'll receive updates via email</li>
              <li><strong>Stripe verification:</strong> Look out for an email or text from Stripe to verify your identity</li>
            </ul>
            
            <h3>🛍️ While you wait...</h3>
            <p>Start gathering photos and descriptions for your first listings. Your store will be ready before you know it!</p>
            
            <div style="text-align: center;">
              <a href="https://www.wearepasture.co.uk" class="button">Visit Pasture</a>
            </div>
            
            <p>Questions? We're here to help! Just reply to this email.</p>
            
            <p>Best regards,<br>The Pasture Team</p>
          </div>
          
          <div class="footer">
            <p>© 2024 Pasture Marketplace. All rights reserved.</p>
            <p>This email was sent to ${data.email}</p>
          </div>
        </div>
      </body>
      </html>
    `

    const textContent = `
      Welcome to Pasture!
      
      Hi ${data.firstName},
      
      Wow, you're almost famous! We're just putting the finishing touches on your store and it will be ready soon!
      
      Your Shop Details:
      - Shop Name: ${data.shopName}
      - Shop Handle: @${data.shopHandle}
      
      What happens next?
      - Processing time: We're on average processing signups within 4 working hours
      - Email confirmation: You'll receive updates via email
      - Stripe verification: Look out for an email or text from Stripe to verify your identity
      
      While you wait...
      Start gathering photos and descriptions for your first listings. Your store will be ready before you know it!
      
      Visit Pasture: https://www.wearepasture.co.uk
      
      Questions? We're here to help! Just reply to this email.
      
      Best regards,
      The Pasture Team
      
      © 2024 Pasture Marketplace. All rights reserved.
    `

    return await this.sendEmail({
      to: data.email,
      subject: "Wow, you're almost famous! Your Pasture store is being prepared",
      htmlContent,
      textContent
    })
  }

  static async sendAdminNotificationEmail(data: {
    traderName: string
    shopName: string
    shopHandle: string
    email: string
  }): Promise<{
    success: boolean
    error?: string
  }> {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Trader Signup - Pasture Admin</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #dc2626; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .button { background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          .alert { background: #fef2f2; padding: 20px; border-left: 4px solid #dc2626; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚨 New Trader Signup</h1>
            <p>Action Required</p>
          </div>
          
          <div class="content">
            <div class="alert">
              <h3>⚠️ New trader signup requires review</h3>
            </div>
            
            <h2>Trader Details:</h2>
            <ul>
              <li><strong>Name:</strong> ${data.traderName}</li>
              <li><strong>Email:</strong> ${data.email}</li>
              <li><strong>Shop Name:</strong> ${data.shopName}</li>
              <li><strong>Shop Handle:</strong> @${data.shopHandle}</li>
            </ul>
            
            <p>Please review this trader signup in the admin portal and approve or reject their application.</p>
            
            <div style="text-align: center;">
              <a href="https://www.wearepasture.co.uk/admin/traders" class="button">Review Signup</a>
            </div>
            
            <p>This is an automated notification from the Pasture admin system.</p>
          </div>
          
          <div class="footer">
            <p>© 2024 Pasture Marketplace. Admin Notification.</p>
          </div>
        </div>
      </body>
      </html>
    `

    const textContent = `
      New Trader Signup - Pasture Admin
      
      New trader signup requires review
      
      Trader Details:
      - Name: ${data.traderName}
      - Email: ${data.email}
      - Shop Name: ${data.shopName}
      - Shop Handle: @${data.shopHandle}
      
      Please review this trader signup in the admin portal and approve or reject their application.
      
      Review Signup: https://www.wearepasture.co.uk/admin/traders
      
      This is an automated notification from the Pasture admin system.
      
      © 2024 Pasture Marketplace. Admin Notification.
    `

    return await this.sendEmail({
      to: 'admin@wearepasture.co.uk', // You'll need to set this to your admin email
      subject: `New Trader Signup: ${data.shopName} - Review Required`,
      htmlContent,
      textContent
    })
  }

  static async sendOrderConfirmationEmail(data: {
    email: string
    fullName: string
    orderNumber: string
    items: Array<{
      name: string
      quantity: number
      price: number
    }>
    subtotal: number
    shipping: number
    total: number
  }): Promise<{ success: boolean; error?: string }> {
    const itemsHtml = data.items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          <strong>${item.name}</strong> × ${item.quantity}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
          £${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>
    `).join('')

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - Pasture</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f58abf, #e06fa3); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .button { background: #f58abf; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .order-number { background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Thank You For Your Order!</h1>
          </div>
          
          <div class="content">
            <h2>Hi ${data.fullName},</h2>
            
            <p>Thank you for your order! We've received it and you're all set!</p>
            
            <div class="order-number">
              <h3>Your Order Number:</h3>
              <p style="font-size: 24px; font-weight: bold; margin: 10px 0;">#${data.orderNumber}</p>
            </div>
            
            <h3>📦 Order Details:</h3>
            <table>
              <thead>
                <tr>
                  <th style="text-align: left; padding: 10px; border-bottom: 2px solid #f58abf;">Item</th>
                  <th style="text-align: right; padding: 10px; border-bottom: 2px solid #f58abf;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
              <tfoot>
                <tr>
                  <td style="padding: 10px; border-top: 2px solid #eee;"><strong>Subtotal:</strong></td>
                  <td style="padding: 10px; border-top: 2px solid #eee; text-align: right;"><strong>£${data.subtotal.toFixed(2)}</strong></td>
                </tr>
                <tr>
                  <td style="padding: 10px;"><strong>Shipping:</strong></td>
                  <td style="padding: 10px; text-align: right;"><strong>£${data.shipping.toFixed(2)}</strong></td>
                </tr>
                <tr style="background: #f8f9fa;">
                  <td style="padding: 15px; font-size: 18px;"><strong>Total:</strong></td>
                  <td style="padding: 15px; text-align: right; font-size: 18px;"><strong>£${data.total.toFixed(2)}</strong></td>
                </tr>
              </tfoot>
            </table>
            
            <h3>📬 What Happens Next?</h3>
            <ul>
              <li>You'll receive a confirmation email with your order details</li>
              <li>Each vendor will prepare and ship your items separately</li>
              <li>You'll be notified when each item ships</li>
            </ul>
            
            <p>We appreciate your order and look forward to serving you again!</p>
            
            <p>Best regards,<br>The Pasture Team</p>
          </div>
          
          <div class="footer">
            <p>© 2024 Pasture Marketplace. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `

    return await this.sendEmail({
      to: data.email,
      subject: `Order Confirmation #${data.orderNumber} - Pasture`,
      htmlContent
    })
  }

  static async sendApprovalEmail(data: {
    email: string
    firstName: string
    shopName: string
    shopHandle: string
  }): Promise<{ success: boolean; error?: string }> {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Congratulations! You're Approved!</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { text-align: center; background: #f8f9fa; padding: 30px; border-radius: 10px; margin-bottom: 30px; }
          .header h1 { color: #28a745; margin: 0; }
          .content { background: white; padding: 30px; border-radius: 10px; }
          .highlight { background: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .button { display: inline-block; background: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .cta { text-align: center; margin: 30px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Congratulations! You're Approved!</h1>
            <p>Your application has been accepted!</p>
          </div>
          
          <div class="content">
            <h2>Hi ${data.firstName},</h2>
            
            <p>Fantastic news! Your application to sell on Pasture has been approved! 🎊</p>
            
            <div class="highlight">
              <h3>📝 Your Shop Details:</h3>
              <p><strong>Shop Name:</strong> ${data.shopName}</p>
              <p><strong>Shop Handle:</strong> @${data.shopHandle}</p>
            </div>
            
            <h3>🚀 Next Steps:</h3>
            <ol>
              <li><strong>Complete your setup:</strong> Click the button below to finalize your account</li>
              <li><strong>Add banking details:</strong> Set up your payment account to receive payouts</li>
              <li><strong>Create your first products:</strong> Start building your store</li>
              <li><strong>Customize your shop:</strong> Make it uniquely yours</li>
            </ol>
            
            <div class="cta">
              <a href="https://www.wearepasture.co.uk/trader/onboarding" class="button">
                Complete Your Setup
              </a>
            </div>
            
            <p>We're excited to have you join the Pasture community! If you have any questions, just reply to this email.</p>
            
            <p>Best regards,<br>The Pasture Team</p>
          </div>
        </div>
      </body>
      </html>
    `

    return await this.sendEmail({
      to: data.email,
      subject: '🎉 Congratulations! You\'re Approved to Sell on Pasture!',
      htmlContent: htmlContent,
      from: {
        email: 'hello@wearepasture.co.uk',
        name: 'Pasture Team'
      }
    })
  }
}
