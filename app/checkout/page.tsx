"use client"

import React, { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'
import { stripeConfig } from '@/lib/stripe-config'

const stripePromise = loadStripe(stripeConfig.publishableKey || '')

export default function CheckoutPage() {
  const { cart, getSelectedItems, getSelectedTotals } = useCart()
  const router = useRouter()
  
  const selectedItems = getSelectedItems()
  const selectedTotals = getSelectedTotals()
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postcode: '',
    country: 'United Kingdom'
  })

  const [billingInfo, setBillingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postcode: '',
    country: 'United Kingdom',
    sameAsShipping: true
  })

  const [orderNotes, setOrderNotes] = useState('')
  
  const [customerAccount, setCustomerAccount] = useState({
    createAccount: false,
    password: '',
    confirmPassword: '',
    loginEmail: '',
    loginPassword: '',
    isLogin: false
  })
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleBillingInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setBillingInfo(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSameAsShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    setBillingInfo(prev => ({
      ...prev,
      sameAsShipping: checked,
      ...(checked ? shippingInfo : {})
    }))
  }

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOrderNotes(e.target.value)
  }

  const handleCustomerAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setCustomerAccount(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleLoginToggle = () => {
    setCustomerAccount(prev => ({
      ...prev,
      isLogin: !prev.isLogin,
      createAccount: false
    }))
  }

  const handleCreateAccountToggle = () => {
    setCustomerAccount(prev => ({
      ...prev,
      createAccount: !prev.createAccount,
      isLogin: false
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError(null)

    try {
      // Handle customer authentication first
      let customerId = null
      
      if (customerAccount.isLogin) {
        // Login existing customer
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: customerAccount.loginEmail,
            password: customerAccount.loginPassword
          })
        })
        
        if (loginResponse.ok) {
          const loginData = await loginResponse.json()
          customerId = loginData.user?.uid
        } else {
          throw new Error('Login failed. Please check your credentials.')
        }
      } else if (customerAccount.createAccount) {
        // Create new customer account
        if (customerAccount.password !== customerAccount.confirmPassword) {
          throw new Error('Passwords do not match')
        }
        
        const signupResponse = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: shippingInfo.email,
            password: customerAccount.password,
            fullName: shippingInfo.fullName
          })
        })
        
        if (signupResponse.ok) {
          const signupData = await signupResponse.json()
          customerId = signupData.user?.uid
        } else {
          const errorData = await signupResponse.json()
          throw new Error(errorData.error || 'Account creation failed')
        }
      }

      // Create payment intents for selected items
      const response = await fetch('/api/checkout/create-payment-intents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cart: {
            items: selectedItems,
            vendorShipping: cart.vendorShipping.filter(vendor => 
              selectedItems.some(item => item.vendorId === vendor.vendorId)
            ),
            total: selectedTotals.total,
            totalShipping: selectedTotals.totalShipping,
            grandTotal: selectedTotals.grandTotal
          },
          shippingInfo,
          billingInfo,
          orderNotes,
          customerId
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to create payment intent')
      }

      // Store order number and cart data in sessionStorage to pass to confirmation page
      if (result.orderNumber) {
        sessionStorage.setItem('lastOrderNumber', result.orderNumber)
        sessionStorage.setItem('lastOrderData', JSON.stringify({
          items: selectedItems,
          total: selectedTotals.total,
          totalShipping: selectedTotals.totalShipping,
          grandTotal: selectedTotals.grandTotal
        }))
      }

      // Process payment with Stripe
      const stripe = await stripePromise
      if (!stripe) {
        throw new Error('Stripe failed to load')
      }

      // Use the first payment intent for now (in a real app, you'd handle multiple)
      if (result.paymentIntents && result.paymentIntents.length > 0) {
        const paymentIntent = result.paymentIntents[0]
        
        // Store the payment intent details
        sessionStorage.setItem('paymentIntentId', paymentIntent.paymentIntentId)
        sessionStorage.setItem('clientSecret', paymentIntent.clientSecret)
        
        // Redirect to payment collection page
        router.push('/checkout/payment')
      } else {
        throw new Error('No payment intents created')
      }
      
    } catch (err: any) {
      console.error('Checkout error:', err)
      setError(err.message || 'An error occurred during checkout')
    } finally {
      setIsProcessing(false)
    }
  }

  if (selectedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No items selected</h2>
          <Link href="/cart" className="text-primary hover:underline">
            Return to cart
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
            <Link href="/cart" className="text-primary hover:underline">
              Back to Cart
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Account */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Account</h2>
              
              <div className="space-y-4">
                {/* Login Option */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Already have an account?</h3>
                    <button
                      type="button"
                      onClick={handleLoginToggle}
                      className="text-primary hover:text-primary/80 font-medium"
                    >
                      {customerAccount.isLogin ? 'Cancel' : 'Sign In'}
                    </button>
                  </div>
                  
                  {customerAccount.isLogin && (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="loginEmail"
                          name="loginEmail"
                          value={customerAccount.loginEmail}
                          onChange={handleCustomerAccountChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          Password
                        </label>
                        <input
                          type="password"
                          id="loginPassword"
                          name="loginPassword"
                          value={customerAccount.loginPassword}
                          onChange={handleCustomerAccountChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Create Account Option */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Create an account for faster checkout</h3>
                    <button
                      type="button"
                      onClick={handleCreateAccountToggle}
                      className="text-primary hover:text-primary/80 font-medium"
                    >
                      {customerAccount.createAccount ? 'Cancel' : 'Create Account'}
                    </button>
                  </div>
                  
                  {customerAccount.createAccount && (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                          Password
                        </label>
                        <input
                          type="password"
                          id="password"
                          name="password"
                          value={customerAccount.password}
                          onChange={handleCustomerAccountChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={customerAccount.confirmPassword}
                          onChange={handleCustomerAccountChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        />
                      </div>
                      <p className="text-sm text-gray-600">
                        Your account will be created using the email address you provide in shipping information.
                      </p>
                    </div>
                  )}
                </div>

                {/* Guest Checkout */}
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Or continue as a guest
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={shippingInfo.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={shippingInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={shippingInfo.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="postcode" className="block text-sm font-medium text-gray-700 mb-1">
                      Postcode *
                    </label>
                    <input
                      type="text"
                      id="postcode"
                      name="postcode"
                      required
                      value={shippingInfo.postcode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    value={shippingInfo.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Billing Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Billing Information</h2>
              
              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={billingInfo.sameAsShipping}
                    onChange={handleSameAsShippingChange}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Same as shipping address</span>
                </label>
              </div>

              {!billingInfo.sameAsShipping && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="billingFullName" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="billingFullName"
                      name="fullName"
                      required
                      value={billingInfo.fullName}
                      onChange={handleBillingInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="billingEmail" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="billingEmail"
                      name="email"
                      required
                      value={billingInfo.email}
                      onChange={handleBillingInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="billingPhone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="billingPhone"
                      name="phone"
                      required
                      value={billingInfo.phone}
                      onChange={handleBillingInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="billingAddress" className="block text-sm font-medium text-gray-700 mb-1">
                      Address *
                    </label>
                    <input
                      type="text"
                      id="billingAddress"
                      name="address"
                      required
                      value={billingInfo.address}
                      onChange={handleBillingInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="billingCity" className="block text-sm font-medium text-gray-700 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        id="billingCity"
                        name="city"
                        required
                        value={billingInfo.city}
                        onChange={handleBillingInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      />
                    </div>

                    <div>
                      <label htmlFor="billingPostcode" className="block text-sm font-medium text-gray-700 mb-1">
                        Postcode *
                      </label>
                      <input
                        type="text"
                        id="billingPostcode"
                        name="postcode"
                        required
                        value={billingInfo.postcode}
                        onChange={handleBillingInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="billingCountry" className="block text-sm font-medium text-gray-700 mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      id="billingCountry"
                      name="country"
                      required
                      value={billingInfo.country}
                      onChange={handleBillingInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Order Notes */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Notes</h2>
              
              <div>
                <label htmlFor="orderNotes" className="block text-sm font-medium text-gray-700 mb-1">
                  Special instructions for sellers (optional)
                </label>
                <textarea
                  id="orderNotes"
                  value={orderNotes}
                  onChange={handleNotesChange}
                  rows={4}
                  placeholder="Any special requests, gift messages, or delivery instructions..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary/90 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : 'Continue to Payment'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="space-y-4">
                {selectedItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="font-medium">£{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-gray-700 mb-2">
                    <span>Subtotal</span>
                    <span>£{selectedTotals.total.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-700 mb-2">
                    <span>Shipping</span>
                    <span>£{selectedTotals.totalShipping.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>£{selectedTotals.grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
