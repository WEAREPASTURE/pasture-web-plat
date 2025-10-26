"use client"

import React from 'react'
import { TraderSignupData } from '@/app/trader-signup/page'

interface Step4FinalProps {
  formData: Partial<TraderSignupData>
  setFormData: (data: Partial<TraderSignupData>) => void
  onSave: () => void
}

export default function Step4Final({ formData, setFormData, onSave }: Step4FinalProps) {
  const handleInputChange = (field: keyof TraderSignupData, value: any) => {
    setFormData({ ...formData, [field]: value })
    onSave()
  }

  const handleCheckboxChange = (field: keyof TraderSignupData, checked: boolean) => {
    setFormData({ ...formData, [field]: checked })
    onSave()
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Almost famous</h2>
        <p className="text-gray-600 text-lg">
          Just a few final details to get your shop live and start earning
        </p>
      </div>

      {/* Banking Information */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Banking Information</h3>
        <p className="text-gray-600 mb-6">
          We need your bank details to pay you when you make sales. This information is encrypted and secure.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Sort Code *
            </label>
            <input
              type="text"
              value={formData.bankSortCode || ''}
              onChange={(e) => handleInputChange('bankSortCode', e.target.value)}
              placeholder="12-34-56"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
            <p className="text-sm text-gray-500 mt-1">6 digits, usually in format 12-34-56</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Account Number *
            </label>
            <input
              type="text"
              value={formData.bankAccountNumber || ''}
              onChange={(e) => handleInputChange('bankAccountNumber', e.target.value)}
              placeholder="12345678"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
            <p className="text-sm text-gray-500 mt-1">Usually 8 digits</p>
          </div>
        </div>
      </div>

      {/* Legal Agreements */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Legal Agreements</h3>
        <p className="text-gray-600 mb-6">
          Please read and accept our terms to complete your shop setup.
        </p>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <input
              type="checkbox"
              id="termsAccepted"
              checked={formData.termsAccepted || false}
              onChange={(e) => handleCheckboxChange('termsAccepted', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              required
            />
            <label htmlFor="termsAccepted" className="ml-3 text-sm text-gray-700">
              I agree to the{' '}
              <a href="/terms" className="text-primary hover:underline" target="_blank">
                Terms of Service
              </a>{' '}
              and understand my obligations as a seller *
            </label>
          </div>
          
          <div className="flex items-start">
            <input
              type="checkbox"
              id="privacyAccepted"
              checked={formData.privacyAccepted || false}
              onChange={(e) => handleCheckboxChange('privacyAccepted', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              required
            />
            <label htmlFor="privacyAccepted" className="ml-3 text-sm text-gray-700">
              I agree to the{' '}
              <a href="/privacy" className="text-primary hover:underline" target="_blank">
                Privacy Policy
              </a>{' '}
              and consent to data processing *
            </label>
          </div>
          
          <div className="flex items-start">
            <input
              type="checkbox"
              id="ageConfirmed"
              checked={formData.ageConfirmed || false}
              onChange={(e) => handleCheckboxChange('ageConfirmed', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              required
            />
            <label htmlFor="ageConfirmed" className="ml-3 text-sm text-gray-700">
              I confirm that I am at least 18 years old and legally able to enter into this agreement *
            </label>
          </div>
          
          <div className="flex items-start">
            <input
              type="checkbox"
              id="marketingOptIn"
              checked={formData.marketingOptIn || false}
              onChange={(e) => handleCheckboxChange('marketingOptIn', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label htmlFor="marketingOptIn" className="ml-3 text-sm text-gray-700">
              I'd like to receive marketing emails about new features and tips for growing my shop
            </label>
          </div>
        </div>
      </div>

      {/* Final Summary */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">You're almost ready to start selling!</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p>✅ Your shop will be live at: <span className="font-mono text-primary">pasture.com/shop/{formData.shopHandle}</span></p>
          <p>✅ You'll receive payments directly to your bank account</p>
          <p>✅ We'll send you a welcome email with next steps</p>
          <p>✅ Your shop will be reviewed and approved within 24 hours</p>
        </div>
      </div>
    </div>
  )
}

