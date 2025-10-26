"use client"

import React, { useEffect, useState } from 'react'
import { Cloud } from '@/components/Cloud'
import { Hills } from '@/components/Hills'

export default function ComingSoonPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsVisible(true)
    setCurrentTime(new Date())
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  // Cloud layers from Crafty Cow Collective
  const cloudLayersLeft = [
    { delay: 0, duration: 45, scale: 1.2, yOffset: "10%", opacity: 0.4, direction: "ltr" as const },
    { delay: 15, duration: 50, scale: 1.1, yOffset: "30%", opacity: 0.5, direction: "ltr" as const },
  ]

  const cloudLayersRight = [
    { delay: 7, duration: 40, scale: 1.0, yOffset: "20%", opacity: 0.4, direction: "rtl" as const },
    { delay: 20, duration: 48, scale: 0.9, yOffset: "40%", opacity: 0.5, direction: "rtl" as const },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-green-400 dark:from-sky-800 dark:via-sky-700 dark:to-green-600 overflow-hidden relative">
      {/* Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100 dark:from-sky-800 dark:via-sky-700 dark:to-sky-600"></div>

      {/* Crafty Cow Collective Clouds */}
      <div className="absolute inset-0 overflow-hidden">
        {cloudLayersLeft.map((props, i) => (
          <Cloud key={`left-${i}`} {...props} />
        ))}
        {cloudLayersRight.map((props, i) => (
          <Cloud key={`right-${i}`} {...props} />
        ))}
      </div>

      {/* Crafty Cow Collective Hills */}
      <Hills />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo with Animation */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="text-primary animate-gentle-pulse">
              <span className="material-symbols-outlined text-8xl">grass</span>
            </div>
            <h1 className="text-8xl font-display text-gray-800 dark:text-white animate-gentle-pulse">
              Pasture
            </h1>
          </div>
        </div>

        {/* Coming Soon Text */}
        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-6xl font-display text-center text-gray-800 dark:text-white mb-4 animate-pulse">
            Coming Soon
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-soft-mint-green mx-auto mb-8 animate-pulse"></div>
        </div>

        {/* Description */}
        <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-2xl text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl leading-relaxed">
            Something amazing is growing in the pasture. 
            <br />
            <span className="text-primary font-semibold">Stay tuned for the launch!</span>
          </p>
        </div>

        {/* Live Clock */}
        <div className={`transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-primary/20">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Current Time</p>
              <p className="text-3xl font-mono text-primary font-bold animate-pulse">
                {mounted && currentTime ? formatTime(currentTime) : '--:--:--'}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className={`transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} mt-12 w-full max-w-md`}>
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <div className="bg-gradient-to-r from-primary via-soft-mint-green to-light-peach rounded-full h-3 animate-progress"></div>
          </div>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2 animate-pulse">
            Growing something beautiful...
          </p>
        </div>

        {/* Social Links */}
        <div className={`transform transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} mt-16`}>
          <div className="flex space-x-6">
            {['favorite', 'local_florist', 'savings'].map((icon, index) => (
              <div
                key={icon}
                className="w-16 h-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer animate-bounce"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <span className="material-symbols-outlined text-2xl text-primary">
                  {icon}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
