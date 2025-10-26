"use client"

import React, { useState, useEffect } from 'react'
import { TraderSignupData } from '@/app/trader-signup/page'

interface Step3KYCProps {
  formData: Partial<TraderSignupData>
  setFormData: (data: Partial<TraderSignupData>) => void
  onSave: () => void
}

export default function Step3KYC({ formData, setFormData, onSave }: Step3KYCProps) {
  const [isValid, setIsValid] = useState(false)

  // Remove auto-save functionality - save modals now show on next button click

  // Validation
  useEffect(() => {
    const required = [
      formData.homeAddress,
      formData.businessType,
      formData.estimatedMonthlySales,
      formData.stripeDataSharing
    ]
    
    setIsValid(required.every(field => field))
  }, [formData])

  const handleInputChange = (field: keyof TraderSignupData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value })
  }

  const businessTypes = [
    'Sole trader',
    'Partnership',
    'Limited company'
  ]

  const monthlySales = [
    '<£1k',
    '£1k-£5k',
    '£5k-£20k',
    '>£20k'
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Show us your stuff</h2>
        <p className="text-gray-600">We need to verify your identity for secure payments</p>
      </div>

      <div className="space-y-6">
        {/* Home Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Home address *
          </label>
          
          {formData.fetchedAddress ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Select your address from the list below:</p>
              <select
                value={formData.homeAddress || ''}
                onChange={(e) => handleInputChange('homeAddress', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select your address</option>
                <option value={formData.fetchedAddress}>{formData.fetchedAddress}</option>
              </select>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, fetchedAddress: '', homeAddress: '' })}
                className="text-sm text-primary hover:text-primary/80 underline"
              >
                My address is not listed
              </button>
            </div>
          ) : (
            <textarea
              value={formData.homeAddress || ''}
              onChange={(e) => handleInputChange('homeAddress', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="123 Main Street, City, Postcode"
              rows={3}
              required
            />
          )}
          
          <p className="text-xs text-gray-500 mt-1">
            {formData.fetchedAddress ? 'Selected from your postcode' : 'Enter your full address'}
          </p>
        </div>

        {/* Stripe Data Sharing Agreement */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="stripeDataSharing"
              checked={formData.stripeDataSharing || false}
              onChange={(e) => handleInputChange('stripeDataSharing', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              required
            />
            <label htmlFor="stripeDataSharing" className="text-sm text-gray-700">
              I agree for my data to be shared with Stripe for ID verification and payouts *
            </label>
          </div>
          <p className="text-xs text-blue-600 mt-2">
            This is required for secure payment processing and identity verification
          </p>
        </div>

        {/* Business Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business type *
          </label>
          <select
            value={formData.businessType || ''}
            onChange={(e) => handleInputChange('businessType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select business type</option>
            {businessTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Estimated Monthly Sales */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estimated monthly sales *
          </label>
          <select
            value={formData.estimatedMonthlySales || ''}
            onChange={(e) => handleInputChange('estimatedMonthlySales', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select sales range</option>
            {monthlySales.map(sales => (
              <option key={sales} value={sales}>{sales}</option>
            ))}
          </select>
        </div>

        {/* Website URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website / social link (optional)
          </label>
          <input
            type="url"
            value={formData.websiteUrl || ''}
            onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="https://mywebsite.com"
          />
          <p className="text-xs text-gray-500 mt-1">Helps with verification</p>
        </div>
      </div>

      {/* Validation Status */}
      {isValid && (
        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-700">✓ Identity verification details completed</p>
        </div>
      )}
    </div>
  )
}
