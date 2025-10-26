"use client"

import { useState } from 'react'
import { Cloud } from './Cloud'
import { Hills } from './Hills'

export function ComingSoonPage() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    
    try {
      // Import Firebase functions
      const { getFirebaseDb } = await import('@/lib/firebase')
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')
      
      const db = getFirebaseDb()
      if (!db) {
        throw new Error('Firebase not initialized')
      }

      // Add email to Firestore collection
      await addDoc(collection(db, 'comingSoonSubscribers'), {
        email: email,
        subscribedAt: serverTimestamp(),
        status: 'active',
        source: 'coming-soon-page'
      })

      setIsSubscribed(true)
      setEmail('')
    } catch (error) {
      console.error('Error subscribing email:', error)
      // Still show success to user, but log the error
      setIsSubscribed(true)
      setEmail('')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Clouds */}
      <Cloud delay={0} duration={25} scale={0.8} yOffset="10%" direction="ltr" />
      <Cloud delay={5} duration={30} scale={1.2} yOffset="20%" direction="rtl" />
      <Cloud delay={10} duration={35} scale={0.6} yOffset="15%" direction="ltr" />
      <Cloud delay={15} duration={28} scale={1.0} yOffset="25%" direction="rtl" />
      <Cloud delay={20} duration={32} scale={0.9} yOffset="12%" direction="ltr" />
      <Cloud delay={25} duration={26} scale={1.1} yOffset="18%" direction="rtl" />

      {/* Hills at bottom */}
      <Hills />

      <div className="max-w-md w-full text-center relative z-10">
        {/* Logo */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="text-primary">
              <span className="material-symbols-outlined text-6xl">grass</span>
            </div>
            <h1 className="text-4xl font-display text-gray-800">Pasture</h1>
          </div>
          <p className="text-lg text-gray-600">Marketplace</p>
        </div>

        {/* Coming Soon Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Coming Soon</h2>
          <p className="text-gray-600 mb-6">
            We're building something amazing for small businesses. Join our community and be the first to know when we launch!
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Subscribing...' : 'Notify Me When We Launch'}
              </button>
            </form>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-center">
                <svg className="h-5 w-5 text-green-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-green-800 font-medium">Thank you for subscribing!</span>
              </div>
              <p className="text-green-700 text-sm mt-1">We'll notify you when we launch.</p>
            </div>
          )}
        </div>

        {/* Features Preview */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">What to Expect</h3>
          <div className="space-y-3">
            <div className="flex items-center text-gray-600">
              <span className="material-symbols-outlined text-primary mr-3">storefront</span>
              <span>Custom vendor shops</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="material-symbols-outlined text-primary mr-3">event</span>
              <span>Local marketplace events</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="material-symbols-outlined text-primary mr-3">support</span>
              <span>Community support</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="material-symbols-outlined text-primary mr-3">analytics</span>
              <span>Business analytics</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-sm text-gray-500">
          <p>Built for small businesses, by small businesses.</p>
        </div>
      </div>
    </div>
  )
}
