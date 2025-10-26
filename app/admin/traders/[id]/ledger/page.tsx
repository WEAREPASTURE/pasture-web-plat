"use client"

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { SimpleAdminLayout } from '@/components/layout/SimpleAdminLayout'
import { 
  ArrowLeft, 
  Download, 
  Filter, 
  Search, 
  Calendar,
  DollarSign,
  CreditCard,
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react'

interface FinancialTransaction {
  id: string
  transactionId: string
  traderId: string
  type: 'gross_payment' | 'fee_deduction' | 'payout_request' | 'payout_processed' | 'shipping_label' | 'refund' | 'adjustment'
  description: string
  orderId?: string
  amount: number
  balance: number
  createdAt: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled'
  reference?: string
  metadata?: {
    orderNumber?: string
    customerEmail?: string
    stripeTransactionId?: string
    bankAccount?: string
  }
}

export default function FinancialLedgerPage() {
  const params = useParams()
  const router = useRouter()
  const traderId = params.id as string

  const [transactions, setTransactions] = useState<FinancialTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [currentBalance, setCurrentBalance] = useState(0)

  useEffect(() => {
    fetchFinancialData()
  }, [traderId])

  const fetchFinancialData = async () => {
    try {
      setLoading(true)
      
      // Mock data for now - in production, fetch from Firebase
      const mockTransactions: FinancialTransaction[] = [
        {
          id: '1',
          transactionId: 'TXN-2025-001',
          traderId,
          type: 'gross_payment',
          description: 'Gross payment for order #ORD-1761428902938-4669',
          orderId: 'ORD-1761428902938-4669',
          amount: 3.50,
          balance: 3.50,
          createdAt: '2025-10-25T21:48:22.938Z',
          status: 'completed',
          reference: 'STRIPE_PI_123456789',
          metadata: {
            orderNumber: 'ORD-1761428902938-4669',
            customerEmail: 'johnblack0601@gmail.com',
            stripeTransactionId: 'pi_123456789'
          }
        },
        {
          id: '2',
          transactionId: 'TXN-2025-002',
          traderId,
          type: 'fee_deduction',
          description: 'Platform fee (4.5%) for order #ORD-1761428902938-4669',
          orderId: 'ORD-1761428902938-4669',
          amount: -0.16,
          balance: 3.34,
          createdAt: '2025-10-25T21:48:23.000Z',
          status: 'completed',
          reference: 'FEE-001'
        },
        {
          id: '3',
          transactionId: 'TXN-2025-003',
          traderId,
          type: 'payout_request',
          description: 'Payout request to bank account ending 1234',
          amount: -3.34,
          balance: 0.00,
          createdAt: '2025-10-25T22:00:00.000Z',
          status: 'pending',
          reference: 'PAYOUT-001',
          metadata: {
            bankAccount: '****1234'
          }
        }
      ]

      setTransactions(mockTransactions)
      setCurrentBalance(mockTransactions[mockTransactions.length - 1]?.balance || 0)
    } catch (error) {
      console.error('Error fetching financial data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'gross_payment':
        return <DollarSign className="w-4 h-4 text-green-600" />
      case 'fee_deduction':
        return <CreditCard className="w-4 h-4 text-red-600" />
      case 'payout_request':
        return <Package className="w-4 h-4 text-blue-600" />
      case 'payout_processed':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'shipping_label':
        return <Truck className="w-4 h-4 text-purple-600" />
      case 'refund':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'gross_payment':
        return 'text-green-600'
      case 'fee_deduction':
        return 'text-red-600'
      case 'payout_request':
        return 'text-blue-600'
      case 'payout_processed':
        return 'text-green-600'
      case 'shipping_label':
        return 'text-purple-600'
      case 'refund':
        return 'text-orange-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.orderId?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === 'all' || transaction.type === filterType
    
    const matchesDate = !dateRange.start || !dateRange.end || 
                       (new Date(transaction.createdAt) >= new Date(dateRange.start) &&
                        new Date(transaction.createdAt) <= new Date(dateRange.end))
    
    return matchesSearch && matchesType && matchesDate
  })

  const exportLedger = () => {
    const csvContent = [
      ['Transaction ID', 'Description', 'Credit', 'Debit', 'Balance', 'Date', 'Status'],
      ...filteredTransactions.map(t => [
        t.transactionId,
        t.description,
        t.amount > 0 ? t.amount.toFixed(2) : '',
        t.amount < 0 ? Math.abs(t.amount).toFixed(2) : '',
        t.balance.toFixed(2),
        new Date(t.createdAt).toLocaleDateString(),
        t.status
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `financial-ledger-${traderId}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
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
              <h1 className="text-2xl font-bold text-gray-900">Financial Ledger</h1>
              <p className="text-sm text-gray-600">Complete transaction history for trader</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="bg-white px-4 py-2 rounded-lg border">
              <span className="text-sm text-gray-600">Current Balance:</span>
              <span className="ml-2 font-semibold text-lg">£{currentBalance.toFixed(2)}</span>
            </div>
            <button
              onClick={exportLedger}
              className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search transactions..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Types</option>
                <option value="gross_payment">Gross Payments</option>
                <option value="fee_deduction">Fee Deductions</option>
                <option value="payout_request">Payout Requests</option>
                <option value="payout_processed">Payouts Processed</option>
                <option value="shipping_label">Shipping Labels</option>
                <option value="refund">Refunds</option>
                <option value="adjustment">Adjustments</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Financial Ledger Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Detail
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Credit In
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Debit Out
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Balance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getTransactionIcon(transaction.type)}
                          <span className="ml-2 text-sm font-medium text-gray-900">
                            {transaction.transactionId}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{transaction.description}</div>
                        {transaction.metadata?.orderNumber && (
                          <div className="text-xs text-gray-500">
                            Order: {transaction.metadata.orderNumber}
                          </div>
                        )}
                        {transaction.metadata?.customerEmail && (
                          <div className="text-xs text-gray-500">
                            Customer: {transaction.metadata.customerEmail}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {transaction.amount > 0 && (
                          <span className="text-sm font-medium text-green-600">
                            £{transaction.amount.toFixed(2)}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {transaction.amount < 0 && (
                          <span className="text-sm font-medium text-red-600">
                            £{Math.abs(transaction.amount).toFixed(2)}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">
                          £{transaction.balance.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-green-600">
                  £{filteredTransactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <CreditCard className="w-8 h-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Debits</p>
                <p className="text-2xl font-bold text-red-600">
                  £{Math.abs(filteredTransactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Package className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Payouts</p>
                <p className="text-2xl font-bold text-blue-600">
                  £{Math.abs(filteredTransactions.filter(t => t.type === 'payout_request' || t.type === 'payout_processed').reduce((sum, t) => sum + t.amount, 0)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Fees Collected</p>
                <p className="text-2xl font-bold text-orange-600">
                  £{Math.abs(filteredTransactions.filter(t => t.type === 'fee_deduction').reduce((sum, t) => sum + t.amount, 0)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SimpleAdminLayout>
  )
}

