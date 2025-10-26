"use client"

import React from 'react'

interface StripeOnboardingComponentProps {
  accountSession: string
}

export default function StripeOnboardingComponent({ accountSession }: StripeOnboardingComponentProps) {
  const handleRedirectToStripe = () => {
    // For now, redirect to Stripe Dashboard for onboarding
    window.open('https://dashboard.stripe.com/connect/accounts/overview', '_blank')
  }

  return (
    <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
      <div className="text-center p-6">
        <div className="mb-4">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Complete Your Account Setup</h3>
        <p className="text-gray-600 mb-4">
          Click below to complete your Stripe account onboarding and verification process.
        </p>
        <button
          onClick={handleRedirectToStripe}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Complete Onboarding
        </button>
        <p className="text-sm text-gray-500 mt-2">
          You'll be redirected to Stripe's secure dashboard
        </p>
      </div>
    </div>
  )
}
