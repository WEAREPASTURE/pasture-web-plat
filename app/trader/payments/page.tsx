"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { CreditCard, DollarSign, Clock, CheckCircle, AlertTriangle, RefreshCw, Plus, Eye, Calendar } from 'lucide-react'
import { getTraderBalance, getTraderPayments, getTraderPayoutRequests, createPayoutRequest } from '@/lib/firebase/payments'

interface Payment {
  id: string
  traderId: string
  amount: number
  status: 'pending' | 'processing' | 'completed' | 'failed'
  type: 'payout' | 'refund' | 'fee'
  description: string
  createdAt: string
  processedAt?: string
  reference?: string
  bankAccount?: string
  stripePayoutId?: string
}

interface PayoutRequest {
  id: string
  traderId: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  requestedAt: string
  processedAt?: string
  reason?: string
  bankAccount?: string
  stripePayoutId?: string
}

interface TraderBalance {
  traderId: string
  availableBalance: number
  pendingBalance: number
  totalEarned: number
  lastUpdated: string
}

export default function TraderPaymentsPage() {
  const { profile } = useAuth()
  const [balance, setBalance] = useState<TraderBalance>({
    traderId: '',
    availableBalance: 0,
    pendingBalance: 0,
    totalEarned: 0,
    lastUpdated: ''
  })
  const [payments, setPayments] = useState<Payment[]>([])
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [showPayoutModal, setShowPayoutModal] = useState(false)
  const [payoutAmount, setPayoutAmount] = useState(0)
  const [isRequestingPayout, setIsRequestingPayout] = useState(false)

  useEffect(() => {
    if (profile?.uid) {
      loadPaymentData()
    }
  }, [profile?.uid])

  const loadPaymentData = async () => {
    if (!profile?.uid) return
    
    setLoading(true)
    try {
      const [balanceData, paymentsData, payoutRequestsData] = await Promise.all([
        getTraderBalance(profile.uid),
        getTraderPayments(profile.uid),
        getTraderPayoutRequests(profile.uid)
      ])
      
      setBalance(balanceData || { traderId: '', availableBalance: 0, pendingBalance: 0, totalEarned: 0, lastUpdated: '' })
      setPayments(paymentsData || [])
      setPayoutRequests(payoutRequestsData || [])
    } catch (error) {
      console.error('Error loading payment data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePayoutRequest = async () => {
    if (!profile?.uid || payoutAmount <= 0 || payoutAmount > balance.availableBalance) return
    
    setIsRequestingPayout(true)
    try {
      await createPayoutRequest(profile.uid, payoutAmount)
      setPayoutAmount(0)
      setShowPayoutModal(false)
      await loadPaymentData() // Refresh data
    } catch (error) {
      console.error('Error creating payout request:', error)
    } finally {
      setIsRequestingPayout(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'processed': return 'bg-blue-100 text-blue-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (!profile) {
    return (
      <TraderLayout currentPage="payments">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-500" />
            <p className="text-gray-600">Profile not found</p>
          </div>
        </div>
      </TraderLayout>
    )
  }

  return (
    <TraderLayout currentPage="payments">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">My Payment Account</h1>
                  <p className="text-sm text-gray-600">Manage your earnings and payouts</p>
                </div>
              </div>
              <button
                onClick={loadPaymentData}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Payout Hold Banner */}
          {profile.payoutHold && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Payouts are on hold whilst we check over a few things
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>Please reach out to trader support for more information.</p>
                    <div className="mt-3">
                      <a
                        href="mailto:risk@wearepasture.co.uk"
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        Contact Support
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Balance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available Balance</p>
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                      <span className="text-gray-400">Loading...</span>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(balance.availableBalance)}</p>
                  )}
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Balance</p>
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                      <span className="text-gray-400">Loading...</span>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-yellow-600">{formatCurrency(balance.pendingBalance)}</p>
                  )}
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Earned</p>
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                      <span className="text-gray-400">Loading...</span>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-blue-600">{formatCurrency(balance.totalEarned)}</p>
                  )}
                </div>
                <CheckCircle className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Payout Request Form */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Request Payout</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payout Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
                    <input
                      type="number"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(parseFloat(e.target.value) || 0)}
                      max={balance.availableBalance}
                      step="0.01"
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="0.00"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Maximum: {formatCurrency(balance.availableBalance)}
                  </p>
                </div>
                <button
                  onClick={() => setShowPayoutModal(true)}
                  disabled={profile.payoutHold || balance.availableBalance <= 0}
                  className="w-full flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Request Payout
                </button>
                {profile.payoutHold && (
                  <p className="text-sm text-red-600 text-center">
                    Payouts are currently on hold
                  </p>
                )}
              </div>
            </div>

            {/* Recent Payout Requests */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Payout Requests</h2>
              {loading ? (
                <div className="text-center py-8">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-500">Loading...</p>
                </div>
              ) : payoutRequests.length === 0 ? (
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500">No payout requests yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {payoutRequests.slice(0, 5).map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{formatCurrency(request.amount)}</p>
                        <p className="text-sm text-gray-500">{formatDate(request.requestedAt)}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Payment History */}
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment History</h2>
            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-gray-400" />
                <p className="text-gray-500">Loading...</p>
              </div>
            ) : payments.length === 0 ? (
              <div className="text-center py-8">
                <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500">No payments yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payments.map((payment) => (
                      <tr key={payment.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatDate(payment.createdAt)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {payment.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                          {payment.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {formatCurrency(payment.amount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Payout Request Modal */}
        {showPayoutModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Payout</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payout Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
                    <input
                      type="number"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(parseFloat(e.target.value) || 0)}
                      max={balance.availableBalance}
                      step="0.01"
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="0.00"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Available: {formatCurrency(balance.availableBalance)}
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowPayoutModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handlePayoutRequest}
                    disabled={isRequestingPayout || payoutAmount <= 0 || payoutAmount > balance.availableBalance}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isRequestingPayout ? 'Requesting...' : 'Request Payout'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </TraderLayout>
  )
}
