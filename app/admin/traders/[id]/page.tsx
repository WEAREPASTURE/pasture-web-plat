"use client"

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { SimpleAdminLayout } from '@/components/layout/SimpleAdminLayout'
import { getFirebaseDb } from '@/lib/firebase'
import { doc, getDoc, updateDoc, collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowLeft, 
  AlertTriangle, 
  Shield, 
  CreditCard, 
  Package, 
  MessageSquare, 
  Settings, 
  FileText,
  Download,
  Eye,
  Ban,
  CheckCircle,
  Clock,
  DollarSign,
  Truck,
  User,
  Mail,
  Lock,
  History,
  Filter,
  Search,
  MoreHorizontal
} from 'lucide-react'

interface TraderData {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  address: string
  postcode: string
  shopName: string
  shopHandle: string
  shopDescription: string
  productCategory: string
  averageDispatchTime: string
  businessType: string
  estimatedMonthlySales: string
  websiteUrl: string
  status: string
  stripeVerificationStatus: string
  stripeAccountId: string
  adminReviewed: boolean
  createdAt: any
  updatedAt: any
  // Additional fields we'll add
  lifetimeGMV?: number
  lifetimeFees?: number
  lastLogin?: any
  charterBadge?: boolean
  pastureCardStatus?: string
  pastureCardEligible?: boolean
  pastureCardNotes?: string
  riskScore?: number
  platformFee?: number
  accountSuspended?: boolean
  payoutHold?: boolean
  payoutHoldUntil?: any
  suspensionReason?: string
  payoutHoldReason?: string
  availableBalance?: number
  pendingBalance?: number
  totalEarned?: number
}

interface Order {
  id: string
  orderId: string
  buyer: string
  amount: number
  status: string
  riskScore: number
  createdAt: any
  products?: Array<{
    productId: string
    traderId: string
    name: string
    price: number
    quantity: number
    imageUrl?: string
  }>
  shippingCost?: number
  orderValue?: number
}

interface Payout {
  id: string
  amount: number
  status: string
  createdAt: any
  description: string
}

