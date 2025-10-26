"use client"

import React, { useState, useEffect } from 'react'
import { TraderSignupData } from '@/app/trader-signup/page'
import { TraderSignupService } from '@/lib/trader-signup-service'

interface Step2ShopProps {
  formData: Partial<TraderSignupData>
  setFormData: (data: Partial<TraderSignupData>) => void
  onSave: () => void
}

export default function Step2Shop({ formData, setFormData, onSave }: Step2ShopProps) {
  const [isValid, setIsValid] = useState(false)
  const [handleChecking, setHandleChecking] = useState(false)
  const [handleAvailable, setHandleAvailable] = useState<boolean | null>(null)
  const [shopHandlePreview, setShopHandlePreview] = useState('')

  // Remove auto-save functionality - save modals now show on next button click

  // Generate shop handle preview
  useEffect(() => {
    if (formData.shopName) {
      const handle = formData.shopName
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 30)
      setShopHandlePreview(handle)
      if (!formData.shopHandle) {
        setFormData({ ...formData, shopHandle: handle })
      }
    }
  }, [formData.shopName, formData.shopHandle, setFormData])

  // Validation
  useEffect(() => {
    const required = [
      formData.shopName,
      formData.shopHandle,
      formData.shopDescription,
      formData.productCategory,
      formData.averageDispatchTime
    ]
    
    const descriptionValid = formData.shopDescription && formData.shopDescription.length <= 280
    const handleValid = formData.shopHandle && formData.shopHandle.length >= 3
    const dispatchTimeValid = true
    
    setIsValid(Boolean(required.every(field => !!field) && descriptionValid && handleValid && dispatchTimeValid && handleAvailable === true))
  }, [formData, handleAvailable])

  const handleInputChange = (field: keyof TraderSignupData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value })
    
    // Check shop handle availability when handle changes
    if (field === 'shopHandle' && typeof value === 'string') {
      checkHandleAvailability(value)
    }
  }

  const checkHandleAvailability = async (handle: string) => {
    if (!handle || handle.length < 3) {
      setHandleAvailable(null)
      return
    }
    
    setHandleChecking(true)
    try {
      const isAvailable = await TraderSignupService.checkShopHandleAvailability(handle)
      setHandleAvailable(isAvailable)
    } catch (error) {
      console.error('Error checking handle availability:', error)
      setHandleAvailable(null)
    } finally {
      setHandleChecking(false)
    }
  }

  const productCategories = [
    'Jewellery',
    'Art',
    'Home',
    'Vintage',
    'Other'
  ]

  const dispatchTimes = [
    '1 day',
    '2-3 days',
    '4-7 days',
    '1-2 weeks'
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tell us about your shop</h2>
        <p className="text-gray-600">Let's build your shop profile</p>
      </div>

      <div className="space-y-6">
        {/* Shop Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shop name *
          </label>
          <input
            type="text"
            value={formData.shopName || ''}
            onChange={(e) => handleInputChange('shopName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="My Amazing Shop"
            required
          />
        </div>

        {/* Shop Handle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shop handle *
          </label>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">pasture.uk/@</span>
            <input
              type="text"
              value={formData.shopHandle || ''}
              onChange={(e) => handleInputChange('shopHandle', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
              className={`flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                handleAvailable === true ? 'border-green-300 bg-green-50' :
                handleAvailable === false ? 'border-red-300 bg-red-50' :
                'border-gray-300'
              }`}
              placeholder="my-amazing-shop"
              required
            />
          </div>
          <div className="mt-1">
            {handleChecking && (
              <p className="text-xs text-blue-600">Checking availability...</p>
            )}
            {handleAvailable === true && !handleChecking && (
              <p className="text-xs text-green-600">✓ Available!</p>
            )}
            {handleAvailable === false && !handleChecking && (
              <p className="text-xs text-red-600">✗ This handle is already taken</p>
            )}
            {handleAvailable === null && !handleChecking && (
              <p className="text-xs text-gray-500">Lowercase, hyphens only. This will be your shop URL</p>
            )}
          </div>
        </div>

        {/* Shop Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shop description *
          </label>
          <textarea
            value={formData.shopDescription || ''}
            onChange={(e) => handleInputChange('shopDescription', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Tell us about your shop and what makes it special..."
            rows={3}
            maxLength={280}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {(formData.shopDescription?.length || 0)}/280 characters
          </p>
        </div>

        {/* Product Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product category *
          </label>
          <select
            value={formData.productCategory || ''}
            onChange={(e) => handleInputChange('productCategory', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select a category</option>
            {productCategories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Average Dispatch Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Average dispatch time *
          </label>
          <select
            value={formData.averageDispatchTime || ''}
            onChange={(e) => handleInputChange('averageDispatchTime', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select dispatch time</option>
            {dispatchTimes.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
          
        </div>

        {/* Already Sell Online */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you already sell online?
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="alreadySellOnline"
                checked={formData.alreadySellOnline === true}
                onChange={() => handleInputChange('alreadySellOnline', true)}
                className="mr-2"
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="alreadySellOnline"
                checked={formData.alreadySellOnline === false}
                onChange={() => handleInputChange('alreadySellOnline', false)}
                className="mr-2"
              />
              No
            </label>
          </div>
        </div>

        {/* Existing Website URL */}
        {formData.alreadySellOnline && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website URL (optional)
            </label>
            <input
              type="url"
              value={formData.existingWebsiteUrl || ''}
              onChange={(e) => handleInputChange('existingWebsiteUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="https://mywebsite.com"
            />
          </div>
        )}

        {/* Creative Style */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            One sentence that sums up your creative style (optional)
          </label>
          <input
            type="text"
            value={formData.creativeStyle || ''}
            onChange={(e) => handleInputChange('creativeStyle', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="I create unique, handcrafted pieces that blend modern design with vintage charm"
            maxLength={100}
          />
          <p className="text-xs text-gray-500 mt-1">
            {(formData.creativeStyle?.length || 0)}/100 characters
          </p>
        </div>

        {/* Social Handles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Instagram handle (optional)
            </label>
            <input
              type="text"
              value={formData.instagramHandle || ''}
              onChange={(e) => handleInputChange('instagramHandle', e.target.value.replace('@', ''))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="yourhandle"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Twitter handle (optional)
            </label>
            <input
              type="text"
              value={formData.twitterHandle || ''}
              onChange={(e) => handleInputChange('twitterHandle', e.target.value.replace('@', ''))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="yourhandle"
            />
          </div>
        </div>
      </div>

      {/* Validation Status */}
      {isValid && (
        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-700">✓ Shop details completed</p>
        </div>
      )}
    </div>
  )
}
