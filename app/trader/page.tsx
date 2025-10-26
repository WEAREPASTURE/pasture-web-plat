"use client"

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { 
  Package, 
  Settings, 
  CreditCard, 
  BarChart, 
  ShoppingBag,
  Store,
  User,
  RefreshCw
} from 'lucide-react'
import { getTraderProductStats } from '@/lib/firebase/products'
import { getTraderOrderStats } from '@/lib/firebase/orders'

export default function TraderDashboardPage() {
  const { user, profile, loading: authLoading } = useAuth()
  const router = useRouter()
  
  // Dashboard stats state
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    totalOrders: 0,
    activeOrders: 0,
    totalRevenue: 0,
    pendingRevenue: 0
  })
  const [statsLoading, setStatsLoading] = useState(true)

  // Load dashboard stats
  useEffect(() => {
    const loadStats = async () => {
      if (!profile?.uid) return
      
      setStatsLoading(true)
      try {
        const [productStats, orderStats] = await Promise.all([
          getTraderProductStats(profile.uid),
          getTraderOrderStats(profile.uid)
        ])
        
        setStats({
          totalProducts: productStats.totalProducts,
          activeProducts: productStats.activeProducts,
          totalOrders: orderStats.totalOrders,
          activeOrders: orderStats.activeOrders,
          totalRevenue: orderStats.totalRevenue,
          pendingRevenue: orderStats.pendingRevenue
        })
      } catch (error) {
        console.error('Error loading dashboard stats:', error)
      } finally {
        setStatsLoading(false)
      }
    }
    
    loadStats()
  }, [profile?.uid])

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  // If not logged in, redirect to login (only if we're sure auth is complete)
  if (!user && !authLoading) {
    if (typeof window !== 'undefined') {
      router.push('/auth/login')
    }
    return null
  }

  // If not a vendor, redirect to home (only if profile is loaded)
  if (profile && profile.role !== 'vendor') {
    if (typeof window !== 'undefined') {
      router.push('/')
    }
    return null
  }

  // If profile is still loading, show loading state
  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <TraderLayout currentPage="dashboard">
      {/* Page Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Store className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trader Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, {profile.name}</p>
              </div>
            </div>
            <button
              onClick={() => {
                if (profile?.uid) {
                  setStatsLoading(true)
                  Promise.all([
                    getTraderProductStats(profile.uid),
                    getTraderOrderStats(profile.uid)
                  ]).then(([productStats, orderStats]) => {
                    setStats({
                      totalProducts: productStats.totalProducts,
                      activeProducts: productStats.activeProducts,
                      totalOrders: orderStats.totalOrders,
                      activeOrders: orderStats.activeOrders,
                      totalRevenue: orderStats.totalRevenue,
                      pendingRevenue: orderStats.pendingRevenue
                    })
                    setStatsLoading(false)
                  }).catch(error => {
                    console.error('Error refreshing stats:', error)
                    setStatsLoading(false)
                  })
                }
              }}
              disabled={statsLoading}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${statsLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Payout Hold Banner */}
        {profile.payoutHold && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <CreditCard className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Payouts are on hold whilst we check over a few things
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>Please reach out to trader support for more information.</p>
                  <div className="mt-3">
                    <a
                      href="mailto:risk@wearepasture.co.uk"
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Contact Support
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Products</p>
                {statsLoading ? (
                  <div className="flex items-center space-x-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                    <span className="text-gray-400">Loading...</span>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
                )}
                {!statsLoading && stats.activeProducts > 0 && (
                  <p className="text-xs text-gray-500">{stats.activeProducts} active</p>
                )}
              </div>
              <Package className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Orders</p>
                {statsLoading ? (
                  <div className="flex items-center space-x-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                    <span className="text-gray-400">Loading...</span>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-gray-900">{stats.activeOrders}</p>
                )}
                {!statsLoading && stats.totalOrders > 0 && (
                  <p className="text-xs text-gray-500">{stats.totalOrders} total</p>
                )}
              </div>
              <ShoppingBag className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                {statsLoading ? (
                  <div className="flex items-center space-x-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                    <span className="text-gray-400">Loading...</span>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-gray-900">£{stats.totalRevenue.toFixed(2)}</p>
                )}
                {!statsLoading && stats.pendingRevenue > 0 && (
                  <p className="text-xs text-gray-500">£{stats.pendingRevenue.toFixed(2)} pending</p>
                )}
              </div>
              <BarChart className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Account Status</p>
                <p className="text-sm font-medium text-green-600">Active</p>
                {profile?.payoutHold && (
                  <p className="text-xs text-red-500">Payouts on hold</p>
                )}
              </div>
              <User className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Customize Shop */}
          <Link
            href="/trader/customize"
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <Settings className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Customize Shop</h3>
            <p className="text-gray-600 text-sm">
              Design your shop page with custom blocks, colors, and layouts
            </p>
          </Link>

          {/* Manage Products */}
          <Link
            href="/trader/products"
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <Package className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Products</h3>
            <p className="text-gray-600 text-sm">
              Add, edit, and organize your product listings
            </p>
          </Link>

          {/* View Orders */}
          <Link
            href="/trader/orders"
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <ShoppingBag className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">View Orders</h3>
            <p className="text-gray-600 text-sm">
              Track and manage customer orders
            </p>
          </Link>

          {/* Account Settings */}
          <Link
            href="/trader/account"
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <CreditCard className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Account & Payments</h3>
            <p className="text-gray-600 text-sm">
              Manage your Stripe account and payment settings
            </p>
          </Link>

          {/* Analytics */}
          <Link
            href="/trader/analytics"
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <BarChart className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h3>
            <p className="text-gray-600 text-sm">
              View your sales performance and insights
            </p>
          </Link>

          {/* Shop Setup */}
          <Link
            href="/trader/onboarding"
            className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow group border-2 border-primary/20"
          >
            <div className="flex items-center justify-between mb-4">
              <Store className="w-8 h-8 text-primary" />
              <span className="text-gray-400 group-hover:text-primary transition-colors">→</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Shop Setup</h3>
            <p className="text-gray-600 text-sm">
              Complete your shop setup and configuration
            </p>
          </Link>
        </div>

        {/* Welcome Message */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Welcome to Your Dashboard!</h2>
          <p className="text-gray-600 mb-4">
            Get started by customizing your shop, adding your first product, or completing your shop setup.
          </p>
          <div className="flex gap-3">
            <Link
              href="/trader/customize"
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
            >
              Customize Your Shop
            </Link>
            <Link
              href="/trader/onboarding"
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200"
            >
              Complete Setup
            </Link>
          </div>
        </div>
      </main>
    </TraderLayout>
  )
}
