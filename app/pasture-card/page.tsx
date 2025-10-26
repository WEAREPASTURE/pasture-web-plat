"use client"

import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { 
  CreditCard, 
  Zap, 
  Shield, 
  Gift, 
  CheckCircle, 
  Clock,
  Instagram,
  ArrowRight,
  Star,
  Coffee,
  Smartphone
} from 'lucide-react'

export default function PastureCardPage() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleWaitlistSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    try {
      // Mock waitlist signup - in production, integrate with email service
      console.log('Waitlist signup:', email)
      setIsSubscribed(true)
      setEmail('')
    } catch (error) {
      console.error('Error signing up for waitlist:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-8">
              <CreditCard className="w-10 h-10 text-green-600" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              The Pasture Card
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Built in Gosforth, fuelled by Greggs – coming to a wallet near you.
            </p>

            {/* Card Preview */}
            <div className="relative max-w-md mx-auto mb-12">
              <div className="transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <svg width="375" height="236" viewBox="0 0 750 471" className="w-full h-auto shadow-2xl rounded-2xl">
                  {/* White card background */}
                  <rect width="750" height="471" rx="35" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="2"/>

                  {/* Sage-green swoosh (bottom-left to top-right) */}
                  <path d="M-50 400 Q375 235 800 50" stroke="#A7C4A0" strokeWidth="80" strokeLinecap="round" fill="none" opacity="0.85"/>

                  {/* Visa logo (bottom-right) */}
                  <g transform="translate(620 380)">
                    <path d="M0 0 L15 0 L20 10 L25 0 L40 0 L35 15 L25 30 L20 15 L15 30 L5 15 Z" fill="#1A1F71"/>
                    <text x="45" y="20" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#1A1F71">VISA</text>
                  </g>

                  {/* Card number (mock) */}
                  <text x="60" y="320" fontFamily="Courier New" fontSize="28" letterSpacing="3" fill="#333">5425 1337 2026 0505</text>

                  {/* Holder name */}
                  <text x="60" y="370" fontFamily="Arial" fontSize="18" fill="#333">@PASTURE MAKER</text>

                  {/* Expiry + CVC (mock) */}
                  <text x="60" y="410" fontFamily="Arial" fontSize="14" fill="#333">02/26   CVC 123</text>

                  {/* Pasture logo (first letter P as mock logo) */}
                  <circle cx="60" cy="80" r="25" fill="#A7C4A0"/>
                  <text x="60" y="87" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">P</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What is the Pasture Card Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              What is the Pasture Card?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A sage-green (of course) Visa debit card that plugs straight into your Pasture dashboard.
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
              No 3-day waits, no hidden fees, no "instant payout surcharges".
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4 font-semibold">
              Just your money, in your hand, the second you make a sale.
            </p>
          </div>
        </div>
      </div>

      {/* Why We're Building It Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why We're Building It
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              We asked 47 makers in Newcastle what they hated most about selling online.
            </p>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <div className="text-left max-w-2xl mx-auto">
                <div className="flex items-start mb-4">
                  <span className="text-2xl font-bold text-red-500 mr-4">#1</span>
                  <p className="text-lg text-gray-700">"Waiting 3 days for my own money."</p>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl font-bold text-red-500 mr-4">#2</span>
                  <p className="text-lg text-gray-700">"Paying extra for the privilege."</p>
                </div>
              </div>
            </div>

            <p className="text-xl text-gray-600 mb-8">
              So we built the first UK marketplace debit card that:
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Pays you instantly</h3>
                <p className="text-gray-600">(0% fee, 0% interest)</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Works anywhere</h3>
                <p className="text-gray-600">Visa Debit is accepted (coffee, clay, rent)</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">1% cashback</h3>
                <p className="text-gray-600">in Pasture credits on every tap</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              How It Works (Coming Soon)
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sell something</h3>
              <p className="text-gray-600">→ money lands in your Pasture balance instantly.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Top-up your card</h3>
              <p className="text-gray-600">→ drag slider, hit "Load". Done.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Tap, swipe, or pay</h3>
              <p className="text-gray-600">→ spend your earnings before the Metro arrives.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Perks Section */}
      <div className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Perks You'll Get (All Free)
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">£0 issue fee</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">£0 top-up fee</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">£0 UK spend fee</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">1% cashback in Pasture fee-credits</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">Sage-green card + custom name</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                <span className="text-lg text-gray-700">(your handle embossed)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Timeline</h2>
          </div>

          <div className="space-y-8">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-6">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Sign-up opens: Q2 2026</h3>
                <p className="text-gray-600">(Charter Makers first)</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-6">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Virtual card: instantly</h3>
                <p className="text-gray-600">in your dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-6">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Physical card: posted within 5 days</h3>
                <p className="text-gray-600">(sage-green, obviously)</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-6">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Public rollout: Q3 2026</h3>
                <p className="text-gray-600">(all verified sellers)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Waitlist Signup Section */}
      <div className="py-16 bg-gradient-to-r from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Sign-Up (Coming Soon)
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join the wait-list and we'll email you the second the card goes live.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleWaitlistSignup} className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center"
                >
                  Join Waitlist
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-white/20 rounded-lg p-6 max-w-md mx-auto">
              <CheckCircle className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">You're on the list!</h3>
              <p className="text-green-100">We'll email you when the Pasture Card goes live.</p>
            </div>
          )}
        </div>
      </div>

      {/* Small Print Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Small Print (But Friendly)
          </h2>
          
          <div className="space-y-6 text-gray-700">
            <p className="text-lg">
              Must be a verified Pasture seller (no drop-shippers, no AI art)
            </p>
            <p className="text-lg">
              Repaid only on success – if you never hit £1k sales, you never repay the card set-up cost (it's on us)
            </p>
            <p className="text-lg">
              Built on Stripe Issuing – we're not a bank, we just make banks look slow
            </p>
          </div>
        </div>
      </div>

      {/* Terms & Conditions Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Terms & Conditions
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-8">
            <div className="space-y-6 text-sm text-gray-700">
              <p>
                <strong>Pasture Card</strong> is a Visa debit card issued by <strong>Stripe Payments UK Limited</strong>, an electronic money institution authorised by the Financial Conduct Authority (firm reference number: 900461) for the issuing of electronic money.
              </p>
              
              <p>
                Cards are issued under the Visa card scheme pursuant to a licence from Visa Europe Limited.
              </p>
              
              <p>
                <strong>We Are Pasture Limited</strong> is not a bank – we simply provide access to the card.
              </p>
              
              <p>
                Card is free to issue and free to spend in GBP; foreign ATM/spend fees apply per Visa's schedule.
              </p>
              
              <p>
                1% cashback is paid in Pasture fee-credits (not cash) and can only be used on the marketplace.
              </p>
              
              <p>
                Instant top-ups are from your Pasture seller balance; funds are not protected by the FSCS but are held in segregated Stripe accounts.
              </p>
              
              <p>
                <strong>Repayment trigger:</strong> if your business turnover exceeds £50,000 within 18 months of card issue, you'll repay the £20 card set-up cost (interest-free).
              </p>
              
              <p>
                <strong>Eligibility:</strong> verified Pasture seller, 18+, UK resident, no mass-produced goods.
              </p>
              
              <p>
                Full T&Cs: provided at card activation; Stripe Issuing T&Cs and Visa Rules also apply.
              </p>
              
              <p>
                <strong>PCI DSS:</strong> we use Stripe Checkout → SAQ-A scope, no card data touches our servers.
              </p>
              
              <p>
                <strong>Questions:</strong> <a href="mailto:help@wearepasture.co.uk" className="text-green-600 hover:text-green-700 underline">help@wearepasture.co.uk</a> – we reply &lt;24h.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Still Curious Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Still Curious?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            DM us on Instagram – we'll send you a sneak-peek GIF of the card being printed (it's very satisfying).
          </p>
          
          <a
            href="https://instagram.com/pasturemarketplace"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300"
          >
            <Instagram className="w-5 h-5 mr-2" />
            Follow us on Instagram
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="py-12 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg mb-4">
            Built with love in Gosforth, fuelled by sausage rolls, powered by makers.
          </p>
          <p className="text-2xl font-bold text-green-400">
            Welcome to the Pasture Card – your money, your way, your Greggs.
          </p>
        </div>
      </div>
    </div>
  )
}
