"use client"

import React, { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { stripeConfig } from '@/lib/stripe-config'

export default function TestStripePage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string>('')
  const [serverEnv, setServerEnv] = useState<any>(null)

  const testPayment = async () => {
    setLoading(true)
    setResult('')

    try {
      // First, check server-side environment variables
      setResult('🔍 Checking server-side environment variables...\n')
      const envResponse = await fetch('/api/test-env')
      const envData = await envResponse.json()
      setServerEnv(envData)
      
      setResult(prev => prev + `Server NODE_ENV: ${envData.nodeEnv}\n`)
      setResult(prev => prev + `Server Secret Key: ${envData.hasSecretKeyTest ? 'TEST' : envData.hasSecretKey ? 'FALLBACK' : 'MISSING'}\n`)
      setResult(prev => prev + `Server Webhook: ${envData.hasWebhookSecretTest ? 'TEST' : envData.hasWebhookSecret ? 'FALLBACK' : 'MISSING'}\n`)
      setResult(prev => prev + `Server Publishable: ${envData.hasPublishableKeyTest ? 'TEST' : envData.hasPublishableKey ? 'FALLBACK' : 'MISSING'}\n`)
      setResult(prev => prev + `Key Previews: ${envData.secretKeyPreview} / ${envData.publishableKeyPreview}\n\n`)
      
      // Test creating a payment intent
      setResult(prev => prev + '🔍 Testing payment intent creation...\n')
      
      const response = await fetch('/api/checkout/create-payment-intents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cart: {
            items: [
              {
                id: 'test-product',
                name: 'Test Product',
                price: 1000, // £10.00 in pence
                quantity: 1,
                vendorId: 'test-trader',
                vendorName: 'Test Trader'
              }
            ]
          },
          shippingInfo: {
            name: 'Test Customer',
            email: 'test@example.com',
            address: {
              line1: '123 Test Street',
              city: 'Test City',
              postal_code: 'TE1 1ST',
              country: 'GB'
            }
          }
        })
      })

      const data = await response.json()
      
      if (data.error) {
        setResult(prev => prev + `❌ API Error: ${data.error}\n`)
      } else {
        setResult(prev => prev + `✅ Payment Intent Created Successfully!\n`)
        setResult(prev => prev + `Order Number: ${data.orderNumber}\n`)
        setResult(prev => prev + `Order ID: ${data.orderId}\n`)
        if (data.paymentIntents && data.paymentIntents.length > 0) {
          setResult(prev => prev + `Payment Intents: ${data.paymentIntents.length}\n`)
          data.paymentIntents.forEach((pi: any, index: number) => {
            setResult(prev => prev + `  ${index + 1}. ${pi.vendorName}: £${pi.amount} (${pi.clientSecret?.substring(0, 20)}...)\n`)
          })
        }
      }
      
      // Test Stripe.js initialization
      setResult(prev => prev + '🔍 Testing Stripe.js...\n')
      const stripe = await loadStripe(stripeConfig.publishableKey || '')
      if (stripe) {
        setResult(prev => prev + '✅ Stripe.js loaded successfully\n')
      } else {
        setResult(prev => prev + '❌ Failed to load Stripe.js\n')
      }
      
    } catch (error) {
      setResult(prev => prev + `❌ Error: ${error}\n`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Stripe Integration Test
          </h1>
          
          <div className="space-y-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <h2 className="text-lg font-semibold mb-2">Configuration Status</h2>
              <div className="space-y-2 text-sm">
                <div>Test Mode: {stripeConfig.mode === 'test' ? '✅ Enabled' : '❌ Disabled'}</div>
                <div>Publishable Key: {stripeConfig.publishableKey ? '✅ Set' : '❌ Missing'}</div>
                <div>Secret Key: {stripeConfig.secretKey ? '✅ Set' : '❌ Missing'}</div>
                <div>Webhook Secret: {stripeConfig.webhookSecret ? '✅ Set' : '❌ Missing'}</div>
                <div>Connect Client ID: {stripeConfig.connectClientId ? '✅ Set' : '❌ Missing'}</div>
              </div>
              
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <h3 className="font-semibold text-yellow-800 mb-2">Debug Info:</h3>
                <div className="text-xs text-yellow-700 space-y-1">
                  <div>NODE_ENV: {process.env.NODE_ENV}</div>
                  <div>STRIPE_TEST_MODE: {process.env.STRIPE_TEST_MODE || 'Not set'}</div>
                  <div>Publishable Key Preview: {stripeConfig.publishableKey ? `${stripeConfig.publishableKey.substring(0, 20)}...` : 'Not set'}</div>
                </div>
              </div>
            </div>

            <button
              onClick={testPayment}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Testing...' : 'Test Payment Intent Creation'}
            </button>

            {result && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Test Result:</h3>
                <pre className="text-sm whitespace-pre-wrap">{result}</pre>
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <h3 className="font-semibold text-yellow-800 mb-2">Test Cards</h3>
              <div className="text-sm text-yellow-700 space-y-1">
                <div>✅ Success: 4242 4242 4242 4242</div>
                <div>❌ Decline: 4000 0000 0000 0002</div>
                <div>🔐 3D Secure: 4000 0025 0000 3155</div>
                <div>📅 Future date: Any future expiry date</div>
                <div>🔢 CVC: Any 3-digit number</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
