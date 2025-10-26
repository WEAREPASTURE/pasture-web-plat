"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'

export default function TestPage() {
  const { user, profile, loading } = useAuth()
  const { cart } = useCart()
  const [testResults, setTestResults] = useState<any[]>([])

  const runTests = async () => {
    const results = []

    // Test 1: Auth Context
    results.push({
      test: 'Auth Context',
      status: loading ? 'loading' : user ? 'authenticated' : 'not authenticated',
      details: user ? `User: ${user.email}, Role: ${profile?.role}` : 'No user'
    })

    // Test 2: Cart Context
    results.push({
      test: 'Cart Context',
      status: 'working',
      details: `Items: ${cart.items?.length || 0}`
    })

    // Test 3: Environment Variables
    results.push({
      test: 'Environment',
      status: 'checking',
      details: `NODE_ENV: ${process.env.NODE_ENV}`
    })

    // Test 4: API Routes (basic check)
    try {
      const response = await fetch('/api/check-user-role')
      results.push({
        test: 'API Routes',
        status: response.ok ? 'working' : 'error',
        details: `Status: ${response.status}`
      })
    } catch (error) {
      results.push({
        test: 'API Routes',
        status: 'error',
        details: `Error: ${error}`
      })
    }

    setTestResults(results)
  }

  useEffect(() => {
    runTests()
  }, [user, loading])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">System Test Page</h1>
        
        <div className="grid gap-6">
          {/* Auth Status */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
            <div className="space-y-2">
              <p><strong>Loading:</strong> {loading ? 'Yes' : 'No'}</p>
              <p><strong>User:</strong> {user ? user.email : 'Not logged in'}</p>
              <p><strong>Profile Role:</strong> {profile?.role || 'No profile'}</p>
            </div>
          </div>

          {/* Test Results */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">System Tests</h2>
            <div className="space-y-3">
              {testResults.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <span className="font-medium">{result.test}</span>
                    <p className="text-sm text-gray-600">{result.details}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm ${
                    result.status === 'working' || result.status === 'authenticated' ? 'bg-green-100 text-green-800' :
                    result.status === 'loading' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {result.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <a href="/shop" className="bg-blue-500 text-white px-4 py-2 rounded text-center hover:bg-blue-600">
                Test Shop Page
              </a>
              <a href="/admin" className="bg-purple-500 text-white px-4 py-2 rounded text-center hover:bg-purple-600">
                Test Admin Page
              </a>
              <a href="/trader" className="bg-green-500 text-white px-4 py-2 rounded text-center hover:bg-green-600">
                Test Trader Page
              </a>
              <a href="/auth/login" className="bg-orange-500 text-white px-4 py-2 rounded text-center hover:bg-orange-600">
                Test Login Page
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
