"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    userType: 'Buyer',
    subject: 'Other',
    message: '',
    priority: 'Normal',
    greggsItem: 'Sausage Roll'
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        userType: 'Buyer',
        subject: 'Other',
        message: '',
        priority: 'Normal',
        greggsItem: 'Sausage Roll'
      })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">☕️ Say Hello to Pasture</h1>
            <p className="text-xl">Built in Gosforth, fuelled by Greggs, powered by humans (not bots named Kevin).</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* How to Reach Us */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">How to Reach Us</h2>
            <p className="text-lg text-gray-700 mb-8">Pick your vibe – we're probably sipping coffee and replying faster than the Metro.</p>
            
            <div className="space-y-6">
              {/* Email */}
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">1️⃣</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email (Fastest)</h3>
                    <a href="mailto:support@wearepasture.co.uk" className="text-primary font-semibold text-lg hover:underline">
                      support@wearepasture.co.uk
                    </a>
                    <p className="text-gray-600 mt-2">Average reply: &lt;24h (usually same day unless the sausage rolls run out).</p>
                  </div>
                </div>
              </div>

              {/* Social DMs */}
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">2️⃣</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Social DMs</h3>
                    <p className="text-gray-700 mb-2">Instagram / TikTok / Twitter: <a href="https://instagram.com/wearepasture" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">@wearepasture</a></p>
                    <p className="text-gray-600">DMs open Mon–Fri 9–5 (we do sleep).</p>
                  </div>
                </div>
              </div>

              {/* Discord */}
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">3️⃣</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Discord (Live Chat)</h3>
                    <p className="text-gray-700 mb-2">Join our server → #help-desk – real humans, real-time.</p>
                    <p className="text-gray-600">Invite link (expires in 24h – refresh if needed).</p>
                  </div>
                </div>
              </div>

              {/* Post */}
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">4️⃣</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Post / Pigeon / Carrier Sausage</h3>
                    <p className="text-gray-700">We Are Pasture Limited</p>
                    <p className="text-gray-700">Gosforth Office, Chilli Road</p>
                    <p className="text-gray-700">Newcastle upon Tyne, NE3</p>
                    <p className="text-gray-600 mt-2">(Yes, we accept postcards and glitter.)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Before You Hit Send */}
          <section className="mb-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Before You Hit Send</h2>
            <p className="text-lg text-gray-700 mb-4">Quick links to solve 90% of questions:</p>
            <ul className="space-y-2 text-gray-700">
              <li>• <Link href="/help-center/how-fees-work" className="text-primary hover:underline">Fees explained</Link> – 5% total, no surprises</li>
              <li>• <Link href="/help-center/tracking-order" className="text-primary hover:underline">How to track an order</Link> – live courier link</li>
              <li>• <Link href="/help-center/returns-refunds-customer" className="text-primary hover:underline">Returns 101</Link> – 14-day no-quibble</li>
              <li>• <Link href="/help-center/join-wait-list" className="text-primary hover:underline">Seller wait-list</Link> – join the queue</li>
            </ul>
          </section>

          {/* Contact Form */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Form (Fun One)</h2>
            <p className="text-lg text-gray-700 mb-6">All fields required – emojis encouraged.</p>
            
            {submitted ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-green-900 mb-4">Thanks for reaching out!</h3>
                <p className="text-lg text-green-700 mb-4">
                  "Thanks! We've received your message and will reply within 24h (sooner if it's 🔥). Meanwhile, grab a coffee – you've earned it."
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8 border-2 border-primary/20">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Name / Handle 🧑‍🎨 *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Email 📧 *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  {/* User Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      I am a... *
                    </label>
                    <select
                      required
                      value={formData.userType}
                      onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option>Buyer</option>
                      <option>Seller</option>
                      <option>Curious Human</option>
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Subject *
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option>Fees</option>
                      <option>Order</option>
                      <option>Tech</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Message (min 10 words, max 280 – tweet-sized) *
                    </label>
                    <textarea
                      required
                      rows={4}
                      minLength={10}
                      maxLength={280}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                    <p className="text-sm text-gray-500 mt-1">{formData.message.length}/280 characters</p>
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Priority *
                    </label>
                    <select
                      required
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option>🔥 Urgent</option>
                      <option>😐 Normal</option>
                      <option>🐌 Just saying hi</option>
                    </select>
                  </div>

                  {/* Greggs Item */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Fave Greggs item? (purely scientific) *
                    </label>
                    <select
                      required
                      value={formData.greggsItem}
                      onChange={(e) => setFormData({ ...formData, greggsItem: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option>Sausage Roll</option>
                      <option>Vegan Roll</option>
                      <option>Coffee</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-4 px-8 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors"
                  >
                    Send Message →
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Response Times */}
          <section className="mb-16 bg-white rounded-lg shadow-sm p-8 border-2 border-primary/20">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Response Times</h2>
            <div className="space-y-3 text-lg text-gray-700">
              <p><span className="font-semibold">🔥 Urgent:</span> &lt;4h (lost order, payout panic)</p>
              <p><span className="font-semibold">😐 Normal:</span> &lt;24h (general Qs)</p>
              <p><span className="font-semibold">🐌 Hi:</span> &lt;48h (love letters, memes)</p>
            </div>
          </section>

          {/* Complaints & Praise */}
          <section className="mb-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Complaints & Praise</h2>
            <p className="text-lg text-gray-700 mb-4">We love praise – it keeps the coffee flowing.</p>
            <p className="text-lg text-gray-700 mb-4">If we mess up, tell us. We'll fix it fast and learn publicly on our changelog.</p>
            <p className="text-lg text-gray-700">Email: <a href="mailto:complaints@wearepasture.co.uk" className="text-primary font-semibold hover:underline">complaints@wearepasture.co.uk</a> – goes straight to the founder's inbox (no bots, no filter).</p>
          </section>

          {/* Still Stuck? */}
          <section className="mb-16">
            <div className="bg-white rounded-lg shadow-sm p-8 border-2 border-primary/20 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Stuck?</h2>
              <p className="text-lg text-gray-700 mb-4">Tweet us a screenshot – sometimes public shaming works faster. 😉</p>
              <a href="https://twitter.com/wearepasture" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold text-lg hover:underline">@wearepasture</a>
            </div>
          </section>

          {/* Final Promise */}
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-8 text-white text-center">
            <p className="text-2xl font-bold mb-4">Final promise:</p>
            <p className="text-lg mb-2">Real human replies, same-day most days, always within 24h.</p>
            <p className="text-lg">If we miss it, we'll send you a free coffee voucher – because everyone deserves a second shot. ☕️💚</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}


