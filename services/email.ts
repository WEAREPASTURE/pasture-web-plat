import { EmailTemplate, EmailData } from "@/types/email"

export class EmailService {
  private static instance: EmailService;
  private baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
  
  private constructor() {}
  
  public static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  public async sendEmail(template: EmailTemplate, data: EmailData): Promise<boolean> {
    try {
      console.log('[EmailService] Starting to send email:', { template, data: 'email' in data ? { email: data.email } : 'unknown' });
      
      // Extract email from the appropriate field based on data type
      let recipientEmail: string;
      if ('email' in data) {
        recipientEmail = data.email;
      } else if ('trader' in data && data.trader && 'email' in data.trader) {
        recipientEmail = data.trader.email;
      } else if ('recipient' in data && 'email' in data.recipient) {
        recipientEmail = data.recipient.email;
      } else if ('customer' in data && 'email' in data.customer) {
        recipientEmail = data.customer.email;
      } else {
        throw new Error('No recipient email found in email data');
      }
      
      // Generate email content
      const emailContent = await this.generateEmailContent(template, data);
      
      const response = await fetch(`${this.baseUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: recipientEmail,
          subject: this.getSubject(template),
          html: emailContent,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('[EmailService] API response error:', errorData);
        throw new Error(`Failed to send email: ${response.status} ${response.statusText}`);
      }

      console.log('[EmailService] Email sent successfully');
      return true;
    } catch (error) {
      console.error('[EmailService] Error sending email:', error);
      throw new Error(`Failed to send email: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private getSubject(template: EmailTemplate): string {
    const subjectMap: Record<EmailTemplate, string> = {
      'TICKET_PURCHASE_CONFIRMATION': 'Ticket Purchase Confirmation',
      'TRADER_APPLICATION_RECEIVED': 'Application Received - Pasture',
      'TRADER_ACCOUNT_CREATED': 'Welcome to Pasture',
      'TRADER_APPLICATION_REJECTED': 'Application Status Update - Pasture',
      'TRADER_APPLICATION_WAITLISTED': 'Application Waitlisted - Pasture',
      'BANK_TRANSFER_INSTRUCTIONS': 'Bank Transfer Instructions',
      'PAYMENT_RECEIVED': 'Payment Received',
      'PAYMENT_FAILED': 'Payment Failed',
      'EVENT_APPLICATION_APPROVED': 'Your Event Application Has Been Approved',
      'EVENT_APPLICATION_WAITLISTED': 'Your Event Application Status Update - Waitlisted',
      'EVENT_APPLICATION_REJECTED': 'Your Event Application Status Update',
      'INSURANCE_EXPIRY_NOTIFICATION': 'Insurance Expiry Notice',
      'PASSWORD_RESET': 'Reset Your Password',
      'EVENT_CANCELLATION': 'Event Cancellation Notice',
      'EVENT_RESCHEDULED': 'Event Rescheduled Notice',
      'EVENT_REMINDER': 'Event Reminder',
      'CONTACT_FORM_CONFIRMATION': 'Thank You for Contacting Us',
      'NEWSLETTER_SUBSCRIPTION': 'Welcome to Our Newsletter',
      'CUSTOMER_ACCOUNT_CREATED': 'Welcome to Pasture',
      'CUSTOMER_ORDER_RECEIPT': 'Order Confirmation',
      'ADMIN_EVENT_SUMMARY': 'Event Summary Report',
      'INSURANCE_DOCUMENT_APPROVED': 'Insurance Document Approved',
      'INSURANCE_DOCUMENT_REJECTED': 'Insurance Document Review Update',
      'EVENT_FEEDBACK_REQUEST': 'Share Your Event Experience',
      'WELCOME': 'Welcome to Pasture',
      'EVENT_CONFIRMATION': 'Event Registration Confirmation',
      'CONTACT_RESPONSE': "We've Received Your Message",
      'PASSWORD_CHANGED': 'Password Changed',
      'EMAIL_VERIFICATION': 'Verify Your Email - Pasture',
      'CRAFT_MOOKET_APPLICATION_RECEIVED': 'Application Received - Pasture',
      'ADMIN_CRAFT_MOOKET_APPLICATION': 'New Application - Pasture',
      'APPLICATION_STATUS_UPDATE': 'Your Application Status Has Been Updated - Pasture',
      'application-status-approved': 'Great News! Your Application Has Been Approved! 🎉',
      'application-status-rejected': 'Application Status Update – Thank You for Applying',
      'application-status-waitlisted': 'You\'re On Our Waitlist! 🌱'
    };
    return subjectMap[template] || 'Pasture Marketplace';
  }

  private async generateEmailContent(template: EmailTemplate, data: EmailData): Promise<string> {
    try {
      console.log('[EmailService] Generating email content for template:', template);
      
      // Create a simple HTML template based on the template type
      const baseTemplate = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${this.getSubject(template)}</title>
            <style>
              body {
                margin: 0;
                padding: 0;
                font-family: system-ui, -apple-system, sans-serif;
                background-color: #f0f9f0;
              }
              .wrapper {
                background-color: #f0f9f0;
                padding: 20px;
                text-align: center;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: white;
                border-radius: 24px;
                padding: 40px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              }
              .logo {
                width: 150px;
                margin: 0 auto 20px;
                display: block;
              }
              .footer {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 2px solid rgba(34, 197, 94, 0.3);
                text-align: center;
                color: #6b7280;
                font-size: 14px;
              }
              .button {
                display: inline-block;
                background-color: #22c55e;
                color: white;
                padding: 12px 24px;
                text-decoration: none;
                border-radius: 8px;
                margin: 20px 0;
              }
            </style>
          </head>
          <body>
            <div class="wrapper">
              <div class="container">
                <img src="${process.env.NEXT_PUBLIC_BASE_URL}/favicon.svg" alt="Pasture" class="logo">
                ${this.getTemplateContent(template, data)}
                <div class="footer">
                  <p style="margin: 5px 0;">Pasture Marketplace</p>
                  <p style="margin: 5px 0;">Contact us at: hello@pasture.com</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `;
      
      return baseTemplate;
    } catch (error) {
      console.error('[EmailService] Error generating email content:', error);
      // Return a very basic fallback if everything else fails
      return `
        <html>
          <body>
            <h1>${this.getSubject(template)}</h1>
            <p>Thank you for using Pasture Marketplace.</p>
            <p>This is an automated notification.</p>
          </body>
        </html>
      `;
    }
  }

  private getTemplateContent(template: EmailTemplate, data: EmailData): string {
    switch (template) {
      case 'WELCOME':
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">Welcome to Pasture! 🌱</h1>
          <p>Thank you for joining our marketplace community. We're excited to have you here!</p>
          <p>You can now browse events, connect with traders, and discover amazing local products.</p>
        `;
      
      case 'TRADER_APPLICATION_RECEIVED':
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">Application Received! 🎉</h1>
          <p>Thank you for your interest in joining Pasture as a trader.</p>
          <p>We've received your application and will review it within 5-7 business days.</p>
          <p>You'll receive an email with our decision soon.</p>
        `;
      
      case 'TRADER_ACCOUNT_CREATED':
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">Welcome to the Pasture Community! 🌱</h1>
          <p>Congratulations! Your trader account has been approved.</p>
          <p>You can now start creating events and connecting with customers.</p>
          <a href="${this.baseUrl}/trader" class="button">Access Your Dashboard</a>
        `;
      
      case 'EVENT_APPLICATION_APPROVED':
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">Application Approved! ✅</h1>
          <p>Great news! Your event application has been approved.</p>
          <p>You can now start promoting your event and accepting applications.</p>
        `;
      
      case 'PASSWORD_RESET':
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">Password Reset</h1>
          <p>You requested a password reset for your Pasture account.</p>
          <p>Click the link below to reset your password:</p>
          <a href="${this.baseUrl}/auth/reset-password" class="button">Reset Password</a>
          <p><small>This link will expire in 24 hours.</small></p>
        `;
      
      default:
        return `
          <h1 style="color: #22c55e; font-size: 28px; margin-bottom: 20px;">${this.getSubject(template)}</h1>
          <p>Thank you for using Pasture Marketplace.</p>
          <p>This is an automated notification from our system.</p>
        `;
    }
  }
}

export const emailService = EmailService.getInstance();