"use client"

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { SimpleAdminLayout } from '@/components/layout/SimpleAdminLayout'
import { 
  ArrowLeft, 
  CreditCard, 
  Shield, 
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Lock,
  Unlock,
  Plus,
  Minus,
  Settings,
  Eye,
  Download,
  Ban,
  UserX,
  Zap,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

interface Cardholder {
  id: string
  email: string
  name: string
  status: 'active' | 'inactive' | 'blocked' | 'pending'
  createdAt: string
  spendingLimit: number
  monthlySpend: number
  totalSpend: number
  balance: number
  lastActivity?: string
}

interface Card {
  id: string
  cardholderId: string
  last4: string
  brand: 'visa' | 'mastercard'
  type: 'virtual' | 'physical'
  status: 'active' | 'inactive' | 'blocked' | 'cancelled'
  createdAt: string
  expiryMonth: number
  expiryYear: number
}

interface CardTransaction {
  id: string
  amount: number
  merchant: string
  category: string
  status: 'pending' | 'completed' | 'declined' | 'disputed'
  createdAt: string
  location?: string
  riskScore?: number
}

interface Chargeback {
  id: string
  transactionId: string
  amount: number
  reason: string
  status: 'pending' | 'won' | 'lost' | 'under_review'
  createdAt: string
  dueDate: string
}

export default function CardManagementPage() {
  const params = useParams()
  const router = useRouter()
  const traderId = params.id as string

  const [cardholder, setCardholder] = useState<Cardholder | null>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [transactions, setTransactions] = useState<CardTransaction[]>([])
  const [chargebacks, setChargebacks] = useState<Chargeback[]>([])
  const [loading, setLoading] = useState(true)
  const [showFundModal, setShowFundModal] = useState(false)
  const [fundAmount, setFundAmount] = useState('')
  const [fundReason, setFundReason] = useState('')
  const [showChargebackModal, setShowChargebackModal] = useState(false)
  const [chargebackData, setChargebackData] = useState({
    transactionId: '',
    amount: '',
    reason: ''
  })

  useEffect(() => {
    fetchCardData()
  }, [traderId])

  const fetchCardData = async () => {
    try {
      setLoading(true)
      
      // Mock data - in production, fetch from Firebase/Stripe
      const mockCardholder: Cardholder = {
        id: 'ch_123',
        email: 'gbfinance@craftycowcollective.co.uk',
        name: 'GB Finance',
        status: 'active',
        createdAt: '2025-10-20T10:30:00Z',
        spendingLimit: 10000,
        monthlySpend: 2500.75,
        totalSpend: 12500.25,
        balance: 342.51,
        lastActivity: '2025-10-25T14:30:00Z'
      }

      const mockCards: Card[] = [
        {
          id: 'card_123',
          cardholderId: 'ch_123',
          last4: '4242',
          brand: 'visa',
          type: 'virtual',
          status: 'active',
          createdAt: '2025-10-20T10:30:00Z',
          expiryMonth: 12,
          expiryYear: 2027
        }
      ]

      const mockTransactions: CardTransaction[] = [
        {
          id: 'txn_1',
          amount: -45.50,
          merchant: 'Amazon',
          category: 'Online Shopping',
          status: 'completed',
          createdAt: '2025-10-24T14:30:00Z',
          location: 'London, UK',
          riskScore: 15
        },
        {
          id: 'txn_2',
          amount: -12.99,
          merchant: 'Starbucks',
          category: 'Food & Drink',
          status: 'completed',
          createdAt: '2025-10-23T09:15:00Z',
          location: 'Manchester, UK',
          riskScore: 5
        },
        {
          id: 'txn_3',
          amount: -250.00,
          merchant: 'Suspicious Merchant',
          category: 'Unknown',
          status: 'declined',
          createdAt: '2025-10-22T16:45:00Z',
          location: 'Unknown',
          riskScore: 95
        }
      ]

      const mockChargebacks: Chargeback[] = [
        {
          id: 'cb_1',
          transactionId: 'txn_1',
          amount: 45.50,
          reason: 'Fraudulent transaction',
          status: 'under_review',
          createdAt: '2025-10-25T10:00:00Z',
          dueDate: '2025-11-24T10:00:00Z'
        }
      ]

      setCardholder(mockCardholder)
      setCards(mockCards)
      setTransactions(mockTransactions)
      setChargebacks(mockChargebacks)
    } catch (error) {
      console.error('Error fetching card data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCardholderAction = async (action: string) => {
    try {
      switch (action) {
        case 'block':
          setCardholder(prev => prev ? { ...prev, status: 'blocked' } : null)
          alert('Cardholder blocked successfully')
          break
        case 'unblock':
          setCardholder(prev => prev ? { ...prev, status: 'active' } : null)
          alert('Cardholder unblocked successfully')
          break
        case 'block_scheme':
          alert('Cardholder blocked from scheme - escalated to compliance team')
          break
      }
    } catch (error) {
      console.error('Error performing cardholder action:', error)
      alert('Error performing action. Please try again.')
    }
  }

  const handleCardAction = async (cardId: string, action: string) => {
    try {
      switch (action) {
        case 'block':
          setCards(prev => prev.map(card => 
            card.id === cardId ? { ...card, status: 'blocked' } : card
          ))
          alert('Card blocked successfully')
          break
        case 'unblock':
          setCards(prev => prev.map(card => 
            card.id === cardId ? { ...card, status: 'active' } : card
          ))
          alert('Card unblocked successfully')
          break
        case 'cancel':
          if (confirm('Are you sure you want to cancel this card? This action cannot be undone.')) {
            setCards(prev => prev.map(card => 
              card.id === cardId ? { ...card, status: 'cancelled' } : card
            ))
            alert('Card cancelled successfully')
          }
          break
      }
    } catch (error) {
      console.error('Error performing card action:', error)
      alert('Error performing action. Please try again.')
    }
  }

  const handleFundCard = async () => {
    const amount = parseFloat(fundAmount)
    if (amount <= 0) {
      alert('Invalid amount')
      return
    }

    try {
      // Mock funding - in production, call Stripe API
      setCardholder(prev => prev ? { 
        ...prev, 
        balance: prev.balance + amount 
      } : null)
      setFundAmount('')
      setFundReason('')
      setShowFundModal(false)
      alert(`£${amount.toFixed(2)} funded to card successfully`)
    } catch (error) {
      console.error('Error funding card:', error)
      alert('Error funding card. Please try again.')
    }
  }

  const handleCreateChargeback = async () => {
    const amount = parseFloat(chargebackData.amount)
    if (amount <= 0 || !chargebackData.transactionId || !chargebackData.reason) {
      alert('Please fill in all fields')
      return
    }

    try {
      // Mock chargeback creation - in production, call Stripe API
      const newChargeback: Chargeback = {
        id: `cb_${Date.now()}`,
        transactionId: chargebackData.transactionId,
        amount,
        reason: chargebackData.reason,
        status: 'pending',
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      }
      
      setChargebacks(prev => [newChargeback, ...prev])
      setChargebackData({ transactionId: '', amount: '', reason: '' })
      setShowChargebackModal(false)
      alert('Chargeback created successfully')
    } catch (error) {
      console.error('Error creating chargeback:', error)
      alert('Error creating chargeback. Please try again.')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800'
      case 'blocked':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      case 'pending':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskColor = (riskScore: number) => {
    if (riskScore > 80) return 'text-red-600'
    if (riskScore > 50) return 'text-yellow-600'
    return 'text-green-600'
  }

  if (loading) {
    return (
      <SimpleAdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </SimpleAdminLayout>
    )
  }

  if (!cardholder) {
    return (
      <SimpleAdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No cardholder found</p>
          </div>
        </div>
      </SimpleAdminLayout>
    )
  }

  return (
    <SimpleAdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Card Management</h1>
              <p className="text-sm text-gray-600">Manage {cardholder.name}'s Pasture Card</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(cardholder.status)}`}>
              {cardholder.status.charAt(0).toUpperCase() + cardholder.status.slice(1)}
            </span>
          </div>
        </div>

        {/* Cardholder Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Current Balance</p>
                <p className="text-2xl font-bold text-green-600">£{cardholder.balance.toFixed(2)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Monthly Spend</p>
                <p className="text-2xl font-bold text-blue-600">£{cardholder.monthlySpend.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Spending Limit</p>
                <p className="text-2xl font-bold text-purple-600">£{cardholder.spendingLimit.toFixed(2)}</p>
              </div>
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Spend</p>
                <p className="text-2xl font-bold text-orange-600">£{cardholder.totalSpend.toFixed(2)}</p>
              </div>
              <CreditCard className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setShowFundModal(true)}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-6 h-6 text-green-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Fund Card</p>
                <p className="text-sm text-gray-600">Add funds from central pool</p>
              </div>
            </button>

            <button
              onClick={() => handleCardholderAction(cardholder.status === 'blocked' ? 'unblock' : 'block')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {cardholder.status === 'blocked' ? <Unlock className="w-6 h-6 text-green-600 mr-3" /> : <Lock className="w-6 h-6 text-red-600 mr-3" />}
              <div className="text-left">
                <p className="font-medium text-gray-900">
                  {cardholder.status === 'blocked' ? 'Unblock Cardholder' : 'Block Cardholder'}
                </p>
                <p className="text-sm text-gray-600">
                  {cardholder.status === 'blocked' ? 'Re-enable card usage' : 'Disable card usage'}
                </p>
              </div>
            </button>

            <button
              onClick={() => handleCardholderAction('block_scheme')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Ban className="w-6 h-6 text-red-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Block from Scheme</p>
                <p className="text-sm text-gray-600">Escalate to compliance</p>
              </div>
            </button>

            <button
              onClick={() => setShowChargebackModal(true)}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <AlertTriangle className="w-6 h-6 text-orange-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Create Chargeback</p>
                <p className="text-sm text-gray-600">Report transaction issues</p>
              </div>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cards</h3>
          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center mr-4">
                    <span className="text-white text-xs font-bold">{card.brand.toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">**** **** **** {card.last4}</p>
                    <p className="text-sm text-gray-600">
                      {card.type.charAt(0).toUpperCase() + card.type.slice(1)} • 
                      Expires {card.expiryMonth}/{card.expiryYear}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(card.status)}`}>
                    {card.status.charAt(0).toUpperCase() + card.status.slice(1)}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleCardAction(card.id, card.status === 'blocked' ? 'unblock' : 'block')}
                      className="p-2 text-gray-600 hover:text-gray-900"
                    >
                      {card.status === 'blocked' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleCardAction(card.id, 'cancel')}
                      className="p-2 text-red-600 hover:text-red-800"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Merchant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{transaction.merchant}</p>
                        <p className="text-sm text-gray-500">{transaction.category}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className={`text-sm font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.amount > 0 ? '+' : ''}£{Math.abs(transaction.amount).toFixed(2)}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${getRiskColor(transaction.riskScore || 0)}`}>
                        {transaction.riskScore || 0}/100
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-primary hover:text-primary/80">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chargebacks */}
        {chargebacks.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Chargebacks</h3>
            <div className="space-y-4">
              {chargebacks.map((chargeback) => (
                <div key={chargeback.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Transaction {chargeback.transactionId}</p>
                    <p className="text-sm text-gray-600">{chargeback.reason}</p>
                    <p className="text-xs text-gray-500">
                      Due: {new Date(chargeback.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-red-600">£{chargeback.amount.toFixed(2)}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(chargeback.status)}`}>
                      {chargeback.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fund Modal */}
        {showFundModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Fund Card</h3>
                <button
                  onClick={() => setShowFundModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount to fund
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
                    <input
                      type="number"
                      value={fundAmount}
                      onChange={(e) => setFundAmount(e.target.value)}
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for funding
                  </label>
                  <textarea
                    value={fundReason}
                    onChange={(e) => setFundReason(e.target.value)}
                    placeholder="e.g., Rewards, Gift, Bonus..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={3}
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowFundModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleFundCard}
                    disabled={!fundAmount || parseFloat(fundAmount) <= 0}
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Fund Card
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chargeback Modal */}
        {showChargebackModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Create Chargeback</h3>
                <button
                  onClick={() => setShowChargebackModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction ID
                  </label>
                  <input
                    type="text"
                    value={chargebackData.transactionId}
                    onChange={(e) => setChargebackData(prev => ({ ...prev, transactionId: e.target.value }))}
                    placeholder="txn_123456789"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
                    <input
                      type="number"
                      value={chargebackData.amount}
                      onChange={(e) => setChargebackData(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason
                  </label>
                  <textarea
                    value={chargebackData.reason}
                    onChange={(e) => setChargebackData(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Describe the issue..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={3}
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowChargebackModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateChargeback}
                    disabled={!chargebackData.transactionId || !chargebackData.amount || !chargebackData.reason}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Create Chargeback
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimpleAdminLayout>
  )
}

