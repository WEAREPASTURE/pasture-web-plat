"use client"

import React, { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'

export default function OnboardingPage() {
  const { user, profile } = useAuth()
  const router = useRouter()
  const [accountSession, setAccountSession] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadAccountSession = async () => {
      try {
        // Get the Stripe account ID from the trader's profile
        if (!profile?.stripeAccountId) {
          setError('No Stripe account found. Please contact support.')
          setLoading(false)
          return
        }

        // Create Account Session for embedded components
        const response = await fetch('/api/stripe/account-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            accountId: profile.stripeAccountId
          })
        })

        const result = await response.json()
        
        if (result.success) {
          setAccountSession(result.clientSecret)
        } else {
          setError(result.error || 'Failed to create account session')
        }
      } catch (err: any) {
        setError(err.message || 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    loadAccountSession()
  }, [profile])

  useEffect(() => {
    if (!accountSession) return

    // Load Stripe.js and initialize embedded components
    const initializeStripe = async () => {
      try {
        const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
        
        if (!stripe) {
          setError('Failed to load Stripe')
          return
        }

        // For version 4.0.0, we need to use a different approach
        // Create a simple message since embedded components aren't available in this version
        const container = document.getElementById('account-onboarding')
        if (container) {
          container.innerHTML = `
            <div class="text-center p-8">
              <h3 class="text-lg font-semibold mb-4">Account Onboarding</h3>
              <p class="text-gray-600 mb-4">Onboarding features are being loaded...</p>
              <button onclick="window.open('https://dashboard.stripe.com/account/onboarding', '_blank')" 
                      class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Complete Onboarding
              </button>
            </div>
          `
        }
      } catch (err: any) {
        console.error('Error loading Stripe:', err)
        setError(`Failed to load Stripe: ${err.message}`)
      }
    }

    initializeStripe()
  }, [accountSession, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading onboarding...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Complete Your Account Setup
          </h1>
          <p className="text-gray-600 mb-6">
            Please complete the following steps to activate your account and start receiving payments.
          </p>
          
          {/* Embedded Stripe Account Onboarding Component */}
          <div id="account-onboarding" className="min-h-[600px]">
            {/* Stripe embedded component will mount here */}
          </div>
        </div>
      </div>
    </div>
  )
}
