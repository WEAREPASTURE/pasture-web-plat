export interface BlogPost {
  slug: string
  title: string
  metaDescription: string
  date: string
  author: string
  content: string
  tags: string[]
  featuredImage?: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'from-gosforth-to-global',
    title: 'From Gosforth to Global: Why Pasture Started in a Shoebox Office (and Too Many Sausage Rolls)',
    metaDescription: 'Built in Newcastle, not Silicon Valley. Pasture is being coded in a tiny room in Gosforth, fuelled by Greggs coffee and the belief that makers deserve better.',
    date: new Date().toISOString().split('T')[0],
    author: 'Pasture Team',
    tags: ['Newcastle marketplace', 'UK maker platform', 'Geordie creatives', 'lower fees Newcastle', 'support local makers', 'Pasture Newcastle'],
    content: `
      <p>I'm writing this at 9:30 pm, still buzzing from too much coffee and the smell of sausage rolls drifting out of the Gosforth office (rent: £350, shoebox confirmed). Somewhere between lines of code I realised: Newcastle's creatives are paying 11% just to exist online. That's when it hit me – we can do better.</p>

      <h2>Built in Newcastle, Not Silicon Valley</h2>
      <p>Pasture is being coded in a tiny room in Gosforth, fuelled by Greggs coffee and copious amounts of caffeine. Every design decision starts with the same question:</p>
      
      <p><strong>"Does this help a maker in Heaton?"</strong></p>
      
      <p>If it doesn't, we scrap it.</p>

      <h3>Examples that made the cut:</h3>
      <ul>
        <li><strong>£0 to list</strong> – because £350 rent is enough.</li>
        <li><strong>5% total fee</strong> – because 11% is a second rent.</li>
        <li><strong>Free instant payouts</strong> – because waiting 3 days for your own money feels archaic.</li>
        <li><strong>Same-day support</strong> – because shouting at a chatbot gets old fast.</li>
      </ul>

      <h2>The Greggs Test</h2>
      <p>Last week a jeweller DM'd me:</p>
      <p><em>"I paid £312 in fees last month – my rent is £350. That's not a business model, that's a second landlord."</em></p>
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
    `
  },
  {
    slug: 'welcome-to-pasture',
    title: 'Welcome to Pasture – The Marketplace That Puts Makers First',
    metaDescription: 'A UK-only marketplace designed by makers, for makers. Lower fees, faster payouts, transparent rules, and absolutely no hidden adverts.',
    date: new Date().toISOString().split('T')[0],
    author: 'Pasture Team',
    tags: ['UK handmade marketplace', 'welcome to Pasture', 'maker-first platform', 'fair fees UK', 'support local makers'],
    content: `
      <p>If you've ever lost an afternoon down a rabbit-hole of handmade candles, hand-thrown pottery, or one-of-a-kind vintage finds, you already know the magic of British creativity. The problem? Selling it online can feel like shouting into a very expensive, very crowded room.</p>

      <p>That's why we built Pasture – a UK-only marketplace designed by makers, for makers. Lower fees, faster payouts, transparent rules, and absolutely no hidden adverts. Just real people, real products, and a platform that works for you, not against you.</p>

      <h2>Why We're Different</h2>
      <ul>
        <li><strong>£0 to list</strong> – unlimited items, no renewal fees</li>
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
    `
  },
  {
    slug: 'why-pasture-fees-are-lower-and-fairer',
    title: 'Why Pasture Fees Are Lower (and Fairer) Than the Big Marketplace',
    metaDescription: 'We break down exactly how Pasture\'s fees, ads, payouts and policies compare to the marketplace everyone knows – and why UK makers are switching.',
    date: '2024-01-15',
    author: 'Pasture Team',
    tags: ['UK handmade marketplace', 'lower fees than Etsy', 'instant payouts', 'fair marketplace', 'Pasture vs big platform', 'seller fee calculator'],
    content: `
      <p>If you've ever sold handmade or vintage goods online, you've probably felt the sting of confusing fee structures, surprise ads, and money locked away for weeks. At Pasture we built a marketplace by makers, for makers – so we keep the rules transparent, the costs low, and the payouts fast. Below is an honest, numbers-first comparison between Pasture and the platform most UK sellers use today.</p>

      <h2>Listing & Up-front Costs</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>£0.16 per item, every 4 months (auto-renews).</li>
        <li>Mandatory off-site adverts once you hit a sales threshold – no opt-out.</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>£0 to list – unlimited items.</li>
        <li>No compulsory advertising programme.</li>
      </ul>
      
      <p><strong>Result:</strong> If you list 50 items, you save ~£24 per year before you've even made a sale.</p>

      <h2>Transaction Fees on a Typical £25 Sale</h2>
      <p>Basket: £25 item + £3.50 postage.</p>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>6.5% on item + postage = £1.85</li>
        <li>4% + £0.16 payment processing = £1.30</li>
        <li>Total £3.15 (11.0%)</li>
      </ul>
      
      <h3>Pasture:</h3>
      <ul>
        <li>5% on item only = £1.25</li>
        <li>Payment processing inside the 5%.</li>
        <li>Total £1.25 (5.0%)</li>
      </ul>
      
      <p><strong>Result:</strong> You keep an extra £1.90 on every £25 sale – that's 60% less in fees.</p>

      <h2>Payout Speed & Cost</h2>
      
      <h3>Big Marketplace:</h3>
      <ul>
        <li>Next-working-day as standard.</li>
        <li>Instant payout costs 1.5% (min £0.30).</li>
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
        <li>Optional £2/day featured listing (fixed price, seller opt-in).</li>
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
      <p>On a £25 item + £3.50 postage you typically pay:</p>
      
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
            <td style="padding: 12px; border: 1px solid #ddd;">£3.15 (11.0%)</td>
            <td style="padding: 12px; border: 1px solid #ddd;">£22.35</td>
          </tr>
          <tr style="background-color: #f0f9ff;">
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>Pasture</strong></td>
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>£1.25 (5.0%)</strong></td>
            <td style="padding: 12px; border: 1px solid #ddd;"><strong>£24.75</strong></td>
          </tr>
        </tbody>
      </table>

      <p>That's £1.90 extra in your pocket on every sale – and no surprise ads, no listing renewals, free instant payouts, plus a voice in the rules.</p>

      <p><strong>Ready to keep more of what you make?</strong></p>
      <p>Questions? Drop us a line at support@wearepasture.uk or DM @wearepasture</p>
    `
  }
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
}
