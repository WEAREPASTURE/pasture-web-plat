"use client"

import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getArticleBySlug, getAllArticles } from '@/lib/help-articles'
import { notFound } from 'next/navigation'

export default function HelpArticlePage({ params }: { params: { slug: string } }) {
  const { slug } = params

  // Get article by slug
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <Link href="/help-center" className="text-primary hover:underline">
            Return to Help Center
          </Link>
        </div>
      </div>
    )
  }

  // Format content with line breaks and bullet points
  const formatContent = (content: string) => {
    // Split by double newlines for paragraphs
    const paragraphs = content.split('\n\n')
    
    return paragraphs.map((para, idx) => {
      // Check if it's a bullet point list
      if (para.includes('•')) {
        const lines = para.split('\n').filter(line => line.trim())
        return (
          <div key={idx} className="mb-4">
            {lines.map((line, lineIdx) => {
              if (line.trim().startsWith('•')) {
                return (
                  <div key={lineIdx} className="ml-6 mb-2 flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>{line.replace('•', '').trim()}</span>
                  </div>
                )
              } else {
                return <p key={lineIdx} className="mb-2">{line}</p>
              }
            })}
          </div>
        )
      } else {
        return <p key={idx} className="mb-4">{para}</p>
      }
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 py-12 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/help-center" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Help Center
            </Link>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
              article.category === 'general' ? 'bg-blue-500/20 text-blue-100' :
              article.category === 'seller' ? 'bg-green-500/20 text-green-100' :
              'bg-purple-500/20 text-purple-100'
            }`}>
              {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{article.title}</h1>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <article className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="text-gray-700 leading-relaxed text-lg">
                {formatContent(article.content)}
              </div>

              {/* Tags */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Helpful / Not Helpful */}
          <div className="mt-12 bg-white rounded-lg shadow-sm p-6 border-2 border-primary/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Was this article helpful?</h3>
            <div className="flex gap-4">
              <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Yes, helpful</span>
              </button>
              <button className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>Not helpful</span>
              </button>
            </div>
          </div>

          {/* Contact Support CTA */}
          <div className="mt-8 text-center bg-primary/10 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still need help?</h3>
            <p className="text-gray-700 mb-4">Our support team is ready to assist you.</p>
            <a
              href="mailto:support@wearepasture.co.uk"
              className="inline-block bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
