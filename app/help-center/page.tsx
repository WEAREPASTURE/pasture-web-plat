"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getAllArticles, searchArticles } from '@/lib/help-articles'

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'general' | 'seller' | 'customer'>('all')

  // Get all articles
  const allArticles = getAllArticles()

  // Filter articles based on search and category
  let filteredArticles = allArticles

  // Apply category filter
  if (selectedCategory !== 'all') {
    filteredArticles = filteredArticles.filter(article => article.category === selectedCategory)
  }

  // Apply search filter
  if (searchQuery !== '') {
    const searchResults = searchArticles(searchQuery)
    filteredArticles = filteredArticles.filter(article => 
      searchResults.some(result => result.id === article.id)
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Help Center</h1>
            <p className="text-xl">Find answers to your questions or get in touch</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search for help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-14 pr-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              />
              <svg
                className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Articles
            </button>
            <button
              onClick={() => setSelectedCategory('general')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                selectedCategory === 'general'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              General Help
            </button>
            <button
              onClick={() => setSelectedCategory('seller')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                selectedCategory === 'seller'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              For Sellers
            </button>
            <button
              onClick={() => setSelectedCategory('customer')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                selectedCategory === 'customer'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              For Customers
            </button>
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/help-center/${article.slug}`}
                className="bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20 hover:border-primary transition-all hover:shadow-md"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    article.category === 'general' ? 'bg-blue-100 text-blue-700' :
                    article.category === 'seller' ? 'bg-green-100 text-green-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm">{article.description}</p>
                <div className="mt-4 flex items-center text-primary font-semibold text-sm">
                  Read more
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          {/* No Results Message */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <svg
                className="mx-auto h-12 w-12 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or category filter
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="text-primary font-semibold hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Contact Support Section */}
          <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Still need help?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:support@wearepasture.co.uk"
                className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
              >
                Email Support
              </a>
              <Link
                href="/shop"
                className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
