"use client"

import React from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

export default function OrderConfirmationPage() {
  const { cart, clearCart } = useCart()
  const [orderNumber, setOrderNumber] = React.useState<string | null>(null)
  const [orderData, setOrderData] = React.useState<any>(null)
  const [paymentIntentId, setPaymentIntentId] = React.useState<string | null>(null)

  // Get order number and data from sessionStorage and clear cart when the page loads
  React.useEffect(() => {
    const savedOrderNumber = sessionStorage.getItem('lastOrderNumber')
    const savedOrderData = sessionStorage.getItem('lastOrderData')
    const savedPaymentIntentId = sessionStorage.getItem('paymentIntentId')
    
    if (savedOrderNumber) {
      setOrderNumber(savedOrderNumber)
      sessionStorage.removeItem('lastOrderNumber')
    }
    
    if (savedOrderData) {
      setOrderData(JSON.parse(savedOrderData))
      sessionStorage.removeItem('lastOrderData')
    }

    if (savedPaymentIntentId) {
      setPaymentIntentId(savedPaymentIntentId)
      sessionStorage.removeItem('paymentIntentId')
    }
    
    clearCart()
  }, [clearCart])

  // Use order data if available, otherwise fall back to cart
  const displayData = orderData || cart

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Order Confirmation</h1>
            <Link href="/shop" className="text-primary hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>

          {/* Success Message */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Thank you for your order!
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              Your order has been successfully placed.
            </p>
            {orderNumber && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-4">
                <p className="text-sm text-gray-600 mb-1">Your order number:</p>
                <p className="text-2xl font-bold text-blue-600">#{orderNumber}</p>
              </div>
            )}
            {paymentIntentId && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4">
                <p className="text-sm text-gray-600 mb-1">Payment Intent ID:</p>
                <p className="text-sm font-mono text-green-600 break-all">{paymentIntentId}</p>
                <p className="text-xs text-gray-500 mt-1">Payment intent created successfully in test mode</p>
              </div>
            )}
            <p className="text-gray-600">
              You will receive a confirmation email shortly with your order details.
            </p>
          </div>

          {/* Order Summary */}
          {displayData && displayData.items && displayData.items.length > 0 && (
            <div className="border-t border-gray-200 pt-8 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-4">
                {displayData.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                            No Image
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">
                      £{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 mt-6">
                <div className="flex justify-between text-gray-700 mb-2">
                  <span>Subtotal</span>
                  <span>£{(displayData.total || 0).toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-gray-700 mb-2">
                  <span>Shipping</span>
                  <span>£{(displayData.totalShipping || 0).toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>£{(displayData.grandTotal || 0).toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary mr-3 mt-0.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
                <span>You'll receive an email confirmation with your order details</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary mr-3 mt-0.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Each vendor will prepare and ship your items separately</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-primary mr-3 mt-0.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
                <span>You'll be notified when each item ships</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/shop"
              className="flex-1 bg-primary text-white text-center py-3 px-6 rounded-md hover:bg-primary/90 font-semibold transition-colors"
            >
              Continue Shopping
            </a>
            <a
              href="/"
              className="flex-1 bg-gray-100 text-gray-900 text-center py-3 px-6 rounded-md hover:bg-gray-200 font-semibold transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
