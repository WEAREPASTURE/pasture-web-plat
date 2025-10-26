"use client"

import React, { useState, useEffect } from 'react'
import { TraderSignupData } from '@/app/trader-signup/page'
import { useGeoapifyAutocomplete } from '@/hooks/useGeoapifyAutocomplete'

interface Step1BasicsProps {
  formData: Partial<TraderSignupData>
  setFormData: (data: Partial<TraderSignupData>) => void
  onSave: () => void
}

export default function Step1Basics({ formData, setFormData, onSave }: Step1BasicsProps) {
  const [isValid, setIsValid] = useState(false)

  // Geoapify address autocomplete
  const {
    suggestions,
    isLoading: isAddressLoading,
    showSuggestions,
    setShowSuggestions,
    handleInputChange: handleAddressInputChange,
    selectAddress,
    hideSuggestions
  } = useGeoapifyAutocomplete({
    apiKey: 'fddf6a3cc7354605b06ffbe0aecaf43b',
    onAddressSelected: (address) => {
      setFormData({ 
        ...formData, 
        address: address.formatted_address,
        fetchedAddress: address.formatted_address
      })
    },
    countryCode: 'GB'
  })

  // Validation
  useEffect(() => {
    const required = [
      formData.firstName,
      formData.lastName,
      formData.email,
      formData.password,
      formData.confirmPassword,
      formData.address,
      formData.dateOfBirth,
      formData.phone
    ]
    
    const passwordMatch = formData.password === formData.confirmPassword
    const passwordValid = formData.password && formData.password.length >= 8
    const emailValid = formData.email && formData.email.includes('@')
    
    setIsValid(Boolean(required.every(field => !!field) && passwordMatch && passwordValid && emailValid))
  }, [formData])

  const handleInputChange = (field: keyof TraderSignupData, value: string) => {
    setFormData({ ...formData, [field]: value })
    
    // Handle address autocomplete
    if (field === 'address') {
      handleAddressInputChange(value)
    }
  }


  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Let's get you selling</h2>
        <p className="text-gray-600">Page 1 of 4 – let's start with the basics (we'll keep it quick).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First name *
          </label>
          <input
            type="text"
            value={formData.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter your first name"
            required
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last name *
          </label>
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter your last name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email address *
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="your@email.com"
            required
          />
          <p className="text-xs text-gray-500 mt-1">This will be your login email</p>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password *
          </label>
          <input
            type="password"
            value={formData.password || ''}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Create a password"
            required
          />
          <p className="text-xs text-gray-500 mt-1">8+ characters, 1 uppercase, 1 number</p>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm password *
          </label>
          <input
            type="password"
            value={formData.confirmPassword || ''}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Confirm your password"
            required
          />
          {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
          )}
        </div>

        {/* Address with Autocomplete */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Address *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.address || ''}
              onChange={(e) => handleInputChange('address', e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0) {
                  setShowSuggestions(true)
                }
              }}
              onBlur={() => {
                // Delay hiding suggestions to allow clicking
                setTimeout(() => hideSuggestions(), 200)
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Start typing your address..."
              required
            />
            {isAddressLoading && (
              <div className="absolute right-3 top-3">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              </div>
            )}
            
            {/* Address Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectAddress(suggestion)}
                    className="w-full text-left px-3 py-2 hover:bg-gray-50 focus:outline-none focus:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="font-medium text-gray-900">
                      {suggestion.house_number && `${suggestion.house_number} `}
                      {suggestion.street}
                    </div>
                    <div className="text-sm text-gray-500">
                      {suggestion.city}, {suggestion.postcode}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {isAddressLoading ? 'Searching addresses...' : 'Start typing and select from suggestions'}
          </p>
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of birth *
          </label>
          <input
            type="text"
            value={formData.dateOfBirth || ''}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="DD/MM/YYYY"
            maxLength={10}
            required
          />
          <p className="text-xs text-gray-500 mt-1">Format: DD/MM/YYYY (e.g., 25/12/1990)</p>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone number *
          </label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="07123 456789"
            required
          />
          <p className="text-xs text-gray-500 mt-1">We'll send a 6-digit verification code</p>
        </div>
      </div>

      {/* Validation Status */}
      {isValid && (
        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-700">✓ All required fields completed</p>
        </div>
      )}
    </div>
  )
}
