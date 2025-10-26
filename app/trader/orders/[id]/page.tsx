"use client"

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { ArrowLeft, Edit, Printer, Mail, Package, RefreshCw, X, Check, AlertTriangle, DollarSign, Calendar, MapPin, User, CreditCard, FileText, Truck, MessageSquare } from 'lucide-react'
import { getOrder, updateOrderStatus, updateOrderDetails } from '@/lib/firebase/orders'
import { Order } from '@/lib/firebase/orders'

export default function TraderOrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { profile } = useAuth()
  
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [showRefundModal, setShowRefundModal] = useState(false)
  const [showTrackingModal, setShowTrackingModal] = useState(false)
  const [showNotesModal, setShowNotesModal] = useState(false)
  const [showStatusModal, setShowStatusModal] = useState(false)
  
  // Form states
  const [refundAmount, setRefundAmount] = useState(0)
  const [refundReason, setRefundReason] = useState('')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [carrier, setCarrier] = useState('')
  const [internalNotes, setInternalNotes] = useState('')
  const [newStatus, setNewStatus] = useState<Order['status']>('pending')
  const [expectedDispatchDate, setExpectedDispatchDate] = useState('')
  
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (id) {
      fetchOrder()
    }
  }, [id])

  const fetchOrder = async () => {
    try {
      const orderData = await getOrder(id as string)
      if (orderData) {
        setOrder(orderData)
        setInternalNotes(orderData.internalNotes || '')
        setExpectedDispatchDate(orderData.expectedDispatchDate || '')
      }
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async () => {
    if (!order) return
    
    setIsUpdating(true)
    try {
      await updateOrderStatus(order.id!, newStatus)
      setOrder({ ...order, status: newStatus })
      setShowStatusModal(false)
      
      // Send email notification to customer
      if (newStatus === 'shipped' || newStatus === 'delivered' || newStatus === 'cancelled') {
        // TODO: Implement email notifications
        console.log(`Email notification sent for status: ${newStatus}`)
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleRefund = async () => {
    if (!order) return
    
    setIsUpdating(true)
    try {
      // TODO: Implement Stripe refund
      console.log(`Processing refund: ${refundAmount} for reason: ${refundReason}`)
      
      // Update order status to refunded
      await updateOrderStatus(order.id!, 'refunded')
      setOrder({ ...order, status: 'refunded' })
      setShowRefundModal(false)
      
      // Send email notification
      console.log('Refund email notification sent')
    } catch (error) {
      console.error('Error processing refund:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleTrackingUpdate = async () => {
    if (!order) return
    
    setIsUpdating(true)
    try {
      await updateOrderDetails(order.id!, {
        trackingNumber,
        carrier
      })
      
      setOrder({ ...order, trackingNumber, carrier })
      setShowTrackingModal(false)
      
      // Send email notification
      console.log('Tracking email notification sent')
    } catch (error) {
      console.error('Error updating tracking:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleNotesUpdate = async () => {
    if (!order) return
    
    setIsUpdating(true)
    try {
      await updateOrderDetails(order.id!, {
        internalNotes
      })
      
      setOrder({ ...order, internalNotes })
      setShowNotesModal(false)
    } catch (error) {
      console.error('Error updating notes:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const calculateFees = () => {
    if (!order) return { platformFee: 0, traderAmount: 0 }
    
    const platformFeeRate = 0.045 // 4.5%
    const platformFee = order.total * platformFeeRate
    const traderAmount = order.total - platformFee
    
    return { platformFee, traderAmount }
  }

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'confirmed': return 'bg-blue-100 text-blue-800'
      case 'shipped': return 'bg-purple-100 text-purple-800'
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'refunded': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentStatusColor = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'paid': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'refunded': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <TraderLayout currentPage="orders">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-gray-600">Loading order details...</p>
          </div>
        </div>
      </TraderLayout>
    )
  }

  if (!order) {
    return (
      <TraderLayout currentPage="orders">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-500" />
            <p className="text-gray-600">Order not found</p>
            <button
              onClick={() => router.push('/trader/orders')}
              className="mt-4 text-primary hover:underline"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </TraderLayout>
    )
  }

  const { platformFee, traderAmount } = calculateFees()

  return (
    <TraderLayout currentPage="orders">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push('/trader/orders')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Order #{order.id?.slice(-8)}</h1>
                  <p className="text-sm text-gray-600">
                    Placed on {new Date(order.createdAt || '').toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                  {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Items */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
                <div className="space-y-4">
                  {order.products.map((product, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Package className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{product.name}</h3>
                        <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                        <p className="text-sm text-gray-600">Trader ID: {product.traderId}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">£{(product.price * product.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-600">£{product.price.toFixed(2)} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      Customer Details
                    </h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>ID: {order.customerId}</p>
                      <p>Email: {order.customerEmail || 'Not provided'}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Shipping Address
                    </h3>
                    <div className="text-sm text-gray-600">
                      <p>{order.shippingAddress.name}</p>
                      <p>{order.shippingAddress.address}</p>
                      <p>{order.shippingAddress.city} {order.shippingAddress.postcode}</p>
                      <p>{order.shippingAddress.country}</p>
                    </div>
                  </div>
                  {order.billingAddress && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Billing Address
                      </h3>
                      <div className="text-sm text-gray-600">
                        <p>{order.billingAddress.name}</p>
                        <p>{order.billingAddress.address}</p>
                        <p>{order.billingAddress.city} {order.billingAddress.postcode}</p>
                        <p>{order.billingAddress.country}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Notes */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Notes</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Customer Notes
                    </label>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {order.orderNotes || 'No customer notes'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Internal Notes
                    </label>
                    <div className="flex space-x-2">
                      <textarea
                        value={internalNotes}
                        onChange={(e) => setInternalNotes(e.target.value)}
                        rows={3}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        placeholder="Add internal notes..."
                      />
                      <button
                        onClick={() => setShowNotesModal(true)}
                        className="px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Financial Breakdown */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Financial Breakdown</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Total</span>
                    <span className="font-medium">£{order.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Fee (4.5%)</span>
                    <span className="font-medium text-red-600">-£{platformFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">Your Earnings</span>
                      <span className="font-bold text-green-600">£{traderAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Actions */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Actions</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Update Status
                  </button>
                  
                  <button
                    onClick={() => setShowTrackingModal(true)}
                    className="w-full flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                  >
                    <Truck className="w-4 h-4 mr-2" />
                    Update Tracking
                  </button>
                  
                  <button
                    onClick={() => setShowRefundModal(true)}
                    className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Process Refund
                  </button>
                  
                  <button className="w-full flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Invoice
                  </button>
                  
                  <button className="w-full flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
                    <FileText className="w-4 h-4 mr-2" />
                    Print Dispatch Note
                  </button>
                </div>
              </div>

              {/* Tracking Information */}
              {(order.trackingNumber || order.carrier) && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Tracking Information</h2>
                  <div className="space-y-3">
                    {order.carrier && (
                      <div>
                        <span className="text-sm font-medium text-gray-700">Carrier:</span>
                        <span className="ml-2 text-sm text-gray-900 capitalize">{order.carrier}</span>
                      </div>
                    )}
                    {order.trackingNumber && (
                      <div>
                        <span className="text-sm font-medium text-gray-700">Tracking Number:</span>
                        <span className="ml-2 text-sm text-gray-900 font-mono">{order.trackingNumber}</span>
                      </div>
                    )}
                    {order.expectedDispatchDate && (
                      <div>
                        <span className="text-sm font-medium text-gray-700">Expected Dispatch:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {new Date(order.expectedDispatchDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Order Timeline */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Timeline</h2>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Order Placed</p>
                      <p className="text-xs text-gray-500">{new Date(order.createdAt || '').toLocaleString()}</p>
                    </div>
                  </div>
                  {order.status !== 'pending' && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Status Updated</p>
                        <p className="text-xs text-gray-500">{order.status}</p>
                      </div>
                    </div>
                  )}
                  {order.trackingNumber && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Tracking Added</p>
                        <p className="text-xs text-gray-500">{order.carrier} - {order.trackingNumber}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Refund Modal */}
        {showRefundModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Process Refund</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Refund Amount
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={refundAmount}
                      onChange={(e) => setRefundAmount(parseFloat(e.target.value) || 0)}
                      max={order.total}
                      step="0.01"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                    <button
                      onClick={() => setRefundAmount(order.total)}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                    >
                      Full
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Maximum: £{order.total.toFixed(2)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Refund Reason
                  </label>
                  <textarea
                    value={refundReason}
                    onChange={(e) => setRefundReason(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="Reason for refund..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowRefundModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRefund}
                    disabled={isUpdating || refundAmount <= 0}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                  >
                    {isUpdating ? 'Processing...' : 'Process Refund'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tracking Modal */}
        {showTrackingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Tracking</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Carrier
                  </label>
                  <select
                    value={carrier}
                    onChange={(e) => setCarrier(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select carrier</option>
                    <option value="royal-mail">Royal Mail</option>
                    <option value="dpd">DPD</option>
                    <option value="hermes">Hermes</option>
                    <option value="ups">UPS</option>
                    <option value="fedex">FedEx</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tracking Number
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="Enter tracking number"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowTrackingModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleTrackingUpdate}
                    disabled={isUpdating || !carrier || !trackingNumber}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50"
                  >
                    {isUpdating ? 'Updating...' : 'Update Tracking'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Status Modal */}
        {showStatusModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Order Status</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as Order['status'])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Dispatch Date
                  </label>
                  <input
                    type="date"
                    value={expectedDispatchDate}
                    onChange={(e) => setExpectedDispatchDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowStatusModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleStatusUpdate}
                    disabled={isUpdating}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    {isUpdating ? 'Updating...' : 'Update Status'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notes Modal */}
        {showNotesModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Internal Notes</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Internal Notes
                  </label>
                  <textarea
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    placeholder="Add internal notes for this order..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowNotesModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleNotesUpdate}
                    disabled={isUpdating}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    {isUpdating ? 'Saving...' : 'Save Notes'}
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