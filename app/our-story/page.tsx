"use client"

import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Story</h1>
            <p className="text-2xl">🥐⚡️🎨</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <article className="prose prose-lg max-w-none">
            {/* The £350 Shoebox */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The £350 Shoebox</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                I'm [Your Name], still in the same Gosforth office that costs £350 a month and smells like yesterday's Greggs coffee. 🙋‍♂️ One night in 2024 a mate DM'd me:
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-4 my-6 bg-gray-50 rounded-r-lg">
                <p className="text-xl font-medium text-gray-900 italic">
                  "Sold £400 of mugs. Fees nicked £120. Rent's £350. Same mugs, different maths." 💸
                </p>
              </blockquote>
              <p className="text-lg text-gray-700 leading-relaxed">
                That was the light-bulb – not Silicon Valley sparkle, just a Geordie realisation that 11% fees are basically a second landlord. 🏠💔
              </p>
            </section>

            {/* Sausage Roll Start-Up */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🥐 Sausage Roll Start-Up</h2>
              <ul className="space-y-3 text-lg text-gray-700">
                <li><strong>Business plan?</strong> Scribbled on a Greggs receipt.</li>
                <li><strong>Capital?</strong> Personal savings + too many £1.40 coffees.</li>
                <li><strong>HQ?</strong> Shoebox with a view of the Metro line.</li>
                <li><strong>Motto?</strong> "If it doesn't help someone on Chilli Road, scrap it." 🚇</li>
              </ul>
            </section>

            {/* Why We Built It */}
            <section className="mb-12 bg-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">😤 Why We Built It</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li>Tired of seeing makers pay more in fees than rent.</li>
                <li>Tired of 3-day payout holds and "policy updates" at 3 a.m.</li>
                <li>Tired of shouting "howay man" at chatbots named Kevin.</li>
              </ul>
              <p className="text-lg text-gray-700 mt-6">
                So we coded Pasture – a place where creativity grazes without being milked dry. 🐄✂️
              </p>
            </section>

            {/* What We Actually Do */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">✅ What We Actually Do</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <p className="text-4xl mb-3">🎉</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">£0 to list</h3>
                  <p className="text-gray-700">Unlimited items, no renewal tricks.</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <p className="text-4xl mb-3">🧮</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">5% total fee</h3>
                  <p className="text-gray-700">(postage excluded) – no hidden maths.</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <p className="text-4xl mb-3">⚡️</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Free instant payouts</h3>
                  <p className="text-gray-700">Get paid when you want, not when they want.</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                  <p className="text-4xl mb-3">💬❤️</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Same-day support</h3>
                  <p className="text-gray-700">Real humans, not bots pretending to care.</p>
                </div>
              </div>
            </section>

            {/* Who We're For */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🧵🪑 Who We're For</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Makers, menders, midnight potters – anyone who makes real things with their hands (or small-batch vintage finds) and ships from a UK address.
              </p>
              <p className="text-lg text-gray-700">
                No drop-shippers, no AI posters, no mass-produced imports. 🚫🤖
              </p>
            </section>

            {/* The Charter Makers */}
            <section className="mb-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🏆 The Charter Makers</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Our first 20 sellers are mostly within a 30-minute Metro ride.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                They get 0% fees for life, early tools, and a seat on the trader council that votes on any major policy change.
              </p>
              <p className="text-lg text-gray-700">
                If it works for them, it'll work for Worthing. 🚇🌍
              </p>
            </section>

            {/* What Success Looks Like */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🌱 What Success Looks Like</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li>A ceramicist in Byker pays rent without selling a kidney.</li>
                <li>A student in Jesmond funds their degree without begging algorithms.</li>
                <li>A grandad in Gateshead flogs restored radios without learning HTML.</li>
              </ul>
              <p className="text-xl font-bold text-gray-900 mt-6">
                Keep more of what you make – simple, but seismic. 🌪️
              </p>
            </section>

            {/* How to Join In */}
            <section className="mb-12 bg-gray-100 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🙌 How to Join In</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li><strong>Shop:</strong> wearepasture.co.uk – opens later this year.</li>
                <li><strong>Sell:</strong> sellers.wearepasture.co.uk – wait-list open (we're still building, but you'll be first).</li>
                <li><strong>Follow:</strong> @wearepasture – behind-the-scenes from the Gosforth shoebox. 📸</li>
                <li><strong>Say hi:</strong> DM us – coffee (from Greggs) is on us. ☕️🥐</li>
              </ul>
            </section>

            {/* The Dream */}
            <section className="mb-12 text-center bg-gradient-to-r from-primary to-primary/80 rounded-lg p-12 text-white">
              <h2 className="text-3xl font-bold mb-6">🌈 The Dream</h2>
              <p className="text-xl leading-relaxed mb-4">
                Newcastle gave the world the steam engine and the light-bulb moment.
              </p>
              <p className="text-xl leading-relaxed mb-6">
                Now we're giving it a marketplace that doesn't punish creativity.
              </p>
              <p className="text-2xl font-bold">
                From Gosforth to global – one sausage roll at a time. 🌍➡️
              </p>
            </section>

            {/* CTA */}
            <div className="text-center py-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Welcome to Pasture.
              </h3>
              <p className="text-xl text-gray-700 mb-8">
                Built with love in Newcastle, fuelled by Greggs, powered by makers. 💚🥐🎨
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/trader-signup"
                  className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-lg"
                >
                  Join as a Seller →
                </Link>
                <Link
                  href="/shop"
                  className="inline-block border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors text-lg"
                >
                  Start Shopping →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  )
}


