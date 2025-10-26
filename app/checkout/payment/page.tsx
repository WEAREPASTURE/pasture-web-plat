"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { stripeConfig } from '@/lib/stripe-config'

const stripePromise = loadStripe(stripeConfig.publishableKey || '')

function PaymentForm() {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  useEffect(() => {
    // Get the client secret from sessionStorage
    const savedClientSecret = sessionStorage.getItem('clientSecret')
    if (savedClientSecret) {
      setClientSecret(savedClientSecret)
    } else {
      setError('No payment intent found. Please start checkout again.')
    }
  }, [])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements || !clientSecret) {
      return
    }

    setIsProcessing(true)
    setError(null)

    const cardElement = elements.getElement(CardElement)

    if (!cardElement) {
      setError('Card element not found')
      setIsProcessing(false)
      return
    }

    try {
      // Confirm the payment intent with the card details
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        }
      })

      if (stripeError) {
        setError(stripeError.message || 'Payment failed')
      } else if (paymentIntent.status === 'succeeded') {
        // Payment succeeded, redirect to confirmation
        router.push('/order-confirmation')
      } else {
        setError('Payment was not completed')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during payment')
    } finally {
      setIsProcessing(false)
    }
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Loading Payment Form...</h2>
          <p className="text-gray-600">Please wait while we prepare your payment details.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Payment Details</h1>
            <Link href="/checkout" className="text-primary hover:underline">
              Back to Checkout
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Complete Your Payment</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Details
              </label>
              <div className="border border-gray-300 rounded-md p-4">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': {
                          color: '#aab7c4',
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md">
              <h3 className="font-semibold text-yellow-800 mb-2">Test Card Numbers</h3>
              <div className="text-sm text-yellow-700 space-y-1">
                <div>✅ Success: <code className="bg-yellow-100 px-1 rounded">4242 4242 4242 4242</code></div>
                <div>❌ Decline: <code className="bg-yellow-100 px-1 rounded">4000 0000 0000 0002</code></div>
                <div>🔐 3D Secure: <code className="bg-yellow-100 px-1 rounded">4000 0025 0000 3155</code></div>
                <div>📅 Use any future expiry date and any 3-digit CVC</div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!stripe || isProcessing}
              className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary/90 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing Payment...' : 'Complete Payment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Elements stripe={stripePromise}>
      <PaymentForm />
    </Elements>
  )
}

