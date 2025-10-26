"use client"

import React from 'react'
import { CustomizationBlock } from '@/lib/shop-customization/types'
import { HeroBanner } from './HeroBanner'
import { ShopStory } from './ShopStory'

interface BlockRendererProps {
  block: CustomizationBlock
  shopName?: string
}

export function BlockRenderer({ block, shopName }: BlockRendererProps) {
  // Don't render if disabled
  if (!block.enabled) {
    return null
  }

  switch (block.type) {
    case 'heroBanner':
      return <HeroBanner config={block.config as any} shopName={shopName} />
    
    case 'shopStory':
      return <ShopStory config={block.config as any} />
    
    case 'announcements':
      const announcementConfig = block.config as any
      if (announcementConfig.message) {
        return (
          <div 
            className="bg-primary/20 border-2 border-primary/30 rounded-lg p-4 text-center"
            style={{
              backgroundColor: announcementConfig.backgroundColor,
              color: announcementConfig.textColor
            }}
          >
            <p className="text-gray-800 font-medium">
              {announcementConfig.message}
            </p>
          </div>
        )
      }
      return null
    
    case 'socialLinks':
      const socialConfig = block.config as any
      if (socialConfig.links && socialConfig.links.length > 0) {
        return (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
            <div className="flex flex-wrap gap-4">
              {socialConfig.links.map((link: any) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        )
      }
      return null
    
    case 'shopPolicies':
      const policiesConfig = block.config as any
      const hasPolicy = policiesConfig.returnsPolicy || policiesConfig.dispatchPolicy || policiesConfig.careInstructions
      
      if (hasPolicy) {
        return (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Shop Policies</h3>
            <div className="space-y-4">
              {policiesConfig.returnsPolicy && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Returns</h4>
                  <p className="text-sm text-gray-600">{policiesConfig.returnsPolicy}</p>
                </div>
              )}
              {policiesConfig.dispatchPolicy && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Dispatch</h4>
                  <p className="text-sm text-gray-600">{policiesConfig.dispatchPolicy}</p>
                </div>
              )}
              {policiesConfig.careInstructions && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Care Instructions</h4>
                  <p className="text-sm text-gray-600">{policiesConfig.careInstructions}</p>
                </div>
              )}
            </div>
          </div>
        )
      }
      return null
    
    case 'featuredProducts':
      const featuredConfig = block.config as any
      return (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Products</h3>
          {featuredConfig.productIds && featuredConfig.productIds.length > 0 ? (
            <p className="text-gray-600 text-sm">
              {featuredConfig.productIds.length} featured {featuredConfig.productIds.length === 1 ? 'product' : 'products'}
            </p>
          ) : (
            <p className="text-gray-500 text-sm italic">No featured products yet</p>
          )}
        </div>
      )
    
    case 'makerVideo':
      const videoConfig = block.config as any
      if (videoConfig.videoUrl) {
        return (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Meet the Maker</h3>
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <video
                src={videoConfig.videoUrl}
                poster={videoConfig.posterFrame}
                controls
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )
      }
      return null
    
    case 'reviewsShowcase':
      return (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Reviews</h3>
          <p className="text-gray-500 text-sm italic">Reviews coming soon</p>
        </div>
      )
    
    default:
      return (
        <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
          <p className="text-gray-400 text-sm text-center">
            Block type &quot;{block.type}&quot; not yet implemented
          </p>
        </div>
      )
  }
}


