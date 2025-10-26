"use client"

import React, { useState, useEffect } from 'react'
import { SimpleAdminLayout } from '@/components/layout/SimpleAdminLayout'
import { getAllTraders, updateTrader, Trader } from '@/lib/firebase/admin'
import { motion } from 'framer-motion'

interface TraderSignup {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth?: string
  address?: string
  postcode?: string
  shopName: string
  shopHandle: string
  shopDescription: string
  productCategory: string
  businessType: string
  estimatedMonthlySales: string
  websiteUrl?: string
  status: string
  stripeVerificationStatus: string
  adminReviewed: boolean
  createdAt: any
  updatedAt: any
}

export default function AdminTradersPage() {
  const [traders, setTraders] = useState<TraderSignup[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTrader, setSelectedTrader] = useState<TraderSignup | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [isSendingEmail, setIsSendingEmail] = useState(false)
  const [isCreatingStripe, setIsCreatingStripe] = useState(false)
  const [actionResult, setActionResult] = useState<string | null>(null)

  useEffect(() => {
    fetchTraders()
  }, [])

  const fetchTraders = async () => {
    try {
      const tradersData = await getAllTraders()
      
      // Map Firebase data to TraderSignup format
      const mappedData: TraderSignup[] = tradersData.map(trader => ({
        id: trader.id!,
        firstName: trader.name || '',
        lastName: '',
        email: trader.email,
        phone: '',
        dateOfBirth: '',
        address: '',
        postcode: '',
        shopName: trader.businessName || '',
        shopHandle: '',
        shopDescription: '',
        productCategory: '',
        businessType: '',
        estimatedMonthlySales: '',
        websiteUrl: '',
        status: trader.status,
        stripeVerificationStatus: trader.stripeVerificationStatus || '',
        adminReviewed: false,
        createdAt: trader.createdAt,
        updatedAt: new Date().toISOString()
      }))
      
      setTraders(mappedData)
    } catch (error) {
      console.error('Error fetching traders:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending_approval': return 'bg-yellow-100 text-yellow-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStripeStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'verified': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (timestamp: string | any) => {
    if (!timestamp) return 'N/A'
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleApproveTrader = async (traderId: string) => {
    try {
      // Find the trader data
      const trader = traders.find(t => t.id === traderId)
      if (!trader) {
        console.error('Trader not found')
        return
      }

      // ✅ CREATE STRIPE ACCOUNT on approval
      const stripeResponse = await fetch('/api/admin/create-stripe-account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          traderId: trader.id,
          email: trader.email,
          firstName: trader.firstName,
          lastName: trader.lastName,
          phone: trader.phone,
          businessType: trader.businessType,
          dateOfBirth: trader.dateOfBirth || '1990-01-01',
          address: trader.address || 'Address not provided',
          postcode: trader.postcode || 'SW1A 1AA',
          websiteUrl: trader.websiteUrl || ''
        })
      })

      const stripeResult = await stripeResponse.json()

      if (!stripeResult.success) {
        console.error('Failed to create Stripe account:', stripeResult.error)
        // Continue with approval even if Stripe fails
      }

      // ✅ UPDATE TRADER STATUS
      await updateTrader(traderId, {
        status: 'approved',
        stripeVerificationStatus: stripeResult.success ? 'pending' : 'failed'
      })

      // ✅ SEND APPROVAL EMAIL
      try {
        await fetch('/api/admin/send-approval-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: trader.email,
            firstName: trader.firstName,
            shopName: trader.shopName,
            shopHandle: trader.shopHandle
          })
        })
      } catch (emailError) {
        console.error('Failed to send approval email:', emailError)
      }

      fetchTraders()
      setShowModal(false)
    } catch (error) {
      console.error('Error approving trader:', error)
    }
  }

  const handleRejectTrader = async (traderId: string) => {
    try {
      await updateTrader(traderId, {
        status: 'rejected'
      })

      fetchTraders()
      setShowModal(false)
    } catch (error) {
      console.error('Error rejecting trader:', error)
    }
  }

  const handleSendConfirmationEmail = async (trader: TraderSignup) => {
    setIsSendingEmail(true)
    setActionResult(null)
    
    try {
      const response = await fetch('/api/admin/send-confirmation-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trader.email,
          firstName: trader.firstName,
          shopName: trader.shopName,
          shopHandle: trader.shopHandle
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setActionResult('✅ Confirmation email sent successfully!')
      } else {
        setActionResult(`❌ Failed to send email: ${result.error}`)
      }
    } catch (error: any) {
      setActionResult(`❌ Error: ${error.message}`)
    } finally {
      setIsSendingEmail(false)
    }
  }

  const handleLinkStripeAccount = async (trader: TraderSignup) => {
    const stripeAccountId = prompt(`Enter the Stripe Account ID for ${trader.email}:\n\nExample: acct_1SLomBCmCH0FKfbT`)
    
    if (!stripeAccountId) return
    
    setIsCreatingStripe(true)
    setActionResult(null)
    
    try {
      console.log('Linking Stripe account for:', trader.email, 'with ID:', stripeAccountId)
      
      const response = await fetch('/api/admin/link-stripe-account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trader.email,
          stripeAccountId: stripeAccountId
        })
      })

      console.log('Response status:', response.status)
      const result = await response.json()
      console.log('Response result:', result)
      
      if (result.success) {
        setActionResult(`✅ Stripe account linked successfully! Account ID: ${stripeAccountId}`)
        // Refresh traders to show updated status
        fetchTraders()
      } else {
        setActionResult(`❌ Failed to link Stripe account: ${result.error}`)
      }
    } catch (error: any) {
      console.error('Error linking Stripe account:', error)
      setActionResult(`❌ Error: ${error.message}`)
    } finally {
      setIsCreatingStripe(false)
    }
  }

  const handleUpdateUserRole = async (trader: TraderSignup, role: 'admin' | 'vendor' | 'customer') => {
    setIsCreatingStripe(true)
    setActionResult(null)
    
    try {
      console.log('Updating user role for:', trader.email, 'to role:', role)
      
      const response = await fetch('/api/admin/update-user-role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trader.email,
          role: role
        })
      })

      console.log('Response status:', response.status)
      const result = await response.json()
      console.log('Response result:', result)
      
      if (result.success) {
        setActionResult(`✅ User role updated successfully to ${role}!`)
      } else {
        setActionResult(`❌ Failed to update user role: ${result.error}`)
      }
    } catch (error: any) {
      console.error('Error updating user role:', error)
      setActionResult(`❌ Error: ${error.message}`)
    } finally {
      setIsCreatingStripe(false)
    }
  }

  const handleCreateStripeAccount = async (trader: TraderSignup) => {
    setIsCreatingStripe(true)
    setActionResult(null)
    
    try {
      const response = await fetch('/api/admin/create-stripe-account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          traderId: trader.id,
          email: trader.email,
          firstName: trader.firstName,
          lastName: trader.lastName,
          phone: trader.phone,
          businessType: trader.businessType,
          dateOfBirth: trader.dateOfBirth || '1990-01-01',
          address: trader.address || 'Address not provided',
          postcode: trader.postcode || 'SW1A 1AA',
          websiteUrl: trader.websiteUrl || ''
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setActionResult('✅ Stripe Connect account created successfully!')
        // Refresh traders to show updated status
        fetchTraders()
      } else {
        setActionResult(`❌ Failed to create Stripe account: ${result.error}`)
      }
    } catch (error: any) {
      setActionResult(`❌ Error: ${error.message}`)
    } finally {
      setIsCreatingStripe(false)
    }
  }

  if (loading) {
    return (
      <SimpleAdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-600">Loading traders...</div>
        </div>
      </SimpleAdminLayout>
    )
  }

  return (
    <SimpleAdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Trader Signups</h1>
          <div className="text-sm text-gray-600">
            {traders.length} total signups
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-yellow-600">
              {traders.filter(t => t.status === 'pending_approval').length}
            </div>
            <div className="text-sm text-gray-600">Pending Review</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-green-600">
              {traders.filter(t => t.status === 'approved').length}
            </div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-blue-600">
              {traders.filter(t => t.stripeVerificationStatus === 'verified').length}
            </div>
            <div className="text-sm text-gray-600">Stripe Verified</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-gray-600">
              {traders.filter(t => t.adminReviewed).length}
            </div>
            <div className="text-sm text-gray-600">Reviewed</div>
          </div>
        </div>

        {/* Traders Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trader
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shop
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stripe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {traders.map((trader) => (
                  <tr key={trader.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {trader.firstName} {trader.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{trader.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {trader.shopName}
                        </div>
                        <div className="text-sm text-gray-500">@{trader.shopHandle}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(trader.status)}`}>
                        {trader.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStripeStatusBadgeColor(trader.stripeVerificationStatus)}`}>
                        {trader.stripeVerificationStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(trader.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setSelectedTrader(trader)
                            setShowModal(true)
                          }}
                          className="text-primary hover:text-primary/80"
                        >
                          Quick View
                        </button>
                        <a
                          href={`/admin/traders/${trader.id}`}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          🚀 Manage
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trader Details Modal */}
        {showModal && selectedTrader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Trader Details - {selectedTrader.firstName} {selectedTrader.lastName}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                  <div className="space-y-2">
                    <p><strong>Name:</strong> {selectedTrader.firstName} {selectedTrader.lastName}</p>
                    <p><strong>Email:</strong> {selectedTrader.email}</p>
                    <p><strong>Phone:</strong> {selectedTrader.phone}</p>
                    <p><strong>Business Type:</strong> {selectedTrader.businessType}</p>
                    <p><strong>Estimated Monthly Sales:</strong> {selectedTrader.estimatedMonthlySales}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Shop Information</h3>
                  <div className="space-y-2">
                    <p><strong>Shop Name:</strong> {selectedTrader.shopName}</p>
                    <p><strong>Shop Handle:</strong> @{selectedTrader.shopHandle}</p>
                    <p><strong>Product Category:</strong> {selectedTrader.productCategory}</p>
                    <p><strong>Description:</strong> {selectedTrader.shopDescription}</p>
                  </div>
                </div>
              </div>

              {/* Manual Actions Section */}
              <div className="mt-6 border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Manual Actions</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Use these buttons if automated tasks failed during signup
                </p>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  <button
                    onClick={() => handleSendConfirmationEmail(selectedTrader)}
                    disabled={isSendingEmail}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSendingEmail ? 'Sending...' : '📧 Send Confirmation Email'}
                  </button>
                  
                  <button
                    onClick={() => handleCreateStripeAccount(selectedTrader)}
                    disabled={isCreatingStripe}
                    className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCreatingStripe ? 'Creating...' : '💳 Create Stripe Account'}
                  </button>
                  
                  <button
                    onClick={() => handleLinkStripeAccount(selectedTrader)}
                    disabled={isCreatingStripe}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    🔗 Link Existing Stripe Account
                  </button>
                  
                  <button
                    onClick={() => handleUpdateUserRole(selectedTrader, 'vendor')}
                    disabled={isCreatingStripe}
                    className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    👤 Set as Vendor Role
                  </button>
                </div>

                {/* Action Result Display */}
                {actionResult && (
                  <div className={`p-3 rounded-md text-sm ${
                    actionResult.startsWith('✅') 
                      ? 'bg-green-100 text-green-800 border border-green-200' 
                      : 'bg-red-100 text-red-800 border border-red-200'
                  }`}>
                    {actionResult}
                  </div>
                )}
              </div>

              {/* Approve/Reject Actions */}
              <div className="mt-6 flex justify-end space-x-4">
                <button
                  onClick={() => handleRejectTrader(selectedTrader.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleApproveTrader(selectedTrader.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Approve
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </SimpleAdminLayout>
  )
}
