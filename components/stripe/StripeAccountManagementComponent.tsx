"use client"

import React from 'react'

interface StripeAccountManagementComponentProps {
  accountSession: string
}

export default function StripeAccountManagementComponent({ accountSession }: StripeAccountManagementComponentProps) {
  const handleRedirectToStripe = () => {
    // Redirect to Stripe Dashboard for account management
    window.open('https://dashboard.stripe.com/connect/accounts/overview', '_blank')
  }

  return (
    <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
      <div className="text-center p-6">
        <div className="mb-4">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Manage Your Account</h3>
        <p className="text-gray-600 mb-4">
          Access your payout methods, tax information, and account settings.
        </p>
        <button
          onClick={handleRedirectToStripe}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Manage Account
        </button>
        <p className="text-sm text-gray-500 mt-2">
          You'll be redirected to Stripe's secure dashboard
        </p>
      </div>
    </div>
  )
}