exports.id=7046,exports.ids=[7046],exports.modules={46672:(e,t,s)=>{Promise.resolve().then(s.bind(s,62509)),Promise.resolve().then(s.t.bind(s,61476,23))},62509:(e,t,s)=>{"use strict";s.r(t),s.d(t,{Header:()=>c});var r=s(95344),a=s(3729),o=s(20783),l=s.n(o),i=s(71224),n=s(67296),d=s(22254);function h({isOpen:e,onClose:t,redirectTo:s}){let o=(0,d.useRouter)(),{signIn:l,loading:i,user:h,profile:c}=(0,n.useAuth)(),[u,p]=(0,a.useState)(""),[m,g]=(0,a.useState)(""),[x,f]=(0,a.useState)(!1),[y,w]=(0,a.useState)(null),[b,v]=(0,a.useState)(!1);(0,a.useEffect)(()=>{h&&c&&!i&&(console.log("Login modal redirect: User authenticated, role:",c.role),t(),setTimeout(()=>{s?o.push(s):"admin"===c.role?o.push("/admin"):"vendor"===c.role?o.push("/trader"):o.push("/")},100))},[h,c,i,o,s,t]);let k=async e=>{if(e.preventDefault(),w(null),v(!0),!u||!m){w("Please enter both email and password."),v(!1);return}try{console.log("Attempting sign in..."),await l(u,m),console.log("Sign in successful, waiting for redirect...")}catch(e){console.error("Sign in failed:",e),w(e.message||"Failed to sign in. Please check your credentials.")}finally{v(!1)}};return e?r.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50",children:(0,r.jsxs)("div",{className:"w-full max-w-md bg-white rounded-xl p-8 shadow-lg mx-4",children:[(0,r.jsxs)("div",{className:"flex justify-between items-center mb-6",children:[r.jsx("h2",{className:"text-2xl font-bold text-gray-900",children:"Sign In"}),r.jsx("button",{onClick:t,className:"text-gray-500 hover:text-gray-700 text-2xl",children:"\xd7"})]}),(0,r.jsxs)("form",{onSubmit:k,className:"space-y-6",children:[(0,r.jsxs)("div",{className:"grid gap-2",children:[r.jsx("label",{htmlFor:"email",className:"text-sm font-medium text-gray-700",children:"Email"}),r.jsx("input",{id:"email",type:"email",placeholder:"admin@pasture.com",value:u,onChange:e=>p(e.target.value),required:!0,disabled:b,className:"w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"})]}),(0,r.jsxs)("div",{className:"grid gap-2",children:[r.jsx("label",{htmlFor:"password",className:"text-sm font-medium text-gray-700",children:"Password"}),(0,r.jsxs)("div",{className:"relative",children:[r.jsx("input",{id:"password",type:x?"text":"password",placeholder:"admin123",value:m,onChange:e=>g(e.target.value),required:!0,disabled:b,className:"w-full px-4 py-2 pr-10 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"}),r.jsx("button",{type:"button",onClick:()=>f(!x),disabled:b,className:"absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700",children:x?"\uD83D\uDC41️":"\uD83D\uDC41️‍\uD83D\uDDE8️"})]})]}),y&&r.jsx("div",{className:"p-3 bg-red-100 border border-red-300 rounded-md text-red-800 text-sm",children:y}),r.jsx("button",{type:"submit",disabled:b,className:"w-full bg-primary text-white font-medium py-2 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all",children:b?"Signing In...":"Sign In"})]}),(0,r.jsxs)("div",{className:"mt-6 text-center text-sm",children:["Don't have an account?"," ",r.jsx("button",{onClick:()=>{t(),o.push("/auth/register")},className:"text-primary hover:underline",children:"Register"})]})]})}):null}function c(){let{cart:e}=(0,i.useCart)(),{user:t,signOut:s}=(0,n.useAuth)(),[o,d]=(0,a.useState)(!1),c=e.items.reduce((e,t)=>e+t.quantity,0);return(0,r.jsxs)("header",{className:"bg-white border-b border-gray-200 sticky top-0 z-50",children:[r.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:(0,r.jsxs)("div",{className:"flex items-center justify-between h-16",children:[(0,r.jsxs)(l(),{href:"/",className:"flex items-center space-x-2",children:[r.jsx("span",{className:"text-3xl",children:"\uD83C\uDF31"}),r.jsx("span",{className:"text-2xl font-bold text-gray-900",children:"Pasture"})]}),r.jsx("div",{className:"flex-1 max-w-xl mx-4 hidden md:block",children:(0,r.jsxs)("div",{className:"relative",children:[r.jsx("input",{type:"text",placeholder:"Search for anything",className:"w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"}),r.jsx("button",{className:"absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600",children:r.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})})})]})}),(0,r.jsxs)("div",{className:"flex items-center space-x-4",children:[t?(0,r.jsxs)(r.Fragment,{children:[r.jsx("span",{className:"text-sm text-gray-700",children:t.email}),r.jsx("button",{onClick:()=>{console.log("Sign out button clicked"),localStorage.clear(),sessionStorage.clear(),s(),setTimeout(()=>{window.location.href="/"},100)},className:"text-sm text-gray-700 hover:text-primary cursor-pointer",children:"Sign out"})]}):r.jsx("button",{onClick:()=>d(!0),className:"text-sm text-gray-700 hover:text-primary cursor-pointer",children:"Sign in"}),r.jsx("button",{className:"text-gray-700 hover:text-primary relative",children:r.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"})})}),(0,r.jsxs)(l(),{href:"/cart",className:"text-gray-700 hover:text-primary relative",children:[r.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"})}),c>0&&r.jsx("span",{className:"absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center",children:c})]})]})]})}),r.jsx("div",{className:"border-t border-gray-200 bg-white",children:r.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:(0,r.jsxs)("nav",{className:"flex items-center space-x-8 overflow-x-auto scrollbar-hide py-3",children:[r.jsx(l(),{href:"/shop",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap",children:"Gifts"}),r.jsx(l(),{href:"/shop",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap",children:"Fashion"}),r.jsx(l(),{href:"/shop",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap",children:"Home & Living"}),r.jsx(l(),{href:"/shop",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap",children:"Art & Collectibles"}),r.jsx(l(),{href:"/shop",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap",children:"Craft Supplies & Tools"}),t&&r.jsx(l(),{href:"/admin",className:"text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap ml-auto",children:"Seller"})]})})}),r.jsx(h,{isOpen:o,onClose:()=>d(!1)})]})}},22254:(e,t,s)=>{e.exports=s(14767)},49220:(e,t,s)=>{"use strict";s.d(t,{SQ:()=>o,zl:()=>a});let r=[{slug:"from-gosforth-to-global",title:"From Gosforth to Global: Why Pasture Started in a Shoebox Office (and Too Many Sausage Rolls)",metaDescription:"Built in Newcastle, not Silicon Valley. Pasture is being coded in a tiny room in Gosforth, fuelled by Greggs coffee and the belief that makers deserve better.",date:new Date().toISOString().split("T")[0],author:"Pasture Team",tags:["Newcastle marketplace","UK maker platform","Geordie creatives","lower fees Newcastle","support local makers","Pasture Newcastle"],content:`
      <p>I'm writing this at 9:30 pm, still buzzing from too much coffee and the smell of sausage rolls drifting out of the Gosforth office (rent: \xa3350, shoebox confirmed). Somewhere between lines of code I realised: Newcastle's creatives are paying 11% just to exist online. That's when it hit me – we can do better.</p>

      <h2>Built in Newcastle, Not Silicon Valley</h2>
      <p>Pasture is being coded in a tiny room in Gosforth, fuelled by Greggs coffee and copious amounts of caffeine. Every design decision starts with the same question:</p>
      
      <p><strong>"Does this help a maker in Heaton?"</strong></p>
      
      <p>If it doesn't, we scrap it.</p>

      <h3>Examples that made the cut:</h3>
      <ul>
        <li><strong>\xa30 to list</strong> – because \xa3350 rent is enough.</li>
        <li><strong>5% total fee</strong> – because 11% is a second rent.</li>
        <li><strong>Free instant payouts</strong> – because waiting 3 days for your own money feels archaic.</li>
        <li><strong>Same-day support</strong> – because shouting at a chatbot gets old fast.</li>
      </ul>

      <h2>The Greggs Test</h2>
      <p>Last week a jeweller DM'd me:</p>
      <p><em>"I paid \xa3312 in fees last month – my rent is \xa3350. That's not a business model, that's a second landlord."</em></p>
      <p>We sent her a sausage roll emoji and she signed up on the spot.</p>

      <h2>Keeping It Local (For Now)</h2>
      <p>We're staying UK-only for the first 24 months. Why? Because every extra currency, tax rule, and shipping zone adds complexity – and complexity always ends up as cost to the maker. Once we've proven the model works from Wallsend to Worthing, we'll look further afield – but for now, the Geordie accent is plenty.</p>

      <h2>The Charter Makers – Newcastle First</h2>
      <p>Our founding 20 sellers are Charter Makers. They get 0% fees for life, early access to new tools, and a seat on the trader council that votes on any major policy change.</p>
      <p>Half of them are within a 30-minute Metro ride – because if the system works here, it'll work anywhere.</p>

      <h2>What Success Looks Like</h2>
      <ul>
        <li>A ceramicist in Byker can pay her rent without selling a kidney.</li>
        <li>A student in Jesmond can fund their art degree without begging algorithms.</li>
        <li>A grandad in Gateshead can flog restored radios without learning HTML.</li>
      </ul>
      <p><strong>Keep more of what you make – simple, but seismic.</strong></p>

      <h2>How to Get Involved</h2>
      <ul>
        <li><strong>Shop:</strong> wearepasture.co.uk – opens fully later this year.</li>
        <li><strong>Sell:</strong> sellers.wearepasture.co.uk – join the wait-list (we're still building, but you'll be first in line).</li>
        <li><strong>Follow:</strong> @wearepasture – behind-the-scenes from the Gosforth shoebox.</li>
        <li><strong>Say hi:</strong> if you're local, DM us – coffee (from Greggs) is on us.</li>
      </ul>

      <h2>Final Thought</h2>
      <p>Newcastle gave the world the steam engine, the light bulb moment, and now (we hope) a marketplace that doesn't punish creativity.</p>
      <p>So here's to the makers, the menders, the midnight potters – the Geordies who'd rather make something beautiful than make someone else rich.</p>
      <p><strong>Welcome to Pasture.</strong></p>
      <p><em>Built with love in Gosforth, fuelled by sausage rolls and copious amounts of coffee.</em></p>
    `},{slug:"welcome-to-pasture",title:"Welcome to Pasture – The Marketplace That Puts Makers First",metaDescription:"A UK-only marketplace designed by makers, for makers. Lower fees, faster payouts, transparent rules, and absolutely no hidden adverts.",date:new Date().toISOString().split("T")[0],author:"Pasture Team",tags:["UK handmade marketplace","welcome to Pasture","maker-first platform","fair fees UK","support local makers"],content:`
      <p>If you've ever lost an afternoon down a rabbit-hole of handmade candles, hand-thrown pottery, or one-of-a-kind vintage finds, you already know the magic of British creativity. The problem? Selling it online can feel like shouting into a very expensive, very crowded room.</p>

      <p>That's why we built Pasture – a UK-only marketplace designed by makers, for makers. Lower fees, faster payouts, transparent rules, and absolutely no hidden adverts. Just real people, real products, and a platform that works for you, not against you.</p>

      <h2>Why We're Different</h2>
      <ul>
        <li><strong>\xa30 to list</strong> – unlimited items, no renewal fees</li>
        <li><strong>5% total fee</strong> (postage excluded) – no surprise add-ons</li>
        <li><strong>Free instant payouts</strong> via the optional Pasture Card – get paid the moment you make a sale</li>
        <li><strong>Democratic rules</strong> – major policy changes are voted on by our trader council</li>
        <li><strong>Same-day support</strong> – human answers in under 24 hours</li>
        <li><strong>Your brand, your rules</strong> – link to your own site, use your colours, keep your identity</li>
      </ul>

      <h2>Who's Invited?</h2>
      <ul>
        <li>Potters, jewellers, print-makers, candle-pourers, vintage curators – if you made it, restored it, or rescued it, you're in.</li>
        <li>No mass-produced goods, no drop-shipping, no AI-generated designs.</li>
        <li>Must ship from a UK address (we're keeping it local for now).</li>
      </ul>

      <h2>What Shoppers Get</h2>
      <ul>
        <li>A curated feed of authentic UK-made products</li>
        <li>One checkout, multiple sellers – basket split automatically</li>
        <li>Real-time order tracking and transparent dispatch times</li>
        <li>The warm fuzzy feeling of supporting a real person, not a factory</li>
      </ul>

      <h2>Early Days & Charter Makers</h2>
      <p>We're opening the doors invite-first. Our founding 20 sellers (the "Charter Makers") will help shape the platform, vote on future features, and keep 0% fees for life.</p>

      <p>If you'd like to join the wait-list, <a href="/trader-signup">sign up here</a> – we'll be in touch within 48 hours.</p>

      <h2>What's Next?</h2>
      <p>Over the next few weeks you'll see:</p>
      <ul>
        <li>Sneak peeks of seller dashboards</li>
        <li>Behind-the-scenes build videos</li>
        <li>Fee calculators, maker spotlights, and plenty of sage-green aesthetics</li>
        <li>The first public product listings going live</li>
      </ul>
      <p>Follow the journey on Instagram or TikTok – and if you're a maker, come say hello on Discord.</p>

      <h2>Keep More of What You Make</h2>
      <p>Pasture isn't just another marketplace. It's a movement toward fairer fees, faster money, and louder maker voices.</p>

      <p>Whether you're selling your first ceramic mug or your five-hundredth vintage blazer, you deserve a platform that celebrates – and compensates – your craft.</p>

      <p><strong>Welcome to Pasture.</strong></p>
      <p><strong>Let's grow something great together.</strong></p>

      <p>Questions? Drop us a line at hello@wearepasture.uk or DM @wearepasture</p>
    `},{slug:"why-pasture-fees-are-lower-and-fairer",title:"Why Pasture Fees Are Lower (and Fairer) Than the Big Marketplace",metaDescription:"We break down exactly how Pasture's fees, ads, payouts and policies compare to the marketplace everyone knows – and why UK makers are switching.",date:"2024-01-15",author:"Pasture Team",tags:["UK handmade marketplace","lower fees than Etsy","instant payouts","fair marketplace","Pasture vs big platform","seller fee calculator"],content:`
      <p>If you've ever sold handmade or vintage goods online, you've probably felt the sting of confusing fee structures, surprise ads, and money locked away for weeks. At Pasture we built a marketplace by makers, for makers – so we keep the rules transparent, the costs low, and the payouts fast. Below is an honest, numbers-first comparison between Pasture and the platform most UK sellers use today.</p>

      <h2>Listing & Up-front Costs</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>\xa30.16 per item, every 4 months (auto-renews).</li>
        <li>Mandatory off-site adverts once you hit a sales threshold – no opt-out.</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>\xa30 to list – unlimited items.</li>
        <li>No compulsory advertising programme.</li>
      </ul>
      
      <p><strong>Result:</strong> If you list 50 items, you save ~\xa324 per year before you've even made a sale.</p>

      <h2>Transaction Fees on a Typical \xa325 Sale</h2>
      <p>Basket: \xa325 item + \xa33.50 postage.</p>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>6.5% on item + postage = \xa31.85</li>
        <li>4% + \xa30.16 payment processing = \xa31.30</li>
        <li>Total \xa33.15 (11.0%)</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>5% on item only = \xa31.25</li>
        <li>Payment processing inside the 5%.</li>
        <li>Total \xa31.25 (5.0%)</li>
      </ul>
      
      <p><strong>Result:</strong> You keep an extra \xa31.90 on every \xa325 sale – that's 60% less in fees.</p>

      <h2>Payout Speed & Cost</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>Next-working-day as standard.</li>
        <li>Instant payout costs 1.5% (min \xa30.30).</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>1-working-day as standard.</li>
        <li>Instant payout is free via the Pasture Card (Stripe Issuing).</li>
      </ul>
      
      <p><strong>Result:</strong> Access your money faster and for free.</p>

      <h2>Ads & Promotions</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>12–15% fee on sales driven by off-site ads (mandatory if you're high-volume).</li>
        <li>In-site ads are pay-per-click auction.</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>0% for off-site ads – we don't run them.</li>
        <li>Optional \xa32/day featured listing (fixed price, seller opt-in).</li>
      </ul>
      
      <p><strong>Result:</strong> You control if and how much you spend on visibility.</p>

      <h2>Rules & Governance</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>Fee increases with 30 days' notice.</li>
        <li>Account suspension instant, opaque process.</li>
        <li>Mandatory branding rules (colours, wording).</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>Charter sellers lock 0% forever.</li>
        <li>Fee changes require trader-council vote.</li>
        <li>Written reason + 48 h appeal on suspension.</li>
        <li>Brand your shop however you like – link to your own site.</li>
      </ul>
      
      <p><strong>Result:</strong> You have a voice and due process.</p>

      <h2>Data & Analytics</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>Basic dashboard, no CSV export, no API.</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>Rich dashboard + CSV export + coming open API.</li>
      </ul>
      
      <p><strong>Result:</strong> Own your numbers and plug them into your own tools.</p>

      <h2>Support & Community</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>Ticket system, no SLA, public forums rarely moderated by staff.</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li><24 h SLA (usually same day).</li>
        <li>Live Discord + trader council that votes on policy.</li>
      </ul>
      
      <p><strong>Result:</strong> Questions answered fast by humans who make decisions.</p>

      <h2>The Bottom Line</h2>
      <p>On a \xa325 item + \xa33.50 postage you typically pay:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
          <tr style="background-color: #f3f4f6;">
            <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Platform</th>
            <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Total Fees</th>
            <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">You Keep</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #ddd;">Big marketplace</td>
            <td style="padding: 12px; border: 1px solid #ddd;">\xa33.15 (11.0%)</td>
            <td style="padding: 12px; border: 1px solid #ddd;">\xa322.35</td>
          </tr>
          <tr style="background-color: #f0f9ff;">
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>Pasture</strong></td>
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>\xa31.25 (5.0%)</strong></td>
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>\xa324.75</strong></td>
          </tr>
        </tbody>
      </table>

      <p>That's \xa31.90 extra in your pocket on every sale – and no surprise ads, no listing renewals, free instant payouts, plus a voice in the rules.</p>

      <p><strong>Ready to keep more of what you make?</strong></p>
      <p>Questions? Drop us a line at support@wearepasture.uk or DM @wearepasture</p>
    `}];function a(e){return r.find(t=>t.slug===e)}function o(){return r}},35340:(e,t,s)=>{"use strict";s.d(t,{$:()=>l});var r=s(25036),a=s(40646),o=s.n(a);function l(){return r.jsx("footer",{className:"bg-gray-900 text-white py-12",children:(0,r.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,r.jsxs)("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-8 mb-8",children:[(0,r.jsxs)("div",{children:[r.jsx("h3",{className:"font-semibold mb-4",children:"Shop"}),(0,r.jsxs)("ul",{className:"space-y-2 text-sm text-gray-400",children:[r.jsx("li",{children:r.jsx(o(),{href:"/shop",className:"hover:text-white",children:"Gifts"})}),r.jsx("li",{children:r.jsx(o(),{href:"/shop",className:"hover:text-white",children:"Fashion"})}),r.jsx("li",{children:r.jsx(o(),{href:"/shop",className:"hover:text-white",children:"Home & Living"})})]})]}),(0,r.jsxs)("div",{children:[r.jsx("h3",{className:"font-semibold mb-4",children:"Sell"}),(0,r.jsxs)("ul",{className:"space-y-2 text-sm text-gray-400",children:[r.jsx("li",{children:r.jsx(o(),{href:"/trader-signup",className:"hover:text-white",children:"Sell on Pasture"})}),r.jsx("li",{children:r.jsx(o(),{href:"/trader-signup",className:"hover:text-white",children:"Open a Shop"})})]})]}),(0,r.jsxs)("div",{children:[r.jsx("h3",{className:"font-semibold mb-4",children:"About"}),(0,r.jsxs)("ul",{className:"space-y-2 text-sm text-gray-400",children:[r.jsx("li",{children:r.jsx(o(),{href:"/blog",className:"hover:text-white",children:"Blog"})}),r.jsx("li",{children:r.jsx(o(),{href:"/our-story",className:"hover:text-white",children:"Our Story"})}),r.jsx("li",{children:r.jsx(o(),{href:"/careers",className:"hover:text-white",children:"Careers"})}),r.jsx("li",{children:r.jsx(o(),{href:"/press",className:"hover:text-white",children:"Press"})})]})]}),(0,r.jsxs)("div",{children:[r.jsx("h3",{className:"font-semibold mb-4",children:"Help"}),(0,r.jsxs)("ul",{className:"space-y-2 text-sm text-gray-400",children:[r.jsx("li",{children:r.jsx(o(),{href:"/help-center",className:"hover:text-white",children:"Help Center"})}),r.jsx("li",{children:r.jsx(o(),{href:"/contact",className:"hover:text-white",children:"Contact Us"})}),r.jsx("li",{children:r.jsx(o(),{href:"/help-center/tracking-order",className:"hover:text-white",children:"Shipping Info"})})]})]})]}),r.jsx("div",{className:"border-t border-gray-800 pt-8",children:(0,r.jsxs)("div",{className:"text-center space-y-2",children:[r.jsx("p",{className:"text-sm text-gray-400",children:"Made in the north east with love ❤️"}),r.jsx("p",{className:"text-sm text-gray-400",children:"\xa9 2024 Pasture. All rights reserved."})]})})]})})}},98892:(e,t,s)=>{"use strict";s.d(t,{h:()=>i});var r=s(86843);let a=(0,r.createProxy)(String.raw`C:\Users\john\Desktop\pasture web plat\components\layout\Header.tsx`),{__esModule:o,$$typeof:l}=a;a.default;let i=(0,r.createProxy)(String.raw`C:\Users\john\Desktop\pasture web plat\components\layout\Header.tsx#Header`)},48026:(e,t,s)=>{let{createProxy:r}=s(86843);e.exports=r("C:\\Users\\john\\Desktop\\pasture web plat\\node_modules\\next\\dist\\client\\link.js")},40646:(e,t,s)=>{e.exports=s(48026)}};