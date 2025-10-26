"use strict";(()=>{var e={};e.id=2871,e.ids=[2871],e.modules={30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},13923:(e,t,r)=>{r.r(t),r.d(t,{headerHooks:()=>g,originalPathname:()=>x,patchFetch:()=>f,requestAsyncStorage:()=>u,routeModule:()=>p,serverHooks:()=>c,staticGenerationAsyncStorage:()=>h,staticGenerationBailout:()=>m});var a={};r.r(a),r.d(a,{POST:()=>l});var i=r(95419),o=r(69108),n=r(99678),s=r(78070),d=r(50723);async function l(e){try{let{email:t,firstName:r,shopName:a,shopHandle:i}=await e.json();if(!t||!r||!a||!i)return s.Z.json({success:!1,error:"Missing required fields"},{status:400});let o=await d.j.sendTraderConfirmationEmail({email:t,firstName:r,shopName:a,shopHandle:i});if(o.success)return s.Z.json({success:!0,message:"Confirmation email sent successfully"});return s.Z.json({success:!1,error:o.error},{status:500})}catch(e){return console.error("Error sending confirmation email:",e),s.Z.json({success:!1,error:e.message},{status:500})}}let p=new i.AppRouteRouteModule({definition:{kind:o.x.APP_ROUTE,page:"/api/admin/send-confirmation-email/route",pathname:"/api/admin/send-confirmation-email",filename:"route",bundlePath:"app/api/admin/send-confirmation-email/route"},resolvedPagePath:"C:\\Users\\john\\Desktop\\pasture web plat\\app\\api\\admin\\send-confirmation-email\\route.ts",nextConfigOutput:"standalone",userland:a}),{requestAsyncStorage:u,staticGenerationAsyncStorage:h,serverHooks:c,headerHooks:g,staticGenerationBailout:m}=p,x="/api/admin/send-confirmation-email/route";function f(){return(0,n.patchFetch)({serverHooks:c,staticGenerationAsyncStorage:h})}},50723:(e,t,r)=>{r.d(t,{j:()=>a});class a{static async sendEmail(e){try{if(!process.env.BREVO_API_KEY)return{success:!1,error:"Brevo API key not configured"};let t={sender:e.from||{email:"noreply@wearepasture.co.uk",name:"Pasture Marketplace"},to:[{email:e.to}],subject:e.subject,htmlContent:e.htmlContent,textContent:e.textContent},r=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"Content-Type":"application/json","api-key":process.env.BREVO_API_KEY},body:JSON.stringify(t)});if(!r.ok){let e=await r.json();throw console.error("Brevo API Error Response:",e),console.error("Response Status:",r.status),console.error("Response Headers:",r.headers),Error(e.message||e.error||"Failed to send email")}let a=await r.json();return{success:!0,messageId:a.messageId}}catch(e){return console.error("Error sending email via Brevo:",e),{success:!1,error:e.message||"Failed to send email"}}}static async sendTraderConfirmationEmail(e){let t=`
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
            <h2>Hi ${e.firstName},</h2>
            
            <p>Wow, you're almost famous! We're just putting the finishing touches on your store and it will be ready soon!</p>
            
            <div class="highlight">
              <h3>📝 Your Shop Details:</h3>
              <p><strong>Shop Name:</strong> ${e.shopName}</p>
              <p><strong>Shop Handle:</strong> @${e.shopHandle}</p>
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
            <p>\xa9 2024 Pasture Marketplace. All rights reserved.</p>
            <p>This email was sent to ${e.email}</p>
          </div>
        </div>
      </body>
      </html>
    `,r=`
      Welcome to Pasture!
      
      Hi ${e.firstName},
      
      Wow, you're almost famous! We're just putting the finishing touches on your store and it will be ready soon!
      
      Your Shop Details:
      - Shop Name: ${e.shopName}
      - Shop Handle: @${e.shopHandle}
      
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
      
      \xa9 2024 Pasture Marketplace. All rights reserved.
    `;return await this.sendEmail({to:e.email,subject:"Wow, you're almost famous! Your Pasture store is being prepared",htmlContent:t,textContent:r})}static async sendAdminNotificationEmail(e){let t=`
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
              <li><strong>Name:</strong> ${e.traderName}</li>
              <li><strong>Email:</strong> ${e.email}</li>
              <li><strong>Shop Name:</strong> ${e.shopName}</li>
              <li><strong>Shop Handle:</strong> @${e.shopHandle}</li>
            </ul>
            
            <p>Please review this trader signup in the admin portal and approve or reject their application.</p>
            
            <div style="text-align: center;">
              <a href="https://www.wearepasture.co.uk/admin/traders" class="button">Review Signup</a>
            </div>
            
            <p>This is an automated notification from the Pasture admin system.</p>
          </div>
          
          <div class="footer">
            <p>\xa9 2024 Pasture Marketplace. Admin Notification.</p>
          </div>
        </div>
      </body>
      </html>
    `,r=`
      New Trader Signup - Pasture Admin
      
      New trader signup requires review
      
      Trader Details:
      - Name: ${e.traderName}
      - Email: ${e.email}
      - Shop Name: ${e.shopName}
      - Shop Handle: @${e.shopHandle}
      
      Please review this trader signup in the admin portal and approve or reject their application.
      
      Review Signup: https://www.wearepasture.co.uk/admin/traders
      
      This is an automated notification from the Pasture admin system.
      
      \xa9 2024 Pasture Marketplace. Admin Notification.
    `;return await this.sendEmail({to:"admin@wearepasture.co.uk",subject:`New Trader Signup: ${e.shopName} - Review Required`,htmlContent:t,textContent:r})}static async sendOrderConfirmationEmail(e){let t=e.items.map(e=>`
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          <strong>${e.name}</strong> \xd7 ${e.quantity}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
          \xa3${(e.price*e.quantity).toFixed(2)}
        </td>
      </tr>
    `).join(""),r=`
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
            <h2>Hi ${e.fullName},</h2>
            
            <p>Thank you for your order! We've received it and you're all set!</p>
            
            <div class="order-number">
              <h3>Your Order Number:</h3>
              <p style="font-size: 24px; font-weight: bold; margin: 10px 0;">#${e.orderNumber}</p>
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
                ${t}
              </tbody>
              <tfoot>
                <tr>
                  <td style="padding: 10px; border-top: 2px solid #eee;"><strong>Subtotal:</strong></td>
                  <td style="padding: 10px; border-top: 2px solid #eee; text-align: right;"><strong>\xa3${e.subtotal.toFixed(2)}</strong></td>
                </tr>
                <tr>
                  <td style="padding: 10px;"><strong>Shipping:</strong></td>
                  <td style="padding: 10px; text-align: right;"><strong>\xa3${e.shipping.toFixed(2)}</strong></td>
                </tr>
                <tr style="background: #f8f9fa;">
                  <td style="padding: 15px; font-size: 18px;"><strong>Total:</strong></td>
                  <td style="padding: 15px; text-align: right; font-size: 18px;"><strong>\xa3${e.total.toFixed(2)}</strong></td>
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
            <p>\xa9 2024 Pasture Marketplace. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;return await this.sendEmail({to:e.email,subject:`Order Confirmation #${e.orderNumber} - Pasture`,htmlContent:r})}static async sendApprovalEmail(e){let t=`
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
            <h2>Hi ${e.firstName},</h2>
            
            <p>Fantastic news! Your application to sell on Pasture has been approved! 🎊</p>
            
            <div class="highlight">
              <h3>📝 Your Shop Details:</h3>
              <p><strong>Shop Name:</strong> ${e.shopName}</p>
              <p><strong>Shop Handle:</strong> @${e.shopHandle}</p>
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
    `;return await this.sendEmail({to:e.email,subject:"\uD83C\uDF89 Congratulations! You're Approved to Sell on Pasture!",htmlContent:t,from:{email:"hello@wearepasture.co.uk",name:"Pasture Team"}})}}}};var t=require("../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[1638,6206],()=>r(13923));module.exports=a})();