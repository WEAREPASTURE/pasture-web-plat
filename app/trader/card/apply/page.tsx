"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { 
  CreditCard, 
  Shield, 
  Zap, 
  Globe, 
  Smartphone,
  Lock,
  CheckCircle,
  Star,
  DollarSign,
  Clock,
  AlertCircle
} from 'lucide-react'

interface CardApplication {
  id?: string
  traderId: string
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  submittedAt: string
  approvedAt?: string
  rejectedAt?: string
  rejectionReason?: string
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    phoneNumber: string
    address: {
      line1: string
      line2?: string
      city: string
      state: string
      postalCode: string
      country: string
    }
  }
  businessInfo: {
    businessName: string
    businessType: string
    taxId?: string
    website?: string
  }
  financialInfo: {
    annualRevenue: string
    monthlySpend: string
    bankAccount: string
  }
}

export default function CardApplicationPage() {
  const { profile } = useAuth()
  const [application, setApplication] = useState<CardApplication | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: profile?.name?.split(' ')[0] || '',
      lastName: profile?.name?.split(' ')[1] || '',
      dateOfBirth: '',
      phoneNumber: '',
      address: {
        line1: '',
        line2: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'GB'
      }
    },
    businessInfo: {
      businessName: profile?.businessName || '',
      businessType: '',
      taxId: '',
      website: ''
    },
    financialInfo: {
      annualRevenue: '',
      monthlySpend: '',
      bankAccount: ''
    }
  })

  useEffect(() => {
    checkExistingApplication()
  }, [])

  const checkExistingApplication = async () => {
    try {
      setLoading(true)
      // Mock check - in production, fetch from Firebase
      // For now, assume no existing application
      setApplication(null)
    } catch (error) {
      console.error('Error checking application:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Mock submission - in production, save to Firebase and create Stripe cardholder
      const newApplication: CardApplication = {
        traderId: profile?.uid || '',
        status: 'pending',
        submittedAt: new Date().toISOString(),
        personalInfo: formData.personalInfo,
        businessInfo: formData.businessInfo,
        financialInfo: formData.financialInfo
      }

      setApplication(newApplication)
      alert('Application submitted successfully! You will be notified once it\'s reviewed.')
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Error submitting application. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'processing':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  if (loading) {
    return (
      <TraderLayout currentPage="card">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </TraderLayout>
    )
  }

  if (application) {
    return (
      <TraderLayout currentPage="card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted</h1>
              <p className="text-gray-600 mb-6">
                Your Pasture Card application has been submitted and is under review.
              </p>
              
              <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 mb-6">
                <Clock className="w-4 h-4 mr-2" />
                Status: {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-medium">{application.personalInfo.firstName} {application.personalInfo.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Business</p>
                    <p className="font-medium">{application.businessInfo.businessName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Submitted</p>
                    <p className="font-medium">{new Date(application.submittedAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-medium">{application.status.charAt(0).toUpperCase() + application.status.slice(1)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TraderLayout>
    )
  }

  return (
    <TraderLayout currentPage="card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
            <CreditCard className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Apply for Pasture Card</h1>
          <p className="text-lg text-gray-600">
            Get your business card with exclusive benefits and instant access to your earnings
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Zap className="w-8 h-8 text-yellow-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Instant Access</h3>
            </div>
            <p className="text-gray-600">Move money from your payouts to your card instantly for immediate spending power.</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Shield className="w-8 h-8 text-blue-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Enhanced Security</h3>
            </div>
            <p className="text-gray-600">Advanced fraud protection, real-time transaction monitoring, and instant card controls.</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Globe className="w-8 h-8 text-green-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Global Acceptance</h3>
            </div>
            <p className="text-gray-600">Accepted worldwide wherever Visa is accepted, with competitive exchange rates.</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Smartphone className="w-8 h-8 text-purple-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Digital Wallets</h3>
            </div>
            <p className="text-gray-600">Add to Apple Pay, Google Pay, and Samsung Pay for contactless payments.</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <DollarSign className="w-8 h-8 text-green-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Cashback Rewards</h3>
            </div>
            <p className="text-gray-600">Earn 1% cashback on all purchases, with bonus categories for business expenses.</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Lock className="w-8 h-8 text-red-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Spending Controls</h3>
            </div>
            <p className="text-gray-600">Set spending limits, merchant restrictions, and geographic controls for your business.</p>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Application Form</h2>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.personalInfo.firstName}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, firstName: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.personalInfo.lastName}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, lastName: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={formData.personalInfo.dateOfBirth}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, dateOfBirth: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.personalInfo.phoneNumber}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, phoneNumber: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900 mb-3">Address</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1 *</label>
                    <input
                      type="text"
                      required
                      value={formData.personalInfo.address.line1}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, line1: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2</label>
                    <input
                      type="text"
                      value={formData.personalInfo.address.line2}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, line2: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.personalInfo.address.city}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, city: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State/County *</label>
                    <input
                      type="text"
                      required
                      value={formData.personalInfo.address.state}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, state: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code *</label>
                    <input
                      type="text"
                      required
                      value={formData.personalInfo.address.postalCode}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, postalCode: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
                    <select
                      required
                      value={formData.personalInfo.address.country}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        personalInfo: { 
                          ...prev.personalInfo, 
                          address: { ...prev.personalInfo.address, country: e.target.value }
                        }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="GB">United Kingdom</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Type *</label>
                  <select
                    required
                    value={formData.businessInfo.businessType}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      businessInfo: { ...prev.businessInfo, businessType: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select business type</option>
                    <option value="sole_proprietorship">Sole Proprietorship</option>
                    <option value="partnership">Partnership</option>
                    <option value="llc">Limited Liability Company (LLC)</option>
                    <option value="corporation">Corporation</option>
                    <option value="nonprofit">Non-profit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax ID (Optional)</label>
                  <input
                    type="text"
                    value={formData.businessInfo.taxId}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      businessInfo: { ...prev.businessInfo, taxId: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website (Optional)</label>
                  <input
                    type="url"
                    value={formData.businessInfo.website}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      businessInfo: { ...prev.businessInfo, website: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Annual Revenue *</label>
                  <select
                    required
                    value={formData.financialInfo.annualRevenue}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      financialInfo: { ...prev.financialInfo, annualRevenue: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select annual revenue</option>
                    <option value="0-25000">£0 - £25,000</option>
                    <option value="25000-50000">£25,000 - £50,000</option>
                    <option value="50000-100000">£50,000 - £100,000</option>
                    <option value="100000-250000">£100,000 - £250,000</option>
                    <option value="250000-500000">£250,000 - £500,000</option>
                    <option value="500000+">£500,000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expected Monthly Card Spend *</label>
                  <select
                    required
                    value={formData.financialInfo.monthlySpend}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      financialInfo: { ...prev.financialInfo, monthlySpend: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select monthly spend</option>
                    <option value="0-1000">£0 - £1,000</option>
                    <option value="1000-2500">£1,000 - £2,500</option>
                    <option value="2500-5000">£2,500 - £5,000</option>
                    <option value="5000-10000">£5,000 - £10,000</option>
                    <option value="10000+">£10,000+</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  required
                  className="mt-1 mr-3"
                />
                <div>
                  <p className="text-sm text-gray-700">
                    I agree to the <a href="#" className="text-primary hover:underline">Pasture Card Terms and Conditions</a> and 
                    <a href="#" className="text-primary hover:underline"> Privacy Policy</a>. I understand that my application will be reviewed 
                    and approval is not guaranteed.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </TraderLayout>
  )
}

