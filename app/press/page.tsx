"use client"

import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function PressPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Press & Media</h1>
            <p className="text-2xl">Built in Gosforth, making waves across the UK</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Press Contact */}
          <section className="mb-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <div className="space-y-4 text-lg text-gray-700">
              <p>
                For press enquiries, interview requests, or media partnerships, please contact:
              </p>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <p className="font-semibold text-gray-900 mb-2">Press Office</p>
                <p className="text-gray-700 mb-2">
                  Email: <a href="mailto:press@wearepasture.co.uk" className="text-primary font-semibold hover:underline">press@wearepasture.co.uk</a>
                </p>
                <p className="text-gray-700">
                  We aim to respond to all press enquiries within 24 hours.
                </p>
              </div>
            </div>
          </section>

          {/* Company Overview */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About Pasture</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Pasture is a UK-based marketplace designed by makers, for makers. Founded in Gosforth, Newcastle,
                we're building a platform that puts creativity first and fairness front and centre.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Our mission is simple: help UK makers keep more of what they earn. We believe in lower fees,
                faster payouts, and a platform that works for the creative community, not against it.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Built in the North East, we're proud to support independent creators, makers, and small business
                owners across the UK. Our platform offers £0 listing fees, 5% total fees (postage excluded),
                and instant payouts to help makers thrive.
              </p>
            </div>
          </section>

          {/* Key Facts */}
          <section className="mb-12 bg-white rounded-lg shadow-sm p-8 border-2 border-primary/20">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Facts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">The Platform</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Founded: 2024</li>
                  <li>• Headquarters: Gosforth, Newcastle</li>
                  <li>• Platform Type: Multi-vendor marketplace</li>
                  <li>• Focus: UK-made and vintage products</li>
                  <li>• Fee Structure: 5% total (postage excluded)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Values</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Fair fees for fair trade</li>
                  <li>• Supporting local makers</li>
                  <li>• Transparent pricing</li>
                  <li>• Community-first approach</li>
                  <li>• Built in the North East, for the UK</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Press Resources */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Press Resources</h2>
            <div className="grid gap-4">
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Company Logo</h3>
                <p className="text-gray-700 mb-4">
                  Download our official logo in various formats for media use.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-semibold"
                  >
                    Download PNG
                  </a>
                  <a
                    href="#"
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors text-sm font-semibold"
                  >
                    Download SVG
                  </a>
                  <a
                    href="#"
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors text-sm font-semibold"
                  >
                    Download EPS
                  </a>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  All logos are provided for media use only. Please maintain brand guidelines.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Guidelines</h3>
                <p className="text-gray-700 mb-4">
                  Our brand guidelines document includes colour palettes, typography, and usage guidelines
                  for media representation.
                </p>
                <a
                  href="#"
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-semibold inline-block"
                >
                  Download Guidelines (PDF)
                </a>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <h3 className="text-xl font-bold text-gray-900 mb-3">High-Resolution Images</h3>
                <p className="text-gray-700 mb-4">
                  Access our media gallery with high-resolution images of our team, office, and platform.
                </p>
                <a
                  href="#"
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-semibold inline-block"
                >
                  View Media Gallery
                </a>
              </div>
            </div>
          </section>

          {/* Recent News */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Recent News</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="text-sm text-gray-500">January 2024</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">
                      Pasture Launches UK Marketplace for Independent Makers
                    </h3>
                    <p className="text-gray-700">
                      Gosforth-based marketplace Pasture launches with a mission to support UK makers
                      with fairer fees and faster payouts. The platform offers £0 listing fees and 5%
                      total fees, challenging industry norms.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="text-sm text-gray-500">December 2023</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">
                      The £350 Shoebox: How a Geordie Start-Up is Taking on Big Tech
                    </h3>
                    <p className="text-gray-700">
                      From a £350-a-month Gosforth office, Pasture is building a marketplace that
                      doesn't punish creativity. Founder's mission to help makers keep more of what
                      they earn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* In the News */}
          <section className="mb-12 bg-gray-100 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">In the News</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-6">
                <p className="text-sm text-gray-600 mb-2">The Chronicle</p>
                <p className="font-semibold text-gray-900">
                  Newcastle start-up aims to revolutionise online marketplace
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <p className="text-sm text-gray-600 mb-2">Business Live</p>
                <p className="font-semibold text-gray-900">
                  North East marketplace targets UK makers with fairer fees
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What makes Pasture different from other marketplaces?
                </h3>
                <p className="text-gray-700">
                  Pasture offers lower fees (5% vs 11%+ on other platforms), £0 listing fees,
                  instant payouts, and a UK-only focus. We're built by makers, for makers, with
                  transparency and fairness at our core.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Who can sell on Pasture?
                </h3>
                <p className="text-gray-700">
                  Any UK-based maker, designer, or small business owner who creates, handcrafts,
                  or curates products. We welcome everything from ceramics to vintage finds,
                  as long as it's shipped from a UK address.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What are Pasture's commission fees?
                </h3>
                <p className="text-gray-700">
                  Pasture charges a flat 5% commission on all sales (postage excluded). There are
                  no listing fees, no renewal fees, and no hidden charges. We offer instant payouts
                  so makers get paid when they need it.
                </p>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="text-center bg-primary/10 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to feature Pasture?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Get in touch with our press team for interviews, quotes, or exclusive insights.
            </p>
            <a
              href="mailto:press@wearepasture.co.uk"
              className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-lg"
            >
              Contact Press Office →
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}


