"use strict";(()=>{var e={};e.id=7265,e.ids=[7265],e.modules={92885:e=>{e.exports=require("@supabase/supabase-js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},32081:e=>{e.exports=require("child_process")},6113:e=>{e.exports=require("crypto")},82361:e=>{e.exports=require("events")},13685:e=>{e.exports=require("http")},95687:e=>{e.exports=require("https")},73837:e=>{e.exports=require("util")},73220:(e,t,r)=>{r.r(t),r.d(t,{headerHooks:()=>b,originalPathname:()=>v,patchFetch:()=>w,requestAsyncStorage:()=>g,routeModule:()=>m,serverHooks:()=>x,staticGenerationAsyncStorage:()=>f,staticGenerationBailout:()=>y});var a={};r.r(a),r.d(a,{POST:()=>h});var o=r(95419),i=r(69108),n=r(99678),s=r(78070),d=r(76202),p=r(97994),l=r(50723),u=r(51010);let c=new d.Z(process.env.STRIPE_SECRET_KEY||"",{apiVersion:"2023-10-16"});async function h(e){try{let{cart:t,shippingInfo:r}=await e.json();if(!t.items||0===t.items.length)return s.Z.json({error:"Cart is empty"},{status:400});let a={};t.items.forEach(e=>{a[e.vendorId]||(a[e.vendorId]={items:[],shipping:0}),a[e.vendorId].items.push(e)}),t.vendorShipping.forEach(e=>{a[e.vendorId]&&(a[e.vendorId].shipping=e.shippingCost)});let o=[];for(let[e,t]of Object.entries(a)){let r=t.items.reduce((e,t)=>e+t.price*t.quantity,0)+t.shipping,a=await (0,p.fM)(e);if(!a?.stripe_account_id){console.error(`No Stripe account found for vendor: ${e}`);continue}let i=await c.paymentIntents.create({amount:Math.round(100*r),currency:"gbp",application_fee_amount:Math.round(5*r),on_behalf_of:a.stripe_account_id,transfer_data:{destination:a.stripe_account_id},metadata:{vendorId:e,vendorName:t.items[0]?.vendorName||"Unknown",orderType:"multi_vendor"}},{stripeAccount:a.stripe_account_id});o.push({vendorId:e,vendorName:t.items[0]?.vendorName||"Unknown",amount:r,paymentIntentId:i.id,clientSecret:i.client_secret,items:t.items})}let i=function(){let e=Date.now();return`ORD-${e}-${Math.floor(1e4*Math.random()).toString().padStart(4,"0")}`}(),n={order_number:i,customer_name:r?.fullName||"",customer_email:r?.email||"",customer_phone:r?.phone||"",shipping_address:{address_line_1:r?.address||"",address_line_2:"",city:r?.city||"",postcode:r?.postcode||"",country:r?.country||"United Kingdom"},items:t.items.map(e=>({product_id:e.id,product_name:e.name,quantity:e.quantity,price:e.price,trader_id:e.vendorId,trader_name:e.vendorName})),shipping_cost:t.totalShipping||0,total_amount:t.grandTotal||0,status:"pending",payment_intent_id:o[0]?.paymentIntentId||"",metadata:{paymentIntents:o.map(e=>({vendorId:e.vendorId,vendorName:e.vendorName,paymentIntentId:e.paymentIntentId,amount:e.amount}))}},d=(0,u.S)(),{data:h,error:m}=await d.from("orders").insert(n).select("id").single();if(m)throw console.error("Error saving order:",m),m;if(r?.email)try{await l.j.sendOrderConfirmationEmail({email:r.email,fullName:r.fullName||"Customer",orderNumber:i,items:t.items.map(e=>({name:e.name,quantity:e.quantity,price:e.price})),subtotal:t.total||0,shipping:t.totalShipping||0,total:t.grandTotal||0})}catch(e){console.error("Failed to send confirmation email:",e)}return s.Z.json({success:!0,orderNumber:i,orderId:h.id,paymentIntents:o})}catch(e){return console.error("Error creating payment intents:",e),s.Z.json({error:e.message},{status:500})}}let m=new o.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/checkout/create-payment-intents/route",pathname:"/api/checkout/create-payment-intents",filename:"route",bundlePath:"app/api/checkout/create-payment-intents/route"},resolvedPagePath:"C:\\Users\\john\\Desktop\\pasture web plat\\app\\api\\checkout\\create-payment-intents\\route.ts",nextConfigOutput:"standalone",userland:a}),{requestAsyncStorage:g,staticGenerationAsyncStorage:f,serverHooks:x,headerHooks:b,staticGenerationBailout:y}=m,v="/api/checkout/create-payment-intents/route";function w(){return(0,n.patchFetch)({serverHooks:x,staticGenerationAsyncStorage:f})}},50723:(e,t,r)=>{r.d(t,{j:()=>a});class a{static async sendEmail(e){try{if(!process.env.BREVO_API_KEY)return{success:!1,error:"Brevo API key not configured"};let t={sender:e.from||{email:"noreply@wearepasture.co.uk",name:"Pasture Marketplace"},to:[{email:e.to}],subject:e.subject,htmlContent:e.htmlContent,textContent:e.textContent},r=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"Content-Type":"application/json","api-key":process.env.BREVO_API_KEY},body:JSON.stringify(t)});if(!r.ok){let e=await r.json();throw console.error("Brevo API Error Response:",e),console.error("Response Status:",r.status),console.error("Response Headers:",r.headers),Error(e.message||e.error||"Failed to send email")}let a=await r.json();return{success:!0,messageId:a.messageId}}catch(e){return console.error("Error sending email via Brevo:",e),{success:!1,error:e.message||"Failed to send email"}}}static async sendTraderConfirmationEmail(e){let t=`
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
    `;return await this.sendEmail({to:e.email,subject:"\uD83C\uDF89 Congratulations! You're Approved to Sell on Pasture!",htmlContent:t,from:{email:"hello@wearepasture.co.uk",name:"Pasture Team"}})}}},51010:(e,t,r)=>{r.d(t,{S:()=>o});var a=r(92885);function o(){let e="https://fszgrbnmsfbtjktoinaj.supabase.co",t=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!e||!t)throw Error("Missing Supabase environment variables");return(0,a.createClient)(e,t,{auth:{autoRefreshToken:!1,persistSession:!1}})}},8234:(e,t,r)=>{r.d(t,{J:()=>i});var a=r(92885);let o=null;function i(){if(o)return o;let e="https://fszgrbnmsfbtjktoinaj.supabase.co",t="sb_publishable_sLiRFlfpFR2uoieOtYb9AQ_Lhi1h8Am";if(!e||!t)throw console.error("Missing Supabase environment variables:",{url:!!e,key:!!t}),Error("Missing Supabase environment variables");return o=(0,a.createClient)(e,t,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}})}},97994:(e,t,r)=>{r.d(t,{GP:()=>o,fM:()=>i,ib:()=>n});var a=r(8234);async function o(){try{let e=(0,a.J)(),{data:t,error:r}=await e.from("traders").select("*").order("created_at",{ascending:!1});if(r)throw r;return t}catch(e){throw console.error("Error getting traders:",e),e}}async function i(e){try{let t=(0,a.J)(),{data:r,error:o}=await t.from("traders").select("*").eq("id",e).single();if(o){if("PGRST116"===o.code)return null;throw o}return r}catch(e){throw console.error("Error getting trader:",e),e}}async function n(e,t){try{let r=(0,a.J)(),{error:o}=await r.from("traders").update(t).eq("id",e);if(o)throw o}catch(e){throw console.error("Error updating trader:",e),e}}}};var t=require("../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[1638,6206,6202],()=>r(73220));module.exports=a})();