export default function TraderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const traderId = params.id as string
  
  const [trader, setTrader] = useState<TraderData | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [payouts, setPayouts] = useState<Payout[]>([])
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [showEmergencyModal, setShowEmergencyModal] = useState(false)
  const [emergencyAction, setEmergencyAction] = useState('')
  const [emergencyReason, setEmergencyReason] = useState('')
  const [showPastureCardModal, setShowPastureCardModal] = useState(false)
  const [showMessageModal, setShowMessageModal] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [showCreditModal, setShowCreditModal] = useState(false)
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [actionResult, setActionResult] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [payoutHoldReason, setPayoutHoldReason] = useState('')
  const [showPayoutHoldModal, setShowPayoutHoldModal] = useState(false)

  useEffect(() => {
    fetchTraderData()
  }, [traderId])

  const fetchTraderData = async () => {
    try {
      setLoading(true)
      const db = getFirebaseDb()
      if (!db) return

      // Fetch trader data from users collection
      const traderDoc = await getDoc(doc(db, 'users', traderId))
      if (traderDoc.exists()) {
        const traderData = traderDoc.data()
        setTrader({
          id: traderDoc.id,
          firstName: traderData.name || '',
          lastName: '',
          email: traderData.email || '',
          phone: '',
          dateOfBirth: '',
          address: '',
          postcode: '',
          shopName: traderData.businessName || '',
          shopHandle: traderData.businessName?.toLowerCase().replace(/\s+/g, '') || '',
          shopDescription: '',
          productCategory: '',
          averageDispatchTime: '2-3 days',
          businessType: '',
          estimatedMonthlySales: '',
          websiteUrl: '',
          status: traderData.status || 'approved',
          stripeVerificationStatus: traderData.stripeVerificationStatus || 'pending',
          stripeAccountId: traderData.stripeAccountId || '',
          adminReviewed: false,
          createdAt: traderData.createdAt || new Date(),
          updatedAt: new Date(),
          // Initialize with zeros, will be updated with real data
          lifetimeGMV: 0,
          lifetimeFees: 0,
          lastLogin: new Date(),
          charterBadge: true,
          pastureCardStatus: 'active',
          riskScore: 85,
          platformFee: 4.5,
          accountSuspended: false,
          payoutHold: false
        })
      }

      // Fetch real orders for this trader
      console.log('Fetching orders for trader ID:', traderId)
      const ordersRef = collection(db, 'orders')
      
      // First, let's get all orders to see what's in the database
      const allOrdersSnapshot = await getDocs(ordersRef)
      console.log('Total orders in database:', allOrdersSnapshot.size)
      
      allOrdersSnapshot.forEach((doc) => {
        const orderData = doc.data()
        console.log('Order data:', { 
          id: doc.id, 
          traderId: orderData.traderId, 
          customerId: orderData.customerId,
          total: orderData.total,
          status: orderData.status 
        })
      })
      
      // Try to get orders for this specific trader
      const ordersQuery = query(
        ordersRef,
        where('traderId', '==', traderId)
      )
      const ordersSnapshot = await getDocs(ordersQuery)
      console.log('Orders found for trader:', ordersSnapshot.size)
      
      const realOrders: Order[] = []
      ordersSnapshot.forEach((doc) => {
        const orderData = doc.data()
        console.log('Trader order data:', { id: doc.id, ...orderData })
        // Calculate order value (total - shipping)
        const total = orderData.total || 0
        const shippingCost = orderData.shippingCost || 0
        const orderValue = total - shippingCost
        
        console.log('Order calculation:', {
          orderId: doc.id,
          total,
          shippingCost,
          orderValue,
          orderData: orderData
        })
        
        // If orderValue is still 0 or undefined, use the total as fallback
        const finalOrderValue = orderValue > 0 ? orderValue : total
        
        realOrders.push({
          id: doc.id,
          orderId: orderData.orderNumber || doc.id,
          buyer: orderData.customerId || 'Unknown',
          amount: total,
          status: orderData.status || 'pending',
          riskScore: Math.floor(Math.random() * 100), // Mock risk score for now
          createdAt: orderData.createdAt ? new Date(orderData.createdAt) : new Date(),
          products: orderData.products || [],
          shippingCost: shippingCost,
          orderValue: finalOrderValue
        })
      })
      
      // If no orders found with traderId, try to find orders where products contain this trader
      if (realOrders.length === 0) {
        console.log('No orders found with traderId, checking products array...')
        allOrdersSnapshot.forEach((doc) => {
          const orderData = doc.data()
          if (orderData.products && Array.isArray(orderData.products)) {
            const hasTraderProducts = orderData.products.some((product: any) => product.traderId === traderId)
            if (hasTraderProducts) {
              console.log('Found order with trader products:', { id: doc.id, ...orderData })
              
              // Calculate order value for this order too
              const total = orderData.total || 0
              const shippingCost = orderData.shippingCost || 0
              const orderValue = total - shippingCost
              const finalOrderValue = orderValue > 0 ? orderValue : total
              
              realOrders.push({
                id: doc.id,
                orderId: orderData.orderNumber || doc.id,
                buyer: orderData.customerId || 'Unknown',
                amount: total,
                status: orderData.status || 'pending',
                riskScore: Math.floor(Math.random() * 100),
                createdAt: orderData.createdAt ? new Date(orderData.createdAt) : new Date(),
                products: orderData.products || [],
                shippingCost: shippingCost,
                orderValue: finalOrderValue
              })
            }
          }
        })
      }
      
      console.log('Final orders for trader:', realOrders.length)
      setOrders(realOrders)

      // Calculate real balances from orders using correct logic
      console.log('Starting financial calculations with orders:', realOrders)
      
      const lifetimeGMV = realOrders.reduce((sum, order) => {
        console.log('Adding to GMV:', { orderId: order.id, orderValue: order.orderValue, currentSum: sum })
        return sum + (order.orderValue || 0)
      }, 0)
      
      const platformFee = 4.5 // Use default platform fee for calculation
      const lifetimeFees = lifetimeGMV * (platformFee / 100)
      
      const pendingOrders = realOrders.filter(order => order.status === 'pending' || order.status === 'confirmed')
      console.log('Pending orders:', pendingOrders)
      
      const pendingOrderValue = pendingOrders.reduce((sum, order) => sum + (order.orderValue || 0), 0)
      const pendingFees = pendingOrderValue * (platformFee / 100)
      const pendingBalance = pendingOrderValue - pendingFees
      
      const completedOrders = realOrders.filter(order => order.status === 'delivered' || order.status === 'shipped')
      const completedOrderValue = completedOrders.reduce((sum, order) => sum + (order.orderValue || 0), 0)
      const completedFees = completedOrderValue * (platformFee / 100)
      const availableBalance = completedOrderValue - completedFees

      console.log('Financial calculations:', {
        lifetimeGMV,
        lifetimeFees,
        pendingBalance,
        availableBalance,
        pendingOrderValue,
        pendingFees,
        realOrdersCount: realOrders.length,
        pendingOrdersCount: pendingOrders.length
      })

      // Update trader with real financial data
      setTrader(prev => prev ? {
        ...prev,
        lifetimeGMV: lifetimeGMV,
        lifetimeFees: lifetimeFees,
        availableBalance: availableBalance,
        pendingBalance: pendingBalance,
        totalEarned: lifetimeGMV,
        platformFee: platformFee
      } : null)

      // Fetch recent payouts (mock data for now - you'd implement real payout tracking)
      setPayouts([
        {
          id: '1',
          amount: availableBalance > 0 ? availableBalance : 0,
          status: 'completed',
          createdAt: new Date(),
          description: 'Available balance'
        }
      ])

    } catch (error) {
      console.error('Error fetching trader data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEmergencyAction = async () => {
    if (!trader) return
    
    try {
      setIsLoading(true)
      const response = await fetch('/api/admin/trader-actions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: emergencyAction,
          traderId,
          data: {
            reason: emergencyReason,
            adminId: 'current-admin', // You'd get this from auth context
            holdUntil: emergencyAction === 'hold_payouts' ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) : null
          }
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setActionResult(`✅ ${result.message}`)
        fetchTraderData() // Refresh data
      } else {
        setActionResult(`❌ ${result.error}`)
      }

      setShowEmergencyModal(false)
      setEmergencyAction('')
      setEmergencyReason('')
    } catch (error) {
      console.error('Error performing emergency action:', error)
      setActionResult(`❌ Error: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTraderAction = async (action: string, data: any) => {
    try {
      setIsLoading(true)
      setActionResult(null)
      
      const response = await fetch('/api/admin/trader-actions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          traderId,
          data: {
            ...data,
            adminId: 'current-admin' // You'd get this from auth context
          }
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setActionResult(`✅ ${result.message}`)
        
        // Handle status updates
        if (result.statusUpdate && trader) {
          setTrader(prev => prev ? { ...prev, status: result.statusUpdate } : null)
          console.log('Status updated to:', result.statusUpdate)
        }
        
        fetchTraderData() // Refresh data
      } else {
        setActionResult(`❌ ${result.error}`)
      }
    } catch (error) {
      console.error(`Error performing ${action}:`, error)
      setActionResult(`❌ Error: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'suspended': return 'bg-red-100 text-red-800'
      case 'pending_approval': return 'bg-yellow-100 text-yellow-800'
      case 'legal_review': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStripeStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'restricted': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <SimpleAdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-600">Loading trader details...</div>
        </div>
      </SimpleAdminLayout>
    )
  }

  if (!trader) {
    return (
      <SimpleAdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600">Trader not found</div>
        </div>
      </SimpleAdminLayout>
    )
  }

  return (
    <SimpleAdminLayout>
      <div className="space-y-6">
        {/* Top Bar - Sticky */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">@{trader.shopHandle}</h1>
                <p className="text-sm text-gray-600">{trader.shopName}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(trader.status)}`}>
                {trader.status === 'legal_review' ? 'LEGAL REVIEW' : trader.status.replace('_', ' ').toUpperCase()}
              </span>
              
              {trader.payoutHold && (
                <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-orange-100 text-orange-800">
                  PAYOUT HOLD
                </span>
              )}
              
              <button
                onClick={() => setShowEmergencyModal(true)}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency
              </button>
            </div>
          </div>
        </div>

        {/* Payout Hold Banner */}
        {trader.payoutHold && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Payouts are on hold for this account
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>Reason: {trader.payoutHoldReason || 'No reason provided'}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Layout - Order Inspector as Center Piece */}
        <div className="space-y-6">
          {/* Top Row - Glance and Balances Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* At a Glance Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">At a Glance</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Lifetime GMV</span>
                    <span className="font-semibold text-green-600">£{trader.lifetimeGMV?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Platform Fees</span>
                    <span className="font-semibold text-blue-600">£{trader.lifetimeFees?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Avg Dispatch</span>
                    <span className="font-semibold">{trader.averageDispatchTime}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Stripe Status</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStripeStatusColor(trader.stripeVerificationStatus)}`}>
                      {trader.stripeVerificationStatus.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Pasture Card</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      trader.pastureCardStatus === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {trader.pastureCardStatus?.toUpperCase() || 'NONE'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Risk Score</span>
                    <span className={`font-semibold ${
                      trader.riskScore && trader.riskScore > 80 ? 'text-green-600' : 
                      trader.riskScore && trader.riskScore > 50 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {trader.riskScore}/100
                    </span>
                  </div>
                </div>
              </div>
            </div>

          {/* Trader Balances Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                Trader Balances
              </h3>
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-600">Platform Fee:</label>
                <select 
                  value={trader?.platformFee || 4.5} 
                  onChange={(e) => {
                    if (trader) {
                      setTrader(prev => prev ? { ...prev, platformFee: parseFloat(e.target.value) } : null)
                    }
                  }}
                  className="px-2 py-1 border border-gray-300 rounded text-sm"
                >
                  <option value="3.5">3.5%</option>
                  <option value="4.0">4.0%</option>
                  <option value="4.5">4.5%</option>
                  <option value="5.0">5.0%</option>
                  <option value="5.5">5.5%</option>
                </select>
              </div>
            </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Available:</span>
                    <span className="font-semibold text-green-600">£{(trader?.availableBalance || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Pending:</span>
                    <span className="font-semibold text-yellow-600">£{(trader?.pendingBalance || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">On Hold:</span>
                    <span className="font-semibold text-red-600">£0.00</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Earned:</span>
                    <span className="font-semibold text-gray-900">£{(trader?.totalEarned || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">This Month:</span>
                    <span className="font-semibold text-gray-900">£{(trader?.totalEarned || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Next Payout:</span>
                    <span className="font-semibold text-blue-600">
                      {trader?.availableBalance && trader.availableBalance > 0 ? 'Available Now' : 'No funds'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm">
                  Process Payout
                </button>
                <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm">
                  View History
                </button>
              </div>
            </div>
          </div>

          {/* Center - Large Order Inspector */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-900 flex items-center">
                <Package className="w-7 h-7 mr-3 text-purple-600" />
                Order Inspector
              </h3>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                View All Orders (24 total)
              </button>
            </div>
            
            {/* Quick Filters */}
            <div className="flex gap-2 mb-6">
              <button className="px-4 py-2 text-sm rounded-full bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">
                All Orders
              </button>
              <button className="px-4 py-2 text-sm rounded-full bg-red-100 text-red-800 hover:bg-red-200 transition-colors">
                Disputed
              </button>
              <button className="px-4 py-2 text-sm rounded-full bg-orange-100 text-orange-800 hover:bg-orange-200 transition-colors">
                High Risk
              </button>
              <button className="px-4 py-2 text-sm rounded-full bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition-colors">
                Late Dispatch
              </button>
              <button className="px-4 py-2 text-sm rounded-full bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors">
                Pending
              </button>
            </div>

            {/* Large Orders Table */}
            <div className="border rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Buyer</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Risk</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                        No orders found for this trader
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50 cursor-pointer">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{order.orderId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {order.buyer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          £{order.amount.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                            order.riskScore > 80 ? 'bg-red-100 text-red-800' :
                            order.riskScore > 50 ? 'bg-orange-100 text-orange-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {order.riskScore > 80 ? 'High' : order.riskScore > 50 ? 'Medium' : 'Low'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {order.createdAt.toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-800"
                            onClick={() => {
                              setSelectedOrder(order)
                              setShowOrderModal(true)
                            }}>
                          View Details
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Section - Action Tiles */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Payout Controls */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payout Controls
                  </h3>
                  <button
                    onClick={() => setActiveSection(activeSection === 'payouts' ? null : 'payouts')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Hold Payouts</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={trader.payoutHold || false}
                        className="sr-only peer"
                        onChange={() => {
                          if (trader.payoutHold) {
                            // If currently holding, show modal to remove hold
                            setShowPayoutHoldModal(true)
                          } else {
                            // If not holding, show modal to add hold
                            setShowPayoutHoldModal(true)
                          }
                        }}
                      />
                      <div className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
                        trader.payoutHold ? 'bg-red-600' : 'bg-gray-200'
                      }`}></div>
                    </label>
                  </div>
                  
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Force Instant Payout
                  </button>
                  
                  <button 
                    onClick={() => router.push(`/admin/traders/${traderId}/ledger`)}
                    className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                  >
                    View Financial Ledger
                  </button>
                  
                  <button 
                    onClick={() => router.push(`/admin/traders/${traderId}/card`)}
                    className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                  >
                    Card Management
                  </button>
                  
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                    View Payout History
                  </button>
                </div>
              </div>


              {/* Communication */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Communication
                  </h3>
                  <button
                    onClick={() => setActiveSection(activeSection === 'communication' ? null : 'communication')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowMessageModal(true)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Send In-App Message
                  </button>
                  
                  <button 
                    onClick={() => setShowEmailModal(true)}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Send Email
                  </button>
                  
                  <button 
                    onClick={() => handleTraderAction('add_internal_note', {
                      note: prompt('Enter internal note:'),
                      reason: 'Internal note added'
                    })}
                    className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Add Internal Note
                  </button>
                </div>
              </div>

              {/* Security & Trust */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Security & Trust
                  </h3>
                  <button
                    onClick={() => setActiveSection(activeSection === 'security' ? null : 'security')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => handleTraderAction('reset_password', {
                      reason: 'Password reset requested by admin'
                    })}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Reset Password
                  </button>
                  
                  <button 
                    onClick={() => handleTraderAction('force_2fa_reset', {
                      reason: '2FA reset requested by admin'
                    })}
                    className="w-full px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors"
                  >
                    Force 2FA Reset
                  </button>
                  
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                    View Login History
                  </button>
                  
                  <button 
                    onClick={() => handleTraderAction('suspend_account', {
                      reason: prompt('Enter suspension reason:') || 'Account suspended by admin'
                    })}
                    className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                  >
                    Suspend Account
                  </button>
                </div>
              </div>

              {/* Pasture Card Management */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Pasture Card Management
                  </h3>
                  <button
                    onClick={() => setShowPastureCardModal(true)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Manage
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      trader.pastureCardStatus === 'active' ? 'bg-green-100 text-green-800' : 
                      trader.pastureCardStatus === 'frozen' ? 'bg-red-100 text-red-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {trader.pastureCardStatus?.toUpperCase() || 'NONE'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Eligible</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      trader.pastureCardEligible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {trader.pastureCardEligible ? 'YES' : 'NO'}
                    </span>
                  </div>
                  
                  {trader.pastureCardNotes && (
                    <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                      {trader.pastureCardNotes}
                    </div>
                  )}
                  
                  <button 
                    onClick={() => handleTraderAction('send_pasture_card_offer', {
                      feeReduction: '2%',
                      requiredRating: '4.5+',
                      requiredDispatchTime: '3 days',
                      requiredResponseTime: '24 hours'
                    })}
                    disabled={isLoading}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
                  >
                    {isLoading ? 'Sending...' : 'Send Card Offer'}
                  </button>
                </div>
              </div>

              {/* Financial Levers */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Financial Levers
                  </h3>
                  <button
                    onClick={() => setActiveSection(activeSection === 'financial' ? null : 'financial')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Platform Fee</label>
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={trader.platformFee || 4.5}
                      onChange={(e) => handleTraderAction('adjust_platform_fee', {
                        fee: parseFloat(e.target.value),
                        oldFee: trader.platformFee,
                        reason: 'Platform fee adjustment'
                      })}
                    >
                      <option value="0">0%</option>
                      <option value="3">3%</option>
                      <option value="4.5">4.5%</option>
                      <option value="5">5%</option>
                      <option value="6">6%</option>
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => setShowCreditModal(true)}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    One-off Credit
                  </button>
                  
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                    View Fee-Credit Ledger
                  </button>
                </div>
              </div>

              {/* Legal / Compliance */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Legal / Compliance
                  </h3>
                  <button
                    onClick={() => setActiveSection(activeSection === 'legal' ? null : 'legal')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Download KYC Documents
                  </button>
                  
                  <button 
                    onClick={() => handleTraderAction('flag_legal_review', {
                      reason: 'Legal review requested by admin',
                      comment: 'Trader flagged for legal review'
                    })}
                    disabled={isLoading}
                    className="w-full px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 disabled:opacity-50 transition-colors"
                  >
                    {isLoading ? 'Processing...' : 'Flag for Legal Review'}
                  </button>
                  
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                    GDPR Export
                  </button>
                  
                  <button className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
        </div>

        {/* Action Result Display */}
        {actionResult && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
            actionResult.startsWith('✅') 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{actionResult}</span>
              <button
                onClick={() => setActionResult(null)}
                className="ml-4 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Pasture Card Management Modal */}
        <AnimatePresence>
          {showPastureCardModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-lg w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Pasture Card Management</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={(e) => handleTraderAction('update_pasture_card', {
                        status: e.target.value,
                        eligible: trader?.pastureCardEligible,
                        notes: trader?.pastureCardNotes
                      })}
                    >
                      <option value="none">None</option>
                      <option value="active">Active</option>
                      <option value="frozen">Frozen</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="eligible"
                          value="true"
                          checked={trader?.pastureCardEligible}
                          onChange={() => handleTraderAction('update_pasture_card', {
                            status: trader?.pastureCardStatus,
                            eligible: true,
                            notes: trader?.pastureCardNotes
                          })}
                          className="mr-2"
                        />
                        Eligible
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="eligible"
                          value="false"
                          checked={!trader?.pastureCardEligible}
                          onChange={() => handleTraderAction('update_pasture_card', {
                            status: trader?.pastureCardStatus,
                            eligible: false,
                            notes: trader?.pastureCardNotes
                          })}
                          className="mr-2"
                        />
                        Not Eligible
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      placeholder="Add notes about Pasture Card status..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      onChange={(e) => handleTraderAction('update_pasture_card', {
                        status: trader?.pastureCardStatus,
                        eligible: trader?.pastureCardEligible,
                        notes: e.target.value
                      })}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowPastureCardModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => handleTraderAction('send_pasture_card_offer', {
                      feeReduction: '2%',
                      requiredRating: '4.5+',
                      requiredDispatchTime: '3 days',
                      requiredResponseTime: '24 hours'
                    })}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Send Offer Email
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message Modal */}
        <AnimatePresence>
          {showMessageModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Send In-App Message</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="Message subject..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      placeholder="Enter your message..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowMessageModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleTraderAction('send_message', {
                        subject: 'Admin Message',
                        body: 'This is a test message from admin.',
                        priority: 'normal'
                      })
                      setShowMessageModal(false)
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Modal */}
        <AnimatePresence>
          {showEmailModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Send Email</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option value="welcome">Welcome Email</option>
                      <option value="approval">Approval Email</option>
                      <option value="custom">Custom Email</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="Email subject..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      placeholder="Enter your email content..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      rows={4}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowEmailModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleTraderAction('send_email', {
                        template: 'custom',
                        subject: 'Admin Email',
                        body: 'This is a test email from admin.'
                      })
                      setShowEmailModal(false)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Send Email
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Credit Modal */}
        <AnimatePresence>
          {showCreditModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">One-off Credit</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount (£)</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                    <textarea
                      placeholder="Enter reason for this credit..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      rows={3}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowCreditModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleTraderAction('one_off_credit', {
                        amount: 50.00,
                        reason: 'One-off credit for excellent performance'
                      })
                      setShowCreditModal(false)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Add Credit
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Emergency Action Modal */}
        <AnimatePresence>
          {showEmergencyModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Emergency Action</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
                    <select
                      value={emergencyAction}
                      onChange={(e) => setEmergencyAction(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="">Select action...</option>
                      <option value="suspend">Suspend Account</option>
                      <option value="hold_payouts">Hold Payouts</option>
                      <option value="restrict">Restrict Account</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                    <textarea
                      value={emergencyReason}
                      onChange={(e) => setEmergencyReason(e.target.value)}
                      placeholder="Enter reason for this action..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      rows={3}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowEmergencyModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleEmergencyAction}
                    disabled={!emergencyAction || !emergencyReason || isLoading}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? 'Processing...' : 'Execute Action'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Order Detail Modal */}
        <AnimatePresence>
          {showOrderModal && selectedOrder && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    Order Details - #{selectedOrder.orderId}
                  </h3>
                  <button
                    onClick={() => setShowOrderModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Order Information */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Order Information</h4>
                      <div className="space-y-2">
                        <p><strong>Order ID:</strong> #{selectedOrder.orderId}</p>
                        <p><strong>Buyer:</strong> {selectedOrder.buyer}</p>
                        <p><strong>Total Amount:</strong> £{selectedOrder.amount.toFixed(2)}</p>
                        <p><strong>Order Value:</strong> £{(selectedOrder.orderValue || 0).toFixed(2)}</p>
                        <p><strong>Shipping:</strong> £{(selectedOrder.shippingCost || 0).toFixed(2)}</p>
                        <p><strong>Status:</strong>
                          <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            selectedOrder.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            selectedOrder.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                          </span>
                        </p>
                        <p><strong>Risk Score:</strong> {selectedOrder.riskScore}/100</p>
                        <p><strong>Created:</strong> {selectedOrder.createdAt.toLocaleDateString()}</p>
                      </div>
                    </div>

                  {/* Order Actions */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Order Actions</h4>
                    <div className="space-y-3">
                      <button 
                        onClick={() => handleTraderAction('update_order_status', {
                          orderId: selectedOrder.id,
                          status: 'shipped',
                          reason: 'Order marked as shipped by admin'
                        })}
                        disabled={selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered' || selectedOrder.status === 'cancelled'}
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Mark as Shipped
                      </button>
                      
                      <button 
                        onClick={() => handleTraderAction('update_order_status', {
                          orderId: selectedOrder.id,
                          status: 'delivered',
                          reason: 'Order marked as delivered by admin'
                        })}
                        disabled={selectedOrder.status === 'delivered' || selectedOrder.status === 'cancelled'}
                        className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Mark as Delivered
                      </button>
                      
                      <button 
                        onClick={() => handleTraderAction('cancel_order', {
                          orderId: selectedOrder.id,
                          reason: prompt('Enter cancellation reason:') || 'Order cancelled by admin'
                        })}
                        disabled={selectedOrder.status === 'cancelled' || selectedOrder.status === 'delivered'}
                        className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Cancel Order
                      </button>
                      
                      <button 
                        onClick={() => handleTraderAction('refund_order', {
                          orderId: selectedOrder.id,
                          amount: selectedOrder.amount,
                          reason: prompt('Enter refund reason:') || 'Order refunded by admin'
                        })}
                        disabled={selectedOrder.status === 'cancelled'}
                        className="w-full px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Process Refund
                      </button>
                    </div>
                  </div>
                </div>

                  {/* Products in Order */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Products in Order</h4>
                    {selectedOrder.products && selectedOrder.products.length > 0 ? (
                      <div className="space-y-3">
                        {selectedOrder.products.map((product, index) => (
                          <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                            {product.imageUrl && (
                              <img 
                                src={product.imageUrl} 
                                alt={product.name}
                                className="w-12 h-12 object-cover rounded"
                              />
                            )}
                            <div className="flex-1">
                              <h5 className="font-medium text-gray-900">{product.name}</h5>
                              <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                              <p className="text-sm text-gray-600">Price: £{product.price.toFixed(2)} each</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-gray-900">£{(product.price * product.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                        <div className="border-t pt-3">
                          <div className="flex justify-between text-sm">
                            <span>Subtotal:</span>
                            <span>£{(selectedOrder.orderValue || 0).toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Shipping:</span>
                            <span>£{(selectedOrder.shippingCost || 0).toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between font-medium text-lg border-t pt-2">
                            <span>Total:</span>
                            <span>£{selectedOrder.amount.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500">No products found in this order</p>
                    )}
                  </div>

                  {/* Order Notes */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Order Notes</h4>
                    <textarea
                      placeholder="Add notes about this order..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                    <button
                      onClick={() => handleTraderAction('add_order_note', {
                        orderId: selectedOrder.id,
                        note: 'Admin note added'
                      })}
                      className="mt-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Add Note
                    </button>
                  </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowOrderModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Payout Hold Modal */}
        <AnimatePresence>
          {showPayoutHoldModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 mx-4 max-w-md w-full"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    {trader.payoutHold ? 'Remove Payout Hold' : 'Hold Payouts'}
                  </h3>
                  <button
                    onClick={() => setShowPayoutHoldModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for {trader.payoutHold ? 'removing hold' : 'holding payouts'}:
                    </label>
                    <textarea
                      value={payoutHoldReason}
                      onChange={(e) => setPayoutHoldReason(e.target.value)}
                      placeholder="Enter reason for holding payouts..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => setShowPayoutHoldModal(false)}
                      className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          setIsLoading(true)
                          const db = getFirebaseDb()
                          if (!db) return

                          await updateDoc(doc(db, 'users', traderId), {
                            payoutHold: !trader.payoutHold,
                            payoutHoldReason: payoutHoldReason,
                            payoutHoldDate: new Date().toISOString()
                          })

                          // Update local state
                          setTrader(prev => prev ? {
                            ...prev,
                            payoutHold: !trader.payoutHold,
                            payoutHoldReason: payoutHoldReason
                          } : null)

                          setShowPayoutHoldModal(false)
                          setPayoutHoldReason('')
                          setActionResult(trader.payoutHold ? 'Payout hold removed successfully' : 'Payouts are now on hold')
                        } catch (error) {
                          console.error('Error updating payout hold:', error)
                          setActionResult('Error updating payout hold')
                        } finally {
                          setIsLoading(false)
                        }
                      }}
                      disabled={isLoading}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
                    >
                      {isLoading ? 'Processing...' : (trader.payoutHold ? 'Remove Hold' : 'Hold Payouts')}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SimpleAdminLayout>
  )
}
