(()=>{var e={};e.id=2382,e.ids=[2382],e.modules={47849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},55403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},94749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},20399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},25528:e=>{"use strict";e.exports=require("next/dist\\client\\components\\action-async-storage.external.js")},91877:e=>{"use strict";e.exports=require("next/dist\\client\\components\\request-async-storage.external.js")},25319:e=>{"use strict";e.exports=require("next/dist\\client\\components\\static-generation-async-storage.external.js")},6113:e=>{"use strict";e.exports=require("crypto")},9523:e=>{"use strict";e.exports=require("dns")},82361:e=>{"use strict";e.exports=require("events")},57147:e=>{"use strict";e.exports=require("fs")},13685:e=>{"use strict";e.exports=require("http")},85158:e=>{"use strict";e.exports=require("http2")},95687:e=>{"use strict";e.exports=require("https")},41808:e=>{"use strict";e.exports=require("net")},22037:e=>{"use strict";e.exports=require("os")},71017:e=>{"use strict";e.exports=require("path")},77282:e=>{"use strict";e.exports=require("process")},85477:e=>{"use strict";e.exports=require("punycode")},12781:e=>{"use strict";e.exports=require("stream")},24404:e=>{"use strict";e.exports=require("tls")},57310:e=>{"use strict";e.exports=require("url")},73837:e=>{"use strict";e.exports=require("util")},59796:e=>{"use strict";e.exports=require("zlib")},79153:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>o.a,__next_app__:()=>u,originalPathname:()=>p,pages:()=>c,routeModule:()=>m,tree:()=>d});var s=r(50482),a=r(69108),i=r(62563),o=r.n(i),n=r(68300),l={};for(let e in n)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>n[e]);r.d(t,l);let d=["",{children:["trader-signup",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,5214)),"C:\\Users\\john\\Desktop\\pasture web plat\\app\\trader-signup\\page.tsx"]}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,60472)),"C:\\Users\\john\\Desktop\\pasture web plat\\app\\layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,69361,23)),"next/dist/client/components/not-found-error"]}],c=["C:\\Users\\john\\Desktop\\pasture web plat\\app\\trader-signup\\page.tsx"],p="/trader-signup/page",u={require:r,loadChunk:()=>Promise.resolve()},m=new s.AppPageRouteModule({definition:{kind:a.x.APP_PAGE,page:"/trader-signup/page",pathname:"/trader-signup",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},11409:(e,t,r)=>{Promise.resolve().then(r.bind(r,63715))},63715:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>w});var s=r(95344),a=r(3729),i=r(73644),o=r(57916),n=r(62312),l=r(69224);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let d=(0,l.Z)("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]),c=(0,l.Z)("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),p=({apiKey:e,onAddressSelected:t,countryCode:r="GB",debounceMs:s=300})=>{let[i,o]=(0,a.useState)([]),[n,l]=(0,a.useState)(!1),[d,c]=(0,a.useState)(!1),p=(0,a.useRef)(),u=async t=>{if(!t||t.length<3){o([]),c(!1);return}l(!0);try{let r=await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(t)}&apiKey=${e}&limit=5`);if(r.ok){let e=(await r.json()).features.map(e=>({formatted_address:e.properties.formatted,house_number:e.properties.housenumber,street:e.properties.street,postcode:e.properties.postcode,city:e.properties.city,country:e.properties.country,lat:e.geometry.coordinates[1],lon:e.geometry.coordinates[0]}));o(e),c(!0)}else console.error("Geoapify API error:",r.status),o([])}catch(e){console.error("Error fetching address suggestions:",e),o([])}finally{l(!1)}};return(0,a.useEffect)(()=>()=>{p.current&&clearTimeout(p.current)},[]),{suggestions:i,isLoading:n,showSuggestions:d,setShowSuggestions:c,handleInputChange:e=>{p.current&&clearTimeout(p.current),p.current=setTimeout(()=>{u(e)},s)},selectAddress:e=>{c(!1),o([]),t&&t(e)},hideSuggestions:()=>{c(!1)}}};var u=r(72829);class m{static async sendEmail(e){try{if(!process.env.BREVO_API_KEY)return{success:!1,error:"Brevo API key not configured"};let t={sender:e.from||{email:"noreply@wearepasture.co.uk",name:"Pasture Marketplace"},to:[{email:e.to}],subject:e.subject,htmlContent:e.htmlContent,textContent:e.textContent},r=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"Content-Type":"application/json","api-key":process.env.BREVO_API_KEY},body:JSON.stringify(t)});if(!r.ok){let e=await r.json();throw console.error("Brevo API Error Response:",e),console.error("Response Status:",r.status),console.error("Response Headers:",r.headers),Error(e.message||e.error||"Failed to send email")}let s=await r.json();return{success:!0,messageId:s.messageId}}catch(e){return console.error("Error sending email via Brevo:",e),{success:!1,error:e.message||"Failed to send email"}}}static async sendTraderConfirmationEmail(e){let t=`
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
    `;return await this.sendEmail({to:e.email,subject:"\uD83C\uDF89 Congratulations! You're Approved to Sell on Pasture!",htmlContent:t,from:{email:"hello@wearepasture.co.uk",name:"Pasture Team"}})}}class h{static async checkShopHandleAvailability(e){try{let t=(0,u.J)(),{data:r}=await t.from("traders").select("shop_handle").eq("shop_handle",e).single();return!r}catch(e){return console.error("Error checking shop handle availability:",e),!1}}static async createTraderAccount(e){try{if(!await this.checkShopHandleAvailability(e.shopHandle))return{success:!1,message:"Shop handle is already taken. Please choose a different one.",error:"SHOP_HANDLE_TAKEN"};let t=(0,u.J)(),{data:r,error:s}=await t.auth.signUp({email:e.email,password:e.password});if(s||!r.user)throw Error(s?.message||"Failed to create user account");let a=r.user.id,i={first_name:e.firstName,last_name:e.lastName,email:e.email,phone:e.phone,date_of_birth:e.dateOfBirth,postcode:e.postcode||"",address:e.address||e.homeAddress||"",shop_name:e.shopName,shop_handle:e.shopHandle,shop_description:e.shopDescription,product_category:e.productCategory,average_dispatch_time:e.averageDispatchTime,already_sell_online:e.alreadySellOnline,existing_website_url:e.existingWebsiteUrl||"",creative_style:e.creativeStyle||"",instagram_handle:e.instagramHandle||"",twitter_handle:e.twitterHandle||"",home_address:e.homeAddress,business_type:e.businessType,estimated_monthly_sales:e.estimatedMonthlySales||"",website_url:e.websiteUrl||"",bank_sort_code:e.bankSortCode,bank_account_number:e.bankAccountNumber,stripe_data_sharing:e.stripeDataSharing,terms_accepted:e.termsAccepted,privacy_accepted:e.privacyAccepted,marketing_opt_in:e.marketingOptIn,age_confirmed:e.ageConfirmed,status:"pending_approval",stripe_verification_status:"pending",admin_reviewed:!1,user_id:a},{data:o,error:n}=await t.from("traders").insert(i).select("id").single();if(n||!o)throw Error(n?.message||"Failed to create trader record");let l=o.id;await new Promise(e=>setTimeout(e,500));let d={email:e.email,name:`${e.firstName} ${e.lastName}`,role:"vendor",business_name:e.shopName,contact_name:`${e.firstName} ${e.lastName}`},{error:c}=await t.from("user_profiles").update(d).eq("id",a);if(c){console.error("Error updating user profile:",c);let{error:r}=await t.from("user_profiles").insert({id:a,email:e.email,name:`${e.firstName} ${e.lastName}`,role:"vendor",business_name:e.shopName,contact_name:`${e.firstName} ${e.lastName}`});r&&console.error("Error inserting user profile:",r)}return await this.createAdminNotification(l,e),await this.sendConfirmationEmail(e),console.log("Trader signup completed. Stripe account will be created after admin approval."),{success:!0,message:"Trader account created successfully!",traderId:l}}catch(e){return console.error("Error creating trader account:",e),{success:!1,message:"Failed to create trader account. Please try again.",error:e.message}}}static async createAdminNotification(e,t){try{await m.sendAdminNotificationEmail({traderName:`${t.firstName} ${t.lastName}`,shopName:t.shopName,shopHandle:t.shopHandle,email:t.email})}catch(e){console.error("Error creating admin notification:",e)}}static async sendConfirmationEmail(e){try{console.log("Sending confirmation email to:",e.email);let t=await m.sendTraderConfirmationEmail({email:e.email,firstName:e.firstName,shopName:e.shopName,shopHandle:e.shopHandle});t.success?console.log("Confirmation email sent successfully"):console.error("Failed to send confirmation email:",t.error)}catch(e){console.error("Error sending confirmation email:",e)}}static async createStripeConnectAccount(e,t){try{return console.log("Creating Stripe Connect account for trader:",e),console.log("Stripe account creation pending admin approval"),{success:!0,accountId:void 0}}catch(e){return console.error("Error creating Stripe Connect account:",e),{success:!1,error:e.message}}}}function x({isOpen:e,message:t,onClose:r}){return s.jsx(i.M,{children:e&&(0,s.jsxs)(o.E.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"fixed inset-0 z-50 flex items-center justify-center",children:[s.jsx("div",{className:"absolute inset-0 bg-black/20",onClick:r}),s.jsx(o.E.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},className:"relative bg-white rounded-lg shadow-lg p-6 mx-4 max-w-sm",children:(0,s.jsxs)("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"w-8 h-8 bg-green-500 rounded-full flex items-center justify-center",children:s.jsx(n.Z,{className:"w-5 h-5 text-white"})}),s.jsx("p",{className:"text-gray-900 font-medium",children:t})]})})]})})}var g=r(45961),f=r(14513);function y({isOpen:e,message:t,missingFields:r,onClose:a}){return s.jsx(i.M,{children:e&&(0,s.jsxs)(o.E.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"fixed inset-0 z-50 flex items-center justify-center",children:[s.jsx("div",{className:"absolute inset-0 bg-black/50",onClick:a}),(0,s.jsxs)(o.E.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},className:"relative bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full",children:[(0,s.jsxs)("div",{className:"flex items-start justify-between mb-4",children:[(0,s.jsxs)("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"w-8 h-8 bg-red-500 rounded-full flex items-center justify-center",children:s.jsx(g.Z,{className:"w-5 h-5 text-white"})}),s.jsx("h3",{className:"text-lg font-semibold text-gray-900",children:"Oops, something's missing!"})]}),s.jsx("button",{onClick:a,className:"text-gray-400 hover:text-gray-600",children:s.jsx(f.Z,{className:"w-5 h-5"})})]}),s.jsx("p",{className:"text-gray-600 mb-4",children:t}),r.length>0&&(0,s.jsxs)("div",{className:"bg-red-50 border border-red-200 rounded-lg p-3",children:[s.jsx("p",{className:"text-sm font-medium text-red-800 mb-2",children:"Please complete:"}),s.jsx("ul",{className:"text-sm text-red-700 space-y-1",children:r.map((e,t)=>(0,s.jsxs)("li",{className:"flex items-center",children:[s.jsx("span",{className:"w-1 h-1 bg-red-500 rounded-full mr-2"}),e]},t))})]}),s.jsx("div",{className:"flex justify-end mt-6",children:s.jsx("button",{onClick:a,className:"bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90",children:"Got it!"})})]})]})})}var b=r(22254);let v=[{id:1,title:"Let's get you selling",component:function({formData:e,setFormData:t,onSave:r}){let[i,o]=(0,a.useState)(!1),{suggestions:n,isLoading:l,showSuggestions:d,setShowSuggestions:c,handleInputChange:u,selectAddress:m,hideSuggestions:h}=p({apiKey:"fddf6a3cc7354605b06ffbe0aecaf43b",onAddressSelected:r=>{t({...e,address:r.formatted_address,fetchedAddress:r.formatted_address})},countryCode:"GB"});(0,a.useEffect)(()=>{let t=[e.firstName,e.lastName,e.email,e.password,e.confirmPassword,e.address,e.dateOfBirth,e.phone],r=e.password===e.confirmPassword,s=e.password&&e.password.length>=8,a=e.email&&e.email.includes("@");o(!!(t.every(e=>!!e)&&r&&s&&a))},[e]);let x=(r,s)=>{t({...e,[r]:s}),"address"===r&&u(s)};return(0,s.jsxs)("div",{className:"bg-white rounded-lg shadow-sm p-8",children:[(0,s.jsxs)("div",{className:"mb-6",children:[s.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-2",children:"Let's get you selling"}),s.jsx("p",{className:"text-gray-600",children:"Page 1 of 4 – let's start with the basics (we'll keep it quick)."})]}),(0,s.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"First name *"}),s.jsx("input",{type:"text",value:e.firstName||"",onChange:e=>x("firstName",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Enter your first name",required:!0})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Last name *"}),s.jsx("input",{type:"text",value:e.lastName||"",onChange:e=>x("lastName",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Enter your last name",required:!0})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Email address *"}),s.jsx("input",{type:"email",value:e.email||"",onChange:e=>x("email",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"your@email.com",required:!0}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"This will be your login email"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Password *"}),s.jsx("input",{type:"password",value:e.password||"",onChange:e=>x("password",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Create a password",required:!0}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"8+ characters, 1 uppercase, 1 number"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Confirm password *"}),s.jsx("input",{type:"password",value:e.confirmPassword||"",onChange:e=>x("confirmPassword",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Confirm your password",required:!0}),e.password&&e.confirmPassword&&e.password!==e.confirmPassword&&s.jsx("p",{className:"text-xs text-red-500 mt-1",children:"Passwords don't match"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Full Address *"}),(0,s.jsxs)("div",{className:"relative",children:[s.jsx("input",{type:"text",value:e.address||"",onChange:e=>x("address",e.target.value),onFocus:()=>{n.length>0&&c(!0)},onBlur:()=>{setTimeout(()=>h(),200)},className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Start typing your address...",required:!0}),l&&s.jsx("div",{className:"absolute right-3 top-3",children:s.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-primary"})}),d&&n.length>0&&s.jsx("div",{className:"absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto",children:n.map((e,t)=>(0,s.jsxs)("button",{type:"button",onClick:()=>m(e),className:"w-full text-left px-3 py-2 hover:bg-gray-50 focus:outline-none focus:bg-gray-50 border-b border-gray-100 last:border-b-0",children:[(0,s.jsxs)("div",{className:"font-medium text-gray-900",children:[e.house_number&&`${e.house_number} `,e.street]}),(0,s.jsxs)("div",{className:"text-sm text-gray-500",children:[e.city,", ",e.postcode]})]},t))})]}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:l?"Searching addresses...":"Start typing and select from suggestions"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Date of birth *"}),s.jsx("input",{type:"text",value:e.dateOfBirth||"",onChange:e=>x("dateOfBirth",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"DD/MM/YYYY",maxLength:10,required:!0}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Format: DD/MM/YYYY (e.g., 25/12/1990)"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Phone number *"}),s.jsx("input",{type:"tel",value:e.phone||"",onChange:e=>x("phone",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"07123 456789",required:!0}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"We'll send a 6-digit verification code"})]})]}),i&&s.jsx("div",{className:"mt-6 p-3 bg-green-50 border border-green-200 rounded-md",children:s.jsx("p",{className:"text-sm text-green-700",children:"✓ All required fields completed"})})]})}},{id:2,title:"Tell us about your shop",component:function({formData:e,setFormData:t,onSave:r}){let[i,o]=(0,a.useState)(!1),[n,l]=(0,a.useState)(!1),[d,c]=(0,a.useState)(null),[p,u]=(0,a.useState)("");(0,a.useEffect)(()=>{if(e.shopName){let r=e.shopName.toLowerCase().replace(/[^a-z0-9\s]/g,"").replace(/\s+/g,"-").substring(0,30);u(r),e.shopHandle||t({...e,shopHandle:r})}},[e.shopName,e.shopHandle,t]),(0,a.useEffect)(()=>{let t=[e.shopName,e.shopHandle,e.shopDescription,e.productCategory,e.averageDispatchTime],r=e.shopDescription&&e.shopDescription.length<=280,s=e.shopHandle&&e.shopHandle.length>=3;o(!!(t.every(e=>!!e)&&r&&s&&!0===d))},[e,d]);let m=(r,s)=>{t({...e,[r]:s}),"shopHandle"===r&&"string"==typeof s&&x(s)},x=async e=>{if(!e||e.length<3){c(null);return}l(!0);try{let t=await h.checkShopHandleAvailability(e);c(t)}catch(e){console.error("Error checking handle availability:",e),c(null)}finally{l(!1)}};return(0,s.jsxs)("div",{className:"bg-white rounded-lg shadow-sm p-8",children:[(0,s.jsxs)("div",{className:"mb-6",children:[s.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-2",children:"Tell us about your shop"}),s.jsx("p",{className:"text-gray-600",children:"Let's build your shop profile"})]}),(0,s.jsxs)("div",{className:"space-y-6",children:[(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Shop name *"}),s.jsx("input",{type:"text",value:e.shopName||"",onChange:e=>m("shopName",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"My Amazing Shop",required:!0})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Shop handle *"}),(0,s.jsxs)("div",{className:"flex items-center space-x-2",children:[s.jsx("span",{className:"text-sm text-gray-500",children:"pasture.uk/@"}),s.jsx("input",{type:"text",value:e.shopHandle||"",onChange:e=>m("shopHandle",e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"")),className:`flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${!0===d?"border-green-300 bg-green-50":!1===d?"border-red-300 bg-red-50":"border-gray-300"}`,placeholder:"my-amazing-shop",required:!0})]}),(0,s.jsxs)("div",{className:"mt-1",children:[n&&s.jsx("p",{className:"text-xs text-blue-600",children:"Checking availability..."}),!0===d&&!n&&s.jsx("p",{className:"text-xs text-green-600",children:"✓ Available!"}),!1===d&&!n&&s.jsx("p",{className:"text-xs text-red-600",children:"✗ This handle is already taken"}),null===d&&!n&&s.jsx("p",{className:"text-xs text-gray-500",children:"Lowercase, hyphens only. This will be your shop URL"})]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Shop description *"}),s.jsx("textarea",{value:e.shopDescription||"",onChange:e=>m("shopDescription",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Tell us about your shop and what makes it special...",rows:3,maxLength:280,required:!0}),(0,s.jsxs)("p",{className:"text-xs text-gray-500 mt-1",children:[e.shopDescription?.length||0,"/280 characters"]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Product category *"}),(0,s.jsxs)("select",{value:e.productCategory||"",onChange:e=>m("productCategory",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",required:!0,children:[s.jsx("option",{value:"",children:"Select a category"}),["Jewellery","Art","Home","Vintage","Other"].map(e=>s.jsx("option",{value:e,children:e},e))]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Average dispatch time *"}),(0,s.jsxs)("select",{value:e.averageDispatchTime||"",onChange:e=>m("averageDispatchTime",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",required:!0,children:[s.jsx("option",{value:"",children:"Select dispatch time"}),["1 day","2-3 days","4-7 days","1-2 weeks"].map(e=>s.jsx("option",{value:e,children:e},e))]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Do you already sell online?"}),(0,s.jsxs)("div",{className:"flex space-x-4",children:[(0,s.jsxs)("label",{className:"flex items-center",children:[s.jsx("input",{type:"radio",name:"alreadySellOnline",checked:!0===e.alreadySellOnline,onChange:()=>m("alreadySellOnline",!0),className:"mr-2"}),"Yes"]}),(0,s.jsxs)("label",{className:"flex items-center",children:[s.jsx("input",{type:"radio",name:"alreadySellOnline",checked:!1===e.alreadySellOnline,onChange:()=>m("alreadySellOnline",!1),className:"mr-2"}),"No"]})]})]}),e.alreadySellOnline&&(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Website URL (optional)"}),s.jsx("input",{type:"url",value:e.existingWebsiteUrl||"",onChange:e=>m("existingWebsiteUrl",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"https://mywebsite.com"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"One sentence that sums up your creative style (optional)"}),s.jsx("input",{type:"text",value:e.creativeStyle||"",onChange:e=>m("creativeStyle",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"I create unique, handcrafted pieces that blend modern design with vintage charm",maxLength:100}),(0,s.jsxs)("p",{className:"text-xs text-gray-500 mt-1",children:[e.creativeStyle?.length||0,"/100 characters"]})]}),(0,s.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Instagram handle (optional)"}),s.jsx("input",{type:"text",value:e.instagramHandle||"",onChange:e=>m("instagramHandle",e.target.value.replace("@","")),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"yourhandle"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Twitter handle (optional)"}),s.jsx("input",{type:"text",value:e.twitterHandle||"",onChange:e=>m("twitterHandle",e.target.value.replace("@","")),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"yourhandle"})]})]})]}),i&&s.jsx("div",{className:"mt-6 p-3 bg-green-50 border border-green-200 rounded-md",children:s.jsx("p",{className:"text-sm text-green-700",children:"✓ Shop details completed"})})]})}},{id:3,title:"Show us your stuff",component:function({formData:e,setFormData:t,onSave:r}){let[i,o]=(0,a.useState)(!1);(0,a.useEffect)(()=>{o([e.homeAddress,e.businessType,e.estimatedMonthlySales,e.stripeDataSharing].every(e=>e))},[e]);let n=(r,s)=>{t({...e,[r]:s})};return(0,s.jsxs)("div",{className:"bg-white rounded-lg shadow-sm p-8",children:[(0,s.jsxs)("div",{className:"mb-6",children:[s.jsx("h2",{className:"text-2xl font-bold text-gray-900 mb-2",children:"Show us your stuff"}),s.jsx("p",{className:"text-gray-600",children:"We need to verify your identity for secure payments"})]}),(0,s.jsxs)("div",{className:"space-y-6",children:[(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Home address *"}),e.fetchedAddress?(0,s.jsxs)("div",{className:"space-y-2",children:[s.jsx("p",{className:"text-sm text-gray-600",children:"Select your address from the list below:"}),(0,s.jsxs)("select",{value:e.homeAddress||"",onChange:e=>n("homeAddress",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",required:!0,children:[s.jsx("option",{value:"",children:"Select your address"}),s.jsx("option",{value:e.fetchedAddress,children:e.fetchedAddress})]}),s.jsx("button",{type:"button",onClick:()=>t({...e,fetchedAddress:"",homeAddress:""}),className:"text-sm text-primary hover:text-primary/80 underline",children:"My address is not listed"})]}):s.jsx("textarea",{value:e.homeAddress||"",onChange:e=>n("homeAddress",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"123 Main Street, City, Postcode",rows:3,required:!0}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:e.fetchedAddress?"Selected from your postcode":"Enter your full address"})]}),(0,s.jsxs)("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4",children:[(0,s.jsxs)("div",{className:"flex items-start space-x-3",children:[s.jsx("input",{type:"checkbox",id:"stripeDataSharing",checked:e.stripeDataSharing||!1,onChange:e=>n("stripeDataSharing",e.target.checked),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded",required:!0}),s.jsx("label",{htmlFor:"stripeDataSharing",className:"text-sm text-gray-700",children:"I agree for my data to be shared with Stripe for ID verification and payouts *"})]}),s.jsx("p",{className:"text-xs text-blue-600 mt-2",children:"This is required for secure payment processing and identity verification"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Business type *"}),(0,s.jsxs)("select",{value:e.businessType||"",onChange:e=>n("businessType",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",required:!0,children:[s.jsx("option",{value:"",children:"Select business type"}),["Sole trader","Partnership","Limited company"].map(e=>s.jsx("option",{value:e,children:e},e))]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Estimated monthly sales *"}),(0,s.jsxs)("select",{value:e.estimatedMonthlySales||"",onChange:e=>n("estimatedMonthlySales",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",required:!0,children:[s.jsx("option",{value:"",children:"Select sales range"}),["<\xa31k","\xa31k-\xa35k","\xa35k-\xa320k",">\xa320k"].map(e=>s.jsx("option",{value:e,children:e},e))]})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Website / social link (optional)"}),s.jsx("input",{type:"url",value:e.websiteUrl||"",onChange:e=>n("websiteUrl",e.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"https://mywebsite.com"}),s.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Helps with verification"})]})]}),i&&s.jsx("div",{className:"mt-6 p-3 bg-green-50 border border-green-200 rounded-md",children:s.jsx("p",{className:"text-sm text-green-700",children:"✓ Identity verification details completed"})})]})}},{id:4,title:"Almost famous",component:function({formData:e,setFormData:t,onSave:r}){let a=(s,a)=>{t({...e,[s]:a}),r()},i=(s,a)=>{t({...e,[s]:a}),r()};return(0,s.jsxs)("div",{className:"space-y-8",children:[(0,s.jsxs)("div",{className:"text-center",children:[s.jsx("h2",{className:"text-3xl font-bold text-gray-900 mb-4",children:"Almost famous"}),s.jsx("p",{className:"text-gray-600 text-lg",children:"Just a few final details to get your shop live and start earning"})]}),(0,s.jsxs)("div",{className:"bg-white rounded-lg shadow-sm border p-6",children:[s.jsx("h3",{className:"text-xl font-semibold text-gray-900 mb-4",children:"Banking Information"}),s.jsx("p",{className:"text-gray-600 mb-6",children:"We need your bank details to pay you when you make sales. This information is encrypted and secure."}),(0,s.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Bank Sort Code *"}),s.jsx("input",{type:"text",value:e.bankSortCode||"",onChange:e=>a("bankSortCode",e.target.value),placeholder:"12-34-56",className:"w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent",required:!0}),s.jsx("p",{className:"text-sm text-gray-500 mt-1",children:"6 digits, usually in format 12-34-56"})]}),(0,s.jsxs)("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Bank Account Number *"}),s.jsx("input",{type:"text",value:e.bankAccountNumber||"",onChange:e=>a("bankAccountNumber",e.target.value),placeholder:"12345678",className:"w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent",required:!0}),s.jsx("p",{className:"text-sm text-gray-500 mt-1",children:"Usually 8 digits"})]})]})]}),(0,s.jsxs)("div",{className:"bg-white rounded-lg shadow-sm border p-6",children:[s.jsx("h3",{className:"text-xl font-semibold text-gray-900 mb-4",children:"Legal Agreements"}),s.jsx("p",{className:"text-gray-600 mb-6",children:"Please read and accept our terms to complete your shop setup."}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsxs)("div",{className:"flex items-start",children:[s.jsx("input",{type:"checkbox",id:"termsAccepted",checked:e.termsAccepted||!1,onChange:e=>i("termsAccepted",e.target.checked),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded",required:!0}),(0,s.jsxs)("label",{htmlFor:"termsAccepted",className:"ml-3 text-sm text-gray-700",children:["I agree to the"," ",s.jsx("a",{href:"/terms",className:"text-primary hover:underline",target:"_blank",children:"Terms of Service"})," ","and understand my obligations as a seller *"]})]}),(0,s.jsxs)("div",{className:"flex items-start",children:[s.jsx("input",{type:"checkbox",id:"privacyAccepted",checked:e.privacyAccepted||!1,onChange:e=>i("privacyAccepted",e.target.checked),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded",required:!0}),(0,s.jsxs)("label",{htmlFor:"privacyAccepted",className:"ml-3 text-sm text-gray-700",children:["I agree to the"," ",s.jsx("a",{href:"/privacy",className:"text-primary hover:underline",target:"_blank",children:"Privacy Policy"})," ","and consent to data processing *"]})]}),(0,s.jsxs)("div",{className:"flex items-start",children:[s.jsx("input",{type:"checkbox",id:"ageConfirmed",checked:e.ageConfirmed||!1,onChange:e=>i("ageConfirmed",e.target.checked),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded",required:!0}),s.jsx("label",{htmlFor:"ageConfirmed",className:"ml-3 text-sm text-gray-700",children:"I confirm that I am at least 18 years old and legally able to enter into this agreement *"})]}),(0,s.jsxs)("div",{className:"flex items-start",children:[s.jsx("input",{type:"checkbox",id:"marketingOptIn",checked:e.marketingOptIn||!1,onChange:e=>i("marketingOptIn",e.target.checked),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"}),s.jsx("label",{htmlFor:"marketingOptIn",className:"ml-3 text-sm text-gray-700",children:"I'd like to receive marketing emails about new features and tips for growing my shop"})]})]})]}),(0,s.jsxs)("div",{className:"bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6",children:[s.jsx("h3",{className:"text-xl font-semibold text-gray-900 mb-4",children:"You're almost ready to start selling!"}),(0,s.jsxs)("div",{className:"space-y-2 text-sm text-gray-600",children:[(0,s.jsxs)("p",{children:["✅ Your shop will be live at: ",(0,s.jsxs)("span",{className:"font-mono text-primary",children:["pasture.com/shop/",e.shopHandle]})]}),s.jsx("p",{children:"✅ You'll receive payments directly to your bank account"}),s.jsx("p",{children:"✅ We'll send you a welcome email with next steps"}),s.jsx("p",{children:"✅ Your shop will be reviewed and approved within 24 hours"})]})]})]})}}];function w(){let e=(0,b.useRouter)(),[t,r]=(0,a.useState)(1),[l,p]=(0,a.useState)({}),[u,m]=(0,a.useState)(!1),[g,f]=(0,a.useState)(""),[w,j]=(0,a.useState)(!1),[N,k]=(0,a.useState)(""),[S,C]=(0,a.useState)([]),[P,A]=(0,a.useState)(!1),E=["This looks fantastic – nice save!","Looking sharp – we've locked that in.","Nailed it – onward we go!","So good we hit save twice – done!","Mic-drop moment – saved!"],_=e=>{let t=[];switch(e){case 1:l.firstName||t.push("First name"),l.lastName||t.push("Last name"),l.email||t.push("Email address"),l.password||t.push("Password"),l.confirmPassword||t.push("Confirm password"),l.password!==l.confirmPassword&&t.push("Passwords must match"),l.address||t.push("Address"),l.dateOfBirth||t.push("Date of birth"),l.phone||t.push("Phone number");break;case 2:l.shopName||t.push("Shop name"),l.shopHandle||t.push("Shop handle"),l.shopDescription||t.push("Shop description"),l.productCategory||t.push("Product category"),l.averageDispatchTime||t.push("Average dispatch time");break;case 3:l.homeAddress||t.push("Home address"),l.businessType||t.push("Business type"),l.estimatedMonthlySales||t.push("Estimated monthly sales"),l.stripeDataSharing||t.push("Stripe data sharing agreement");break;case 4:l.bankSortCode||t.push("Bank sort code"),l.bankAccountNumber||t.push("Bank account number"),l.termsAccepted||t.push("Terms of Service"),l.privacyAccepted||t.push("Privacy Policy"),l.ageConfirmed||t.push("Age confirmation")}return{isValid:0===t.length,missingFields:t}},q=async()=>{A(!0);try{let t=_(4);if(!t.isValid){k("Please complete all required fields before creating your shop."),C(t.missingFields),j(!0),A(!1);return}let r=await h.createTraderAccount(l);r.success?e.push("/trader-signup/thank-you"):(k(r.message),C([]),j(!0))}catch(e){k("Something went wrong. Please try again."),C([]),j(!0)}finally{A(!1)}},T=v[t-1].component;return(0,s.jsxs)("div",{className:"min-h-screen bg-gradient-to-br from-green-50 to-blue-50",children:[s.jsx("div",{className:"bg-white shadow-sm",children:s.jsx("div",{className:"max-w-4xl mx-auto px-4 py-6",children:(0,s.jsxs)("div",{className:"flex items-center justify-between",children:[(0,s.jsxs)("div",{children:[s.jsx("h1",{className:"text-2xl font-bold text-gray-900",children:"Join Pasture"}),s.jsx("p",{className:"text-gray-600",children:"Start selling your amazing products"})]}),s.jsx("div",{className:"flex items-center space-x-2",children:(0,s.jsxs)("span",{className:"text-sm text-gray-500",children:["Step ",t," of 4"]})})]})})}),s.jsx("div",{className:"bg-white border-b",children:s.jsx("div",{className:"max-w-4xl mx-auto px-4 py-4",children:s.jsx("div",{className:"flex items-center justify-between",children:v.map((e,r)=>(0,s.jsxs)("div",{className:"flex items-center",children:[s.jsx("div",{className:`w-8 h-8 rounded-full flex items-center justify-center ${t>e.id?"bg-green-500 text-white":t===e.id?"bg-primary text-white":"bg-gray-200 text-gray-500"}`,children:t>e.id?s.jsx(n.Z,{className:"w-4 h-4"}):s.jsx("span",{className:"text-sm font-medium",children:e.id})}),s.jsx("span",{className:`ml-2 text-sm font-medium ${t>=e.id?"text-gray-900":"text-gray-500"}`,children:e.title}),r<v.length-1&&s.jsx("div",{className:`w-16 h-0.5 mx-4 ${t>e.id?"bg-green-500":"bg-gray-200"}`})]},e.id))})})}),(0,s.jsxs)("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[s.jsx(i.M,{mode:"wait",children:s.jsx(o.E.div,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},exit:{opacity:0,x:-20},transition:{duration:.3},children:s.jsx(T,{formData:l,setFormData:p,onSave:()=>{f(E[Math.floor(Math.random()*E.length)]),m(!0),setTimeout(()=>m(!1),2e3)}})},t)}),(0,s.jsxs)("div",{className:"flex justify-between mt-8",children:[(0,s.jsxs)("button",{onClick:()=>{t>1&&r(t-1)},disabled:1===t,className:`flex items-center px-4 py-2 rounded-md ${1===t?"text-gray-400 cursor-not-allowed":"text-gray-600 hover:text-gray-800"}`,children:[s.jsx(d,{className:"w-4 h-4 mr-2"}),"Previous"]}),t<v.length?(0,s.jsxs)("button",{onClick:()=>{let e=_(t);if(!e.isValid){k("Please complete all required fields before continuing."),C(e.missingFields),j(!0);return}f(E[Math.floor(Math.random()*E.length)]),m(!0),setTimeout(()=>{m(!1),t<v.length&&r(t+1)},2e3)},className:"flex items-center px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90",children:["Next",s.jsx(c,{className:"w-4 h-4 ml-2"})]}):s.jsx("button",{onClick:q,disabled:P,className:"flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed",children:P?"Creating your shop...":"Create my shop"})]})]}),s.jsx(x,{isOpen:u,message:g,onClose:()=>m(!1)}),s.jsx(y,{isOpen:w,message:N,missingFields:S,onClose:()=>j(!1)})]})}},72829:(e,t,r)=>{"use strict";r.d(t,{J:()=>i});var s=r(86725);let a=null;function i(){if(a)return a;let e="https://fszgrbnmsfbtjktoinaj.supabase.co",t="sb_publishable_sLiRFlfpFR2uoieOtYb9AQ_Lhi1h8Am";if(!e||!t)throw console.error("Missing Supabase environment variables:",{url:!!e,key:!!t}),Error("Missing Supabase environment variables");return a=(0,s.eI)(e,t,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}})}},45961:(e,t,r)=>{"use strict";r.d(t,{Z:()=>s});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let s=(0,r(69224).Z)("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]])},62312:(e,t,r)=>{"use strict";r.d(t,{Z:()=>s});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let s=(0,r(69224).Z)("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]])},5214:(e,t,r)=>{"use strict";r.r(t),r.d(t,{$$typeof:()=>i,__esModule:()=>a,default:()=>o});let s=(0,r(86843).createProxy)(String.raw`C:\Users\john\Desktop\pasture web plat\app\trader-signup\page.tsx`),{__esModule:a,$$typeof:i}=s,o=s.default},73644:(e,t,r)=>{"use strict";r.d(t,{M:()=>g});var s=r(3729),a=r(19038);function i(){let e=(0,s.useRef)(!1);return(0,a.L)(()=>(e.current=!0,()=>{e.current=!1}),[]),e}var o=r(80228),n=r(35986),l=r(40207);class d extends s.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){let e=this.props.sizeRef.current;e.height=t.offsetHeight||0,e.width=t.offsetWidth||0,e.top=t.offsetTop,e.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function c({children:e,isPresent:t}){let r=(0,s.useId)(),a=(0,s.useRef)(null),i=(0,s.useRef)({width:0,height:0,top:0,left:0});return(0,s.useInsertionEffect)(()=>{let{width:e,height:s,top:o,left:n}=i.current;if(t||!a.current||!e||!s)return;a.current.dataset.motionPopId=r;let l=document.createElement("style");return document.head.appendChild(l),l.sheet&&l.sheet.insertRule(`
          [data-motion-pop-id="${r}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${s}px !important;
            top: ${o}px !important;
            left: ${n}px !important;
          }
        `),()=>{document.head.removeChild(l)}},[t]),s.createElement(d,{isPresent:t,childRef:a,sizeRef:i},s.cloneElement(e,{ref:a}))}let p=({children:e,initial:t,isPresent:r,onExitComplete:a,custom:i,presenceAffectsLayout:o,mode:d})=>{let p=(0,l.h)(u),m=(0,s.useId)(),h=(0,s.useMemo)(()=>({id:m,initial:t,isPresent:r,custom:i,onExitComplete:e=>{for(let t of(p.set(e,!0),p.values()))if(!t)return;a&&a()},register:e=>(p.set(e,!1),()=>p.delete(e))}),o?void 0:[r]);return(0,s.useMemo)(()=>{p.forEach((e,t)=>p.set(t,!1))},[r]),s.useEffect(()=>{r||p.size||!a||a()},[r]),"popLayout"===d&&(e=s.createElement(c,{isPresent:r},e)),s.createElement(n.O.Provider,{value:h},e)};function u(){return new Map}var m=r(66828),h=r(87222);let x=e=>e.key||"",g=({children:e,custom:t,initial:r=!0,onExitComplete:n,exitBeforeEnter:l,presenceAffectsLayout:d=!0,mode:c="sync"})=>{var u;(0,h.k)(!l,"Replace exitBeforeEnter with mode='wait'");let g=(0,s.useContext)(m.p).forceRender||function(){let e=i(),[t,r]=(0,s.useState)(0),a=(0,s.useCallback)(()=>{e.current&&r(t+1)},[t]);return[(0,s.useCallback)(()=>o.Wi.postRender(a),[a]),t]}()[0],f=i(),y=function(e){let t=[];return s.Children.forEach(e,e=>{(0,s.isValidElement)(e)&&t.push(e)}),t}(e),b=y,v=(0,s.useRef)(new Map).current,w=(0,s.useRef)(b),j=(0,s.useRef)(new Map).current,N=(0,s.useRef)(!0);if((0,a.L)(()=>{N.current=!1,function(e,t){e.forEach(e=>{let r=x(e);t.set(r,e)})}(y,j),w.current=b}),u=()=>{N.current=!0,j.clear(),v.clear()},(0,s.useEffect)(()=>()=>u(),[]),N.current)return s.createElement(s.Fragment,null,b.map(e=>s.createElement(p,{key:x(e),isPresent:!0,initial:!!r&&void 0,presenceAffectsLayout:d,mode:c},e)));b=[...b];let k=w.current.map(x),S=y.map(x),C=k.length;for(let e=0;e<C;e++){let t=k[e];-1!==S.indexOf(t)||v.has(t)||v.set(t,void 0)}return"wait"===c&&v.size&&(b=[]),v.forEach((e,r)=>{if(-1!==S.indexOf(r))return;let a=j.get(r);if(!a)return;let i=k.indexOf(r),o=e;o||(o=s.createElement(p,{key:x(a),isPresent:!1,onExitComplete:()=>{v.delete(r);let e=Array.from(j.keys()).filter(e=>!S.includes(e));if(e.forEach(e=>j.delete(e)),w.current=y.filter(t=>{let s=x(t);return s===r||e.includes(s)}),!v.size){if(!1===f.current)return;g(),n&&n()}},custom:t,presenceAffectsLayout:d,mode:c},a),v.set(r,o)),b.splice(i,0,o)}),b=b.map(e=>{let t=e.key;return v.has(t)?e:s.createElement(p,{key:x(e),isPresent:!0,presenceAffectsLayout:d,mode:c},e)}),s.createElement(s.Fragment,null,v.size?b:b.map(e=>(0,s.cloneElement)(e)))}}};var t=require("../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[1638,9138,7916,6767,1275],()=>r(79153));module.exports=s})();