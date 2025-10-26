"use client"

import React, { useState } from 'react'
import { ShopStoryConfig } from '@/lib/shop-customization/types'

interface ShopStoryProps {
  config: ShopStoryConfig
}

export function ShopStory({ config }: ShopStoryProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const content = config.content || ''
  const shouldTruncate = config.collapsible && content.length > (config.maxChars || 280)
  const displayContent = shouldTruncate && !isExpanded 
    ? content.substring(0, config.maxChars || 280) + '...'
    : content

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
      
      {/* Markdown content rendering (simplified) */}
      <div className="prose prose-sm max-w-none">
        <div 
          className="text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: displayContent.replace(/\n/g, '<br />') }}
        />
      </div>

      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-primary hover:text-primary/80 font-medium"
        >
          {isExpanded ? 'Read less' : 'Read more'}
        </button>
      )}

      {/* Instagram/TikTok embeds (simplified - in production would use oEmbed) */}
      {config.instagramEmbed && (
        <div className="mt-6">
          <p className="text-sm text-gray-500 mb-2">Instagram Post:</p>
          <a 
            href={config.instagramEmbed} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            View on Instagram →
          </a>
        </div>
      )}

      {config.tiktokEmbed && (
        <div className="mt-6">
          <p className="text-sm text-gray-500 mb-2">TikTok Video:</p>
          <a 
            href={config.tiktokEmbed} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            View on TikTok →
          </a>
        </div>
      )}
    </div>
  )
}


