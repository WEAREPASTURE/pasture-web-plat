"use client"

import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getAllBlogPosts } from '@/app/blog/posts'

export default function HomePage() {
  const allPosts = getAllBlogPosts()
  const featuredPosts = allPosts.slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Promotional Banner */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Unique Finds from Independent Creators</h1>
            <p className="text-xl mb-8">Shop handmade, vintage, and custom products</p>
            <Link 
              href="/shop"
              className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Featured Categories */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Gifts', emoji: '🎁' },
                { name: 'Fashion', emoji: '👗' },
                { name: 'Home', emoji: '🏠' },
                { name: 'Art', emoji: '🎨' },
                { name: 'Crafts', emoji: '✂️' },
                { name: 'Jewelry', emoji: '💍' },
              ].map((category) => (
                <Link
                  key={category.name}
                  href="/shop"
                  className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-primary hover:text-white transition-colors group"
                >
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{category.emoji}</span>
                  <span className="text-sm font-semibold">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Products */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
              <Link href="/shop" className="text-primary font-semibold hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Link key={i} href="/shop" className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="aspect-square bg-gray-200 flex items-center justify-center group-hover:opacity-90 transition-opacity">
                    <span className="text-4xl">🛍️</span>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">Handmade Product Name</p>
                    <p className="text-xs text-gray-600 mb-2">By ShopName</p>
                    <p className="text-lg font-bold text-gray-900">£{(Math.random() * 50 + 10).toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Local Makers */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Support Local Makers</h2>
                <p className="text-gray-600 mt-2">Discover unique products from sellers in your area</p>
              </div>
              <Link href="/shop" className="px-6 py-2 border-2 border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-gray-900 hover:text-white transition-colors">
                Find Local Shops
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-50 rounded-lg overflow-hidden">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <span className="text-6xl">🏪</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                      <div>
                        <p className="font-semibold text-gray-900">Shop Name</p>
                        <p className="text-sm text-gray-600">Location, UK</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">Beautiful handmade items created with love and care.</p>
                    <Link href="/shop" className="text-primary font-semibold text-sm hover:underline">
                      View Shop →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">From the Blog</h2>
              <Link href="/blog" className="text-primary font-semibold hover:underline">
                View all →
              </Link>
            </div>
            
            {/* Blog Posts Grid */}
            <div>
              {/* Blog Posts - Always show 3 posts */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredPosts.map((post, index) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group block">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                      {index === 0 && <span className="text-6xl">🏙️</span>}
                      {index === 1 && <span className="text-6xl">🌱</span>}
                      {index === 2 && <span className="text-6xl">📊</span>}
                    </div>
                    <div className="p-6">
                      <span className="text-xs text-gray-500 mb-2 block">{post.tags[0]}</span>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {post.metaDescription}
                      </p>
                      <span className="text-primary font-semibold text-sm group-hover:underline">
                        Read more →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-primary/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Updated</h2>
            <p className="text-gray-600 mb-6">Get exclusive offers, unique gift ideas, and personalized tips</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
