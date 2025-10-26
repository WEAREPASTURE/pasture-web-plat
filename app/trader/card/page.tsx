"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  DollarSign,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Plus,
  Download,
  Smartphone as Phone,
  Wifi,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpDown,
  TrendingUp,
  Settings
} from 'lucide-react'

interface PastureCard {
  id: string
  cardholderId: string
  last4: string
  brand: 'visa' | 'mastercard'
  type: 'virtual' | 'physical'
  status: 'active' | 'inactive' | 'blocked' | 'cancelled'
  spendingLimit: number
  monthlySpend: number
  createdAt: string
  expiryMonth: number
  expiryYear: number
  cvv?: string
  pin?: string
}

interface CardTransaction {
  id: string
  amount: number
  merchant: string
  category: string
  status: 'pending' | 'completed' | 'declined'
  createdAt: string
  location?: string
}

export default function CardManagementPage() {
  const { profile } = useAuth()
  const [card, setCard] = useState<PastureCard | null>(null)
  const [transactions, setTransactions] = useState<CardTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showCardDetails, setShowCardDetails] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [transferAmount, setTransferAmount] = useState('')
  const [availableBalance, setAvailableBalance] = useState(0)

  useEffect(() => {
    fetchCardData()
  }, [])

  const fetchCardData = async () => {
    try {
      setLoading(true)
      
      // Mock data - in production, fetch from Firebase/Stripe
      const mockCard: PastureCard = {
        id: 'card_123',
        cardholderId: 'ch_123',
        last4: '4242',
        brand: 'visa',
        type: 'virtual',
        status: 'active',
        spendingLimit: 5000,
        monthlySpend: 1250.50,
        createdAt: '2025-10-20T10:30:00Z',
        expiryMonth: 12,
        expiryYear: 2027,
        cvv: '123',
        pin: '1234'
      }

      const mockTransactions: CardTransaction[] = [
        {
          id: 'txn_1',
          amount: -45.50,
          merchant: 'Amazon',
          category: 'Online Shopping',
          status: 'completed',
          createdAt: '2025-10-24T14:30:00Z',
          location: 'London, UK'
        },
        {
          id: 'txn_2',
          amount: -12.99,
          merchant: 'Starbucks',
          category: 'Food & Drink',
          status: 'completed',
          createdAt: '2025-10-23T09:15:00Z',
          location: 'Manchester, UK'
        },
        {
          id: 'txn_3',
          amount: 100.00,
          merchant: 'Transfer from Payout',
          category: 'Transfer',
          status: 'completed',
          createdAt: '2025-10-22T16:45:00Z'
        }
      ]

      setCard(mockCard)
      setTransactions(mockTransactions)
      setAvailableBalance(342.51) // Mock available balance
    } catch (error) {
      console.error('Error fetching card data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCardAction = async (action: string) => {
    try {
      // Mock card actions - in production, call Stripe API
      switch (action) {
        case 'freeze':
          setCard(prev => prev ? { ...prev, status: 'inactive' } : null)
          alert('Card frozen successfully')
          break
        case 'unfreeze':
          setCard(prev => prev ? { ...prev, status: 'active' } : null)
          alert('Card unfrozen successfully')
          break
        case 'cancel':
          if (confirm('Are you sure you want to cancel this card? This action cannot be undone.')) {
            setCard(prev => prev ? { ...prev, status: 'cancelled' } : null)
            alert('Card cancelled successfully')
          }
          break
        case 'order_physical':
          alert('Physical card ordered! You will receive it within 5-7 business days.')
          break
      }
    } catch (error) {
      console.error('Error performing card action:', error)
      alert('Error performing action. Please try again.')
    }
  }

  const handleTransfer = async () => {
    const amount = parseFloat(transferAmount)
    if (amount <= 0 || amount > availableBalance) {
      alert('Invalid amount')
      return
    }

    try {
      // Mock transfer - in production, call Stripe API
      setAvailableBalance(prev => prev - amount)
      setTransferAmount('')
      setShowTransferModal(false)
      alert(`£${amount.toFixed(2)} transferred to card successfully`)
    } catch (error) {
      console.error('Error transferring funds:', error)
      alert('Error transferring funds. Please try again.')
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
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTransactionIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'food & drink':
        return '🍽️'
      case 'online shopping':
        return '🛒'
      case 'transfer':
        return '💸'
      default:
        return '💳'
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

  if (!card) {
    return (
      <TraderLayout currentPage="card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-4">
              <CreditCard className="h-8 w-8 text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">No Pasture Card</h1>
            <p className="text-gray-600 mb-8">
              You don't have a Pasture Card yet. Apply now to get started with instant access to your earnings.
            </p>
            <a
              href="/trader/card/apply"
              className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Apply for Pasture Card
            </a>
          </div>
        </div>
      </TraderLayout>
    )
  }

  return (
    <TraderLayout currentPage="card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pasture Card</h1>
            <p className="text-gray-600">Manage your business card and transactions</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(card.status)}`}>
              {card.status.charAt(0).toUpperCase() + card.status.slice(1)}
            </span>
          </div>
        </div>

        {/* Card Display */}
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Pasture Card</h2>
              <p className="text-primary-100">Business Card</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowCardDetails(!showCardDetails)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                {showCardDetails ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="text-2xl font-mono mb-2">
              {showCardDetails ? `**** **** **** ${card.last4}` : '•••• •••• •••• ••••'}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>{card.expiryMonth.toString().padStart(2, '0')}/{card.expiryYear}</span>
              <span className="uppercase">{card.brand}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-100">Available Balance</p>
              <p className="text-2xl font-bold">£{availableBalance.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-primary-100">Monthly Spend</p>
              <p className="text-lg font-semibold">£{card.monthlySpend.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => setShowTransferModal(true)}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow text-left"
          >
            <ArrowUpDown className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">Transfer Funds</h3>
            <p className="text-sm text-gray-600">Move money from payouts to card</p>
          </button>

          <button
            onClick={() => handleCardAction(card.status === 'active' ? 'freeze' : 'unfreeze')}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow text-left"
          >
            {card.status === 'active' ? <Lock className="w-8 h-8 text-yellow-600 mb-3" /> : <Unlock className="w-8 h-8 text-green-600 mb-3" />}
            <h3 className="font-semibold text-gray-900 mb-1">
              {card.status === 'active' ? 'Freeze Card' : 'Unfreeze Card'}
            </h3>
            <p className="text-sm text-gray-600">
              {card.status === 'active' ? 'Temporarily disable card' : 'Re-enable card usage'}
            </p>
          </button>

          <button
            onClick={() => handleCardAction('order_physical')}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow text-left"
          >
            <CreditCard className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">Order Physical Card</h3>
            <p className="text-sm text-gray-600">Get a physical card delivered</p>
          </button>

          <button className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow text-left">
            <Settings className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">Card Settings</h3>
            <p className="text-sm text-gray-600">Manage spending limits and controls</p>
          </button>
        </div>

        {/* Digital Wallets */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Digital Wallets</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold">🍎</span>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Apple Pay</p>
                <p className="text-sm text-gray-600">Add to Apple Wallet</p>
              </div>
            </button>

            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold">G</span>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Google Pay</p>
                <p className="text-sm text-gray-600">Add to Google Pay</p>
              </div>
            </button>

            <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold">S</span>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Samsung Pay</p>
                <p className="text-sm text-gray-600">Add to Samsung Pay</p>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
            <button className="text-primary hover:text-primary/80 text-sm font-medium">
              View All
            </button>
          </div>

          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-lg">{getTransactionIcon(transaction.category)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.merchant}</p>
                      <p className="text-sm text-gray-600">{transaction.category}</p>
                      {transaction.location && (
                        <p className="text-xs text-gray-500">{transaction.location}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}£{Math.abs(transaction.amount).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Transfer Modal */}
        {showTransferModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Transfer to Card</h3>
                <button
                  onClick={() => setShowTransferModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount to transfer
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
                    <input
                      type="number"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="0.00"
                      max={availableBalance}
                      min="0.01"
                      step="0.01"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Available: £{availableBalance.toFixed(2)}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-md">
                  <p className="text-sm text-gray-600">
                    <strong>Transfer Time:</strong> Instant
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Fee:</strong> No fees for transfers from payouts
                  </p>
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowTransferModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleTransfer}
                    disabled={!transferAmount || parseFloat(transferAmount) <= 0 || parseFloat(transferAmount) > availableBalance}
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Transfer Now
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

