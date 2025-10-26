"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Package } from 'lucide-react'
import { getTraderOrders, Order } from '@/lib/firebase/orders'
import { getTraderProducts } from '@/lib/firebase/products'

export default function TraderAnalyticsPage() {
  const { profile } = useAuth()
  const router = useRouter()
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    totalProducts: 0,
    salesGrowth: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (profile && profile.uid) {
      loadAnalytics()
    }
  }, [profile, timeRange])

  const loadAnalytics = async () => {
    if (!profile?.uid) return
    
    setIsLoading(true)
    try {
      // Get orders and products
      const [orders, products] = await Promise.all([
        getTraderOrders(profile.uid),
        getTraderProducts(profile.uid)
      ])

      // Filter orders by time range
      const now = new Date()
      const timeRanges = {
        '7d': 7,
        '30d': 30,
        '90d': 90,
        '1y': 365
      }
      const daysAgo = now.getTime() - (timeRanges[timeRange] * 24 * 60 * 60 * 1000)
      
      const filteredOrders = orders.filter(order => {
        const orderDate = order.createdAt ? new Date(order.createdAt).getTime() : 0
        return orderDate >= daysAgo
      })

      // Calculate totals
      const totalRevenue = filteredOrders.reduce((sum, order) => {
        const traderItems = order.products.filter(item => item.traderId === profile.uid)
        const traderSubtotal = traderItems.reduce((s, item) => s + (item.price * item.quantity), 0)
        const traderShipping = 0 // TODO: Calculate shipping cost
        return sum + traderSubtotal + traderShipping
      }, 0)

      const totalOrders = filteredOrders.length
      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
      const activeProducts = products.filter(p => p.status === 'active').length

      // Calculate growth (compare with previous period)
      const previousDays = daysAgo - (timeRanges[timeRange] * 24 * 60 * 60 * 1000)
      const previousOrders = orders.filter(order => {
        const orderDate = order.createdAt ? new Date(order.createdAt).getTime() : 0
        return orderDate >= previousDays && orderDate < daysAgo
      })
      
      const previousRevenue = previousOrders.reduce((sum, order) => {
        const traderItems = order.products.filter(item => item.traderId === profile.uid)
        const traderSubtotal = traderItems.reduce((s, item) => s + (item.price * item.quantity), 0)
        const traderShipping = 0 // TODO: Calculate shipping cost
        return sum + traderSubtotal + traderShipping
      }, 0)

      const salesGrowth = previousRevenue > 0 ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 : 0

      setStats({
        totalRevenue,
        totalOrders,
        averageOrderValue,
        totalProducts: activeProducts,
        salesGrowth
      })
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!profile || profile.role !== 'vendor') {
    if (typeof window !== 'undefined') {
      router.push('/auth/login')
    }
    return null
  }

  return (
    <TraderLayout currentPage="analytics">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                <p className="text-sm text-gray-600">Track your sales performance</p>
              </div>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading analytics...</p>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Revenue</h3>
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-gray-900">£{stats.totalRevenue.toFixed(2)}</p>
              <p className="text-sm text-green-600 mt-2">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                {stats.salesGrowth}% from last period
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Orders</h3>
                <ShoppingBag className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
              <p className="text-sm text-gray-500 mt-2">Orders placed</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Average Order</h3>
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-gray-900">£{stats.averageOrderValue.toFixed(2)}</p>
              <p className="text-sm text-gray-500 mt-2">Per order</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Active Products</h3>
                <Package className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
              <p className="text-sm text-gray-500 mt-2">Listed products</p>
            </div>
          </div>

              {/* Chart Placeholder */}
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales Overview</h2>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Chart visualization coming soon</p>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </TraderLayout>
  )
}
