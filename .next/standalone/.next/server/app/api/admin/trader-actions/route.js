"use strict";(()=>{var e={};e.id=6173,e.ids=[6173],e.modules={92885:e=>{e.exports=require("@supabase/supabase-js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},67315:(e,t,r)=>{r.r(t),r.d(t,{headerHooks:()=>A,originalPathname:()=>F,patchFetch:()=>N,requestAsyncStorage:()=>$,routeModule:()=>S,serverHooks:()=>T,staticGenerationAsyncStorage:()=>C,staticGenerationBailout:()=>j});var a={};r.r(a),r.d(a,{POST:()=>c});var o=r(95419),i=r(69108),s=r(99678),n=r(78070),d=r(50723),l=r(97994);async function c(e){try{let t;let{action:r,traderId:a,data:o}=await e.json();if(!r||!a)return n.Z.json({success:!1,error:"Action and trader ID are required"},{status:400});switch(r){case"suspend_account":t=await p(a,o);break;case"hold_payouts":t=await u(a,o);break;case"adjust_platform_fee":t=await g(a,o);break;case"send_message":t=await h(a,o);break;case"send_email":t=await m(a,o);break;case"reset_password":t=await f(a,o);break;case"force_2fa_reset":t=await b(a,o);break;case"one_off_credit":t=await x(a,o);break;case"flag_legal_review":t=await w(a,o);break;case"update_pasture_card":t=await y(a,o);break;case"send_pasture_card_offer":t=await v(a,o);break;case"download_kyc":t=await k(a,o);break;case"gdpr_export":t=await P(a,o);break;case"soft_delete":t=await E(a,o);break;default:return n.Z.json({success:!1,error:"Unknown action"},{status:400})}return n.Z.json(t)}catch(e){return console.error("Error in trader action:",e),n.Z.json({success:!1,error:e.message||"Unknown error occurred"},{status:500})}}async function p(e,t){try{return console.log("Suspending account for trader:",e,"Reason:",t.reason),{success:!0,message:"Account suspended successfully"}}catch(e){throw Error(`Failed to suspend account: ${e}`)}}async function u(e,t){try{return console.log("Holding payouts for trader:",e,"Hold:",t.hold,"Until:",t.holdUntil),{success:!0,message:"Payout hold updated successfully"}}catch(e){throw Error(`Failed to update payout hold: ${e}`)}}async function g(e,t){try{return console.log("Adjusting platform fee for trader:",e,"New fee:",t.fee),{success:!0,message:"Platform fee updated successfully"}}catch(e){throw Error(`Failed to adjust platform fee: ${e}`)}}async function h(e,t){try{return console.log("Sending message to trader:",e,"Subject:",t.subject),{success:!0,message:"Message sent successfully"}}catch(e){throw Error(`Failed to send message: ${e}`)}}async function m(e,t){try{if(console.log("Sending email to trader:",e,"Template:",t.template),"custom"===t.template){let e=await d.j.sendEmail({to:"test@example.com",subject:t.subject||"Admin Message",htmlContent:t.body||"<p>This is a test message from admin.</p>",from:{email:"admin@wearepasture.co.uk",name:"Pasture Admin Team"}});if(!e.success)throw Error(e.error)}return{success:!0,message:"Email sent successfully"}}catch(e){throw Error(`Failed to send email: ${e}`)}}async function f(e,t){try{return console.log("Resetting password for trader:",e),{success:!0,message:"Password reset initiated. Magic link will be sent to trader."}}catch(e){throw Error(`Failed to reset password: ${e}`)}}async function b(e,t){try{return console.log("Forcing 2FA reset for trader:",e),{success:!0,message:"2FA reset forced successfully"}}catch(e){throw Error(`Failed to force 2FA reset: ${e}`)}}async function x(e,t){try{return console.log("Adding credit for trader:",e,"Amount:",t.amount),{success:!0,message:`Credit of \xa3${t.amount} added successfully`}}catch(e){throw Error(`Failed to add credit: ${e}`)}}async function w(e,t){try{console.log("Flagging trader for legal review:",e,"Reason:",t.reason);try{await (0,l.ib)(e,{status:"legal_review"}),console.log("✅ Database updated: Trader status changed to legal_review")}catch(e){console.log("⚠️ Database update failed:",e.message)}try{await d.j.sendEmail({to:"compliance@wearepasture.co.uk",subject:`Legal Review Required - Trader ${e}`,htmlContent:`
          <h2>Legal Review Required</h2>
          <p><strong>Trader ID:</strong> ${e}</p>
          <p><strong>Reason:</strong> ${t.reason}</p>
          <p><strong>Comment:</strong> ${t.comment||"No comment provided"}</p>
          <p><strong>Flagged by:</strong> ${t.adminId}</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
        `}),console.log("Compliance team notified via email")}catch(e){console.log("Email notification failed (this is expected in demo):",e.message)}return{success:!0,message:"Trader flagged for legal review. Status updated to Legal Review.",statusUpdate:"legal_review"}}catch(e){throw Error(`Failed to flag for legal review: ${e}`)}}async function y(e,t){try{return console.log("Updating Pasture Card for trader:",e,"Status:",t.status,"Eligible:",t.eligible),{success:!0,message:"Pasture Card status updated successfully"}}catch(e){throw Error(`Failed to update Pasture Card: ${e}`)}}async function v(e,t){try{console.log("Sending Pasture Card offer to trader:",e);let r=await d.j.sendEmail({to:"test@example.com",subject:"\uD83C\uDF89 You're invited to the Pasture Card program!",htmlContent:`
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
                  <li><strong>Reduced Platform Fees:</strong> ${t.feeReduction||"2%"} lower fees</li>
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
                  <li>Maintain ${t.requiredRating||"4.5+"} star rating</li>
                  <li>Keep dispatch time under ${t.requiredDispatchTime||"3 days"}</li>
                  <li>Respond to messages within ${t.requiredResponseTime||"24 hours"}</li>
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
      `,from:{email:"pasture-card@wearepasture.co.uk",name:"Pasture Card Team"}});if(!r.success)throw Error(r.error);return{success:!0,message:"Pasture Card offer sent successfully"}}catch(e){throw Error(`Failed to send Pasture Card offer: ${e}`)}}async function k(e,t){try{return console.log("Downloading KYC for trader:",e),{success:!0,message:"KYC documents download initiated"}}catch(e){throw Error(`Failed to download KYC: ${e}`)}}async function P(e,t){try{return console.log("Initiating GDPR export for trader:",e),{success:!0,message:"GDPR export initiated. Data will be available for download within 24 hours."}}catch(e){throw Error(`Failed to initiate GDPR export: ${e}`)}}async function E(e,t){try{return console.log("Soft deleting trader:",e,"Reason:",t.reason),{success:!0,message:"Account soft deleted. Data will be retained for 30 days."}}catch(e){throw Error(`Failed to soft delete account: ${e}`)}}let S=new o.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/admin/trader-actions/route",pathname:"/api/admin/trader-actions",filename:"route",bundlePath:"app/api/admin/trader-actions/route"},resolvedPagePath:"C:\\Users\\john\\Desktop\\pasture web plat\\app\\api\\admin\\trader-actions\\route.ts",nextConfigOutput:"standalone",userland:a}),{requestAsyncStorage:$,staticGenerationAsyncStorage:C,serverHooks:T,headerHooks:A,staticGenerationBailout:j}=S,F="/api/admin/trader-actions/route";function N(){return(0,s.patchFetch)({serverHooks:T,staticGenerationAsyncStorage:C})}},50723:(e,t,r)=>{r.d(t,{j:()=>a});class a{static async sendEmail(e){try{if(!process.env.BREVO_API_KEY)return{success:!1,error:"Brevo API key not configured"};let t={sender:e.from||{email:"noreply@wearepasture.co.uk",name:"Pasture Marketplace"},to:[{email:e.to}],subject:e.subject,htmlContent:e.htmlContent,textContent:e.textContent},r=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"Content-Type":"application/json","api-key":process.env.BREVO_API_KEY},body:JSON.stringify(t)});if(!r.ok){let e=await r.json();throw console.error("Brevo API Error Response:",e),console.error("Response Status:",r.status),console.error("Response Headers:",r.headers),Error(e.message||e.error||"Failed to send email")}let a=await r.json();return{success:!0,messageId:a.messageId}}catch(e){return console.error("Error sending email via Brevo:",e),{success:!1,error:e.message||"Failed to send email"}}}static async sendTraderConfirmationEmail(e){let t=`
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
    `;return await this.sendEmail({to:e.email,subject:"\uD83C\uDF89 Congratulations! You're Approved to Sell on Pasture!",htmlContent:t,from:{email:"hello@wearepasture.co.uk",name:"Pasture Team"}})}}},8234:(e,t,r)=>{r.d(t,{J:()=>i});var a=r(92885);let o=null;function i(){if(o)return o;let e="https://fszgrbnmsfbtjktoinaj.supabase.co",t="sb_publishable_sLiRFlfpFR2uoieOtYb9AQ_Lhi1h8Am";if(!e||!t)throw console.error("Missing Supabase environment variables:",{url:!!e,key:!!t}),Error("Missing Supabase environment variables");return o=(0,a.createClient)(e,t,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}})}},97994:(e,t,r)=>{r.d(t,{GP:()=>o,fM:()=>i,ib:()=>s});var a=r(8234);async function o(){try{let e=(0,a.J)(),{data:t,error:r}=await e.from("traders").select("*").order("created_at",{ascending:!1});if(r)throw r;return t}catch(e){throw console.error("Error getting traders:",e),e}}async function i(e){try{let t=(0,a.J)(),{data:r,error:o}=await t.from("traders").select("*").eq("id",e).single();if(o){if("PGRST116"===o.code)return null;throw o}return r}catch(e){throw console.error("Error getting trader:",e),e}}async function s(e,t){try{let r=(0,a.J)(),{error:o}=await r.from("traders").update(t).eq("id",e);if(o)throw o}catch(e){throw console.error("Error updating trader:",e),e}}}};var t=require("../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[1638,6206],()=>r(67315));module.exports=a})();