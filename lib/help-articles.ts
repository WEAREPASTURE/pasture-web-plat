export interface HelpArticle {
  id: string
  title: string
  category: 'general' | 'seller' | 'customer'
  description: string
  content: string
  tags: string[]
  slug: string
}

export const helpArticles: HelpArticle[] = [
  // GENERAL ARTICLES
  {
    id: 'general-1',
    title: 'What is Pasture?',
    category: 'general',
    description: 'A quick hello and overview of the platform.',
    content: 'Pasture is a UK-only online marketplace for handmade, vintage and small-batch goods. We handle payments, shipping labels and payouts so makers can focus on making.',
    tags: ['about', 'marketplace', 'UK', 'handmade'],
    slug: 'what-is-pasture'
  },
  {
    id: 'general-2',
    title: 'How Fees Work',
    category: 'general',
    description: 'Transparent breakdown of our 5% fee.',
    content: 'Sellers pay 0% until £1k lifetime sales, then 5% of item price (postage excluded). No listing fees, no forced ads, no surprises.',
    tags: ['fees', '5%', 'pricing'],
    slug: 'how-fees-work'
  },
  {
    id: 'general-3',
    title: 'Charter Maker Programme',
    category: 'general',
    description: 'Lifetime 0% fees for our founding sellers.',
    content: 'Our first 20 verified sellers get 0% platform fees for life and a seat on the trader council.',
    tags: ['charter', '0% fees', 'founding sellers'],
    slug: 'charter-maker-programme'
  },
  {
    id: 'general-4',
    title: 'Safety & Trust',
    category: 'general',
    description: 'How we keep buyers and sellers safe.',
    content: 'Stripe-powered payments, KYC verification, dispute resolution team, buyer/seller ratings.',
    tags: ['trust', 'safety', 'KYC'],
    slug: 'safety-and-trust'
  },
  {
    id: 'general-5',
    title: 'Contact Us',
    category: 'general',
    description: 'Fastest ways to reach support.',
    content: 'Email support@wearepasture.co.uk (24h SLA) or DM @wearepasture on Instagram (Mon-Fri 9-5).',
    tags: ['contact', 'support', 'help'],
    slug: 'contact-us'
  },
  {
    id: 'general-6',
    title: 'Cookie Policy',
    category: 'general',
    description: 'What we track and why.',
    content: 'Essential cookies for login/cart, analytics cookies for site stats, no third-party ads. Full policy available in our privacy section.',
    tags: ['cookies', 'GDPR', 'privacy'],
    slug: 'cookie-policy'
  },
  {
    id: 'general-7',
    title: 'Privacy Policy',
    category: 'general',
    description: 'How we handle your data.',
    content: 'We store email, address, order history; share only with Stripe for payments. Full policy available in our terms section.',
    tags: ['privacy', 'GDPR', 'data'],
    slug: 'privacy-policy'
  },
  {
    id: 'general-8',
    title: 'Terms of Service',
    category: 'general',
    description: 'The legal stuff in plain English.',
    content: 'You must be 18+, ship from UK, own the rights to your items. Full T&Cs available in our terms section.',
    tags: ['TOS', 'terms', 'legal'],
    slug: 'terms-of-service'
  },
  {
    id: 'general-9',
    title: 'Accessibility Statement',
    category: 'general',
    description: 'Our commitment to inclusive design.',
    content: 'WCAG 2.1 AA compliant, keyboard navigation, alt text, high-contrast mode toggle.',
    tags: ['accessibility', 'WCAG', 'inclusive'],
    slug: 'accessibility-statement'
  },
  {
    id: 'general-10',
    title: 'Sustainability Promise',
    category: 'general',
    description: 'How we reduce environmental impact.',
    content: 'Carbon-neutral hosting, paperless payouts, encourage reused packaging, local shipping labels.',
    tags: ['sustainability', 'eco', 'green'],
    slug: 'sustainability-promise'
  },
  
  // SELLER ARTICLES
  {
    id: 'seller-1',
    title: 'How to Join the Wait-List',
    category: 'seller',
    description: 'First step to selling on Pasture.',
    content: 'Fill the form at sellers.wearepasture.co.uk → we\'ll email you within 48h with next steps (ID docs, Stripe onboard).',
    tags: ['wait-list', 'join', 'seller'],
    slug: 'join-wait-list'
  },
  {
    id: 'seller-2',
    title: 'Seller Dashboard Tour',
    category: 'seller',
    description: 'Quick walk-through of your back-office.',
    content: 'Home = KPIs, Orders = manage shipments, Listings = add/edit, Payouts = money out, Analytics = views vs sales.',
    tags: ['dashboard', 'tour', 'seller'],
    slug: 'seller-dashboard-tour'
  },
  {
    id: 'seller-3',
    title: 'Listing Guidelines',
    category: 'seller',
    description: 'What can (and can\'t) be sold.',
    content: 'Handmade, vintage (>20 yrs), small-batch only. No AI art, no drop-ship, no mass-produced imports. Full rules available.',
    tags: ['guidelines', 'handmade', 'vintage'],
    slug: 'listing-guidelines'
  },
  {
    id: 'seller-4',
    title: 'Photo Tips for Makers',
    category: 'seller',
    description: 'Shoot like a pro with your phone.',
    content: 'Use natural light, plain background, shoot 3 angles + 1 detail, edit brightness only.',
    tags: ['photos', 'phone', 'tips'],
    slug: 'photo-tips-for-makers'
  },
  {
    id: 'seller-5',
    title: 'How Fees Are Calculated',
    category: 'seller',
    description: 'Transparent 5% example.',
    content: 'Example £25 item → £1.25 fee (postage excluded). Charter Makers pay 0% for life.',
    tags: ['fees', 'calculation', 'example'],
    slug: 'how-fees-calculated'
  },
  {
    id: 'seller-6',
    title: 'Instant Payouts with Pasture Card',
    category: 'seller',
    description: 'Spend earnings immediately.',
    content: 'Apply in dashboard → virtual card issued → top-up from sales → spend anywhere Visa Debit is accepted.',
    tags: ['instant payout', 'card', 'spend'],
    slug: 'instant-payouts-card'
  },
  {
    id: 'seller-7',
    title: 'Shipping Labels & Dispatch',
    category: 'seller',
    description: 'Print labels in 2 clicks.',
    content: 'Buy Royal Mail or Hermes label at cost price, print at home, mark dispatched → buyer notified automatically.',
    tags: ['shipping', 'labels', 'dispatch'],
    slug: 'shipping-labels-dispatch'
  },
  {
    id: 'seller-8',
    title: 'Handling Returns',
    category: 'seller',
    description: 'Keep buyers happy without the headache.',
    content: 'Buyer has 14 days to return. You can offer free returns or buyer pays. We generate the label and refund automatically.',
    tags: ['returns', 'refund', 'happy buyer'],
    slug: 'handling-returns'
  },
  {
    id: 'seller-9',
    title: 'Charter Maker Benefits',
    category: 'seller',
    description: 'Lifetime 0% + council vote.',
    content: 'Charter Makers receive:\n\n• 0% platform fee for life\n• Early access to new tools\n• Seat on trader council (policy votes)\n• Priority support',
    tags: ['charter', 'benefits', '0%'],
    slug: 'charter-maker-benefits'
  },
  {
    id: 'seller-10',
    title: 'Promoting Your Shop',
    category: 'seller',
    description: 'Drive traffic without paying ads.',
    content: 'Use Instagram Reels, TikTok process videos, add shop link in bio, tag @wearepasture for reposts.',
    tags: ['promote', 'social', 'traffic'],
    slug: 'promoting-your-shop'
  },
  
  // CUSTOMER ARTICLES
  {
    id: 'customer-1',
    title: 'How to Buy on Pasture',
    category: 'customer',
    description: 'Basket to doorstep in 4 steps.',
    content: 'Browse → Add to cart → Checkout (email magic link) → Track order. Done.',
    tags: ['buy', 'basket', 'checkout'],
    slug: 'how-to-buy'
  },
  {
    id: 'customer-2',
    title: 'Creating an Account',
    category: 'customer',
    description: 'Magic link, no password needed.',
    content: 'Enter email at checkout → click link → account auto-created. You can add a password later.',
    tags: ['account', 'magic link', 'login'],
    slug: 'creating-account'
  },
  {
    id: 'customer-3',
    title: 'Tracking My Order',
    category: 'customer',
    description: 'Real-time updates.',
    content: 'Click tracking link in email or log in → "My Orders" → live status + courier tracking number.',
    tags: ['track', 'order', 'status'],
    slug: 'tracking-order'
  },
  {
    id: 'customer-4',
    title: 'Returns & Refunds',
    category: 'customer',
    description: '14-day no-quibble returns.',
    content: 'Log in → "My Orders" → "Request Return" → print label → drop at Post Office → refund in 3-5 days.',
    tags: ['return', 'refund', 'label'],
    slug: 'returns-refunds-customer'
  },
  {
    id: 'customer-5',
    title: 'Contacting a Seller',
    category: 'customer',
    description: 'Message before/after purchase.',
    content: 'Click "Message Seller" on listing or order page – replies usually within 24h.',
    tags: ['message', 'seller', 'contact'],
    slug: 'contacting-seller'
  },
  {
    id: 'customer-6',
    title: 'Leaving a Review',
    category: 'customer',
    description: 'Help other buyers (and the maker).',
    content: 'Go to "My Orders" → "Leave Review" – 5 stars + photo if you like. Reviews appear instantly.',
    tags: ['review', 'stars', 'photo'],
    slug: 'leaving-review'
  },
  {
    id: 'customer-7',
    title: 'Wishlist & Favourites',
    category: 'customer',
    description: 'Save items for later.',
    content: 'Heart icon on any listing – builds a private wishlist you can share or keep secret.',
    tags: ['wishlist', 'favourites', 'save'],
    slug: 'wishlist-favourites'
  },
  {
    id: 'customer-8',
    title: 'Gift Options',
    category: 'customer',
    description: 'Send direct without prices.',
    content: 'Tick "This is a gift" at checkout – we hide prices and include a gift note. No extra cost.',
    tags: ['gift', 'note', 'hide price'],
    slug: 'gift-options'
  },
  {
    id: 'customer-9',
    title: 'Sizing & Material Info',
    category: 'customer',
    description: 'Read before you buy.',
    content: 'Every listing has measurements, material, care instructions – if it\'s missing, message the seller.',
    tags: ['sizing', 'material', 'care'],
    slug: 'sizing-material-info'
  },
  {
    id: 'customer-10',
    title: 'Staying Safe Online',
    category: 'customer',
    description: 'Spot scams and fake shops.',
    content: 'Only buy via Pasture checkout, never bank transfer. Check seller reviews and "verified" badge. Report suspicious listings instantly.',
    tags: ['safe', 'scam', 'report'],
    slug: 'staying-safe-online'
  }
]

// Helper functions
export function getAllArticles(): HelpArticle[] {
  return helpArticles
}

export function getArticleBySlug(slug: string): HelpArticle | undefined {
  return helpArticles.find(article => article.slug === slug)
}

export function getArticlesByCategory(category: 'general' | 'seller' | 'customer'): HelpArticle[] {
  return helpArticles.filter(article => article.category === category)
}

export function searchArticles(query: string): HelpArticle[] {
  const lowerQuery = query.toLowerCase()
  return helpArticles.filter(article => 
    article.title.toLowerCase().includes(lowerQuery) ||
    article.description.toLowerCase().includes(lowerQuery) ||
    article.content.toLowerCase().includes(lowerQuery) ||
    article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}
