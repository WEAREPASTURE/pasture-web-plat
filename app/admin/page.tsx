"use client"

import React from 'react'
import { SimpleAdminLayout } from '@/components/layout/SimpleAdminLayout'
import { useAuth } from '@/contexts/AuthContext'

export default function AdminDashboard() {
  const { user, profile } = useAuth()
  const [isSendingTestEmail, setIsSendingTestEmail] = React.useState(false)
  const [testEmailResult, setTestEmailResult] = React.useState<string | null>(null)

  const [isSeedingProducts, setIsSeedingProducts] = React.useState(false)
  const [seedResult, setSeedResult] = React.useState<string | null>(null)

  const sendTestEmail = async () => {
    setIsSendingTestEmail(true)
    setTestEmailResult(null)
    
    try {
      const response = await fetch('/api/test-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'johnblack0601@gmail.com',
          firstName: 'John',
          shopName: 'Test Shop',
          shopHandle: 'test-shop'
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setTestEmailResult('✅ Test email sent successfully!')
      } else {
        setTestEmailResult(`❌ Failed to send email: ${result.error}`)
      }
    } catch (error: any) {
      setTestEmailResult(`❌ Error: ${error.message}`)
    } finally {
      setIsSendingTestEmail(false)
    }
  }

  const seedProducts = async () => {
    setIsSeedingProducts(true)
    setSeedResult(null)
    
    try {
      const response = await fetch('/api/seed-products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      const result = await response.json()
      
      if (result.success) {
        setSeedResult('✅ Products seeded successfully!')
      } else {
        setSeedResult(`❌ Failed to seed products: ${result.error}`)
      }
    } catch (error: any) {
      setSeedResult(`❌ Error: ${error.message}`)
    } finally {
      setIsSeedingProducts(false)
    }
  }

  return (
    <SimpleAdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Welcome to Pasture Admin</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-blue-800">Current User</h3>
                <p className="text-2xl font-bold text-blue-900">{user?.email}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-green-800">Role</h3>
                <p className="text-2xl font-bold text-green-900">{profile?.role?.toUpperCase()}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-purple-800">User ID</h3>
                <p className="text-sm font-mono text-purple-900 break-all">{user?.uid}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Seed Products Section */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Seed Products</h2>
          <p className="text-sm text-gray-600 mb-4">
            Populate the Firestore products collection with sample product data
          </p>
          <button
            onClick={seedProducts}
            disabled={isSeedingProducts}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSeedingProducts ? 'Seeding...' : 'Seed Products'}
          </button>
          {seedResult && (
            <div className="mt-3 p-3 bg-gray-100 rounded-md">
              <p className="text-sm">{seedResult}</p>
            </div>
          )}
        </div>

        {/* Test Email Section */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Test Email Functionality</h2>
          <p className="text-sm text-gray-600 mb-4">
            Test the Brevo email integration by sending a test email to johnblack0601@gmail.com
          </p>
          <button
            onClick={sendTestEmail}
            disabled={isSendingTestEmail}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSendingTestEmail ? 'Sending...' : 'Send Test Email'}
          </button>
          {testEmailResult && (
            <div className="mt-3 p-3 bg-gray-100 rounded-md">
              <p className="text-sm">{testEmailResult}</p>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                    <span className="text-white text-sm font-bold">U</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                    <dd className="text-lg font-medium text-gray-900">1,234</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                    <span className="text-white text-sm font-bold">V</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Vendors</dt>
                    <dd className="text-lg font-medium text-gray-900">56</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                    <span className="text-white text-sm font-bold">E</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Events</dt>
                    <dd className="text-lg font-medium text-gray-900">12</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                    <span className="text-white text-sm font-bold">O</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Orders</dt>
                    <dd className="text-lg font-medium text-gray-900">89</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <p className="text-sm text-gray-600">New user registered: john@example.com</p>
                <span className="text-xs text-gray-400">2 minutes ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <p className="text-sm text-gray-600">New vendor application submitted</p>
                <span className="text-xs text-gray-400">15 minutes ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <p className="text-sm text-gray-600">Event "Spring Market" created</p>
                <span className="text-xs text-gray-400">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                Add New User
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                Create Event
              </button>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors">
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </SimpleAdminLayout>
  )
}
