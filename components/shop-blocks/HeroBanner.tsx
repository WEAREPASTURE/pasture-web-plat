"use client"

import React from 'react'
import { HeroBannerConfig } from '@/lib/shop-customization/types'

interface HeroBannerProps {
  config: HeroBannerConfig
  shopName?: string
}

export function HeroBanner({ config, shopName }: HeroBannerProps) {
  const bgImage = config.image || (config.unsplashId ? `https://images.unsplash.com/${config.unsplashId}` : '')

  return (
    <div 
      className="relative min-h-[400px] md:min-h-[500px] rounded-xl overflow-hidden bg-gradient-to-r from-primary/20 to-primary/40"
      style={bgImage ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
        {(config.overlayText || shopName) && (
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {config.overlayText || `Welcome to ${shopName}`}
          </h1>
        )}
        
        {config.ctaText && config.ctaLink && (
          <a
            href={config.ctaLink}
            target={config.ctaType === 'external' ? '_blank' : undefined}
            rel={config.ctaType === 'external' ? 'noopener noreferrer' : undefined}
            className="mt-6 px-8 py-3 bg-white text-primary rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg"
          >
            {config.ctaText}
          </a>
        )}
      </div>
    </div>
  )
}


