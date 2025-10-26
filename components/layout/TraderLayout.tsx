"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Store, Package, ShoppingBag, BarChart, Settings, CreditCard, LogOut, Truck, Upload, User } from 'lucide-react'

interface TraderLayoutProps {
  children: React.ReactNode
  currentPage?: string
}

export function TraderLayout({ children, currentPage = 'dashboard' }: TraderLayoutProps) {
  const { profile, signOut } = useAuth()
  const router = useRouter()
  const [logo, setLogo] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render until mounted on client
  if (!mounted) {
    return null
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/auth/login')
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogo(reader.result as string)
        // TODO: Upload to Firebase Storage and save URL
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <Link href="/trader" className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center relative group">
              {logo ? (
                <img src={logo} alt="Trader Logo" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <Store className="w-6 h-6 text-white" />
              )}
              <label className="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 bg-black/50 rounded-lg flex items-center justify-center transition-opacity">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <Upload className="w-4 h-4 text-white" />
              </label>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">Trader Dashboard</h2>
              <p className="text-xs text-gray-500">Pasture</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <NavLink
              href="/trader"
              icon={<Store className="w-5 h-5" />}
              label="Dashboard"
              active={currentPage === 'dashboard'}
            />
            <NavLink
              href="/trader/products"
              icon={<Package className="w-5 h-5" />}
              label="Products"
              active={currentPage === 'products'}
            />
            <NavLink
              href="/trader/orders"
              icon={<ShoppingBag className="w-5 h-5" />}
              label="Orders"
              active={currentPage === 'orders'}
            />
            <NavLink
              href="/trader/analytics"
              icon={<BarChart className="w-5 h-5" />}
              label="Analytics"
              active={currentPage === 'analytics'}
            />
            <NavLink
              href="/trader/account"
              icon={<User className="w-5 h-5" />}
              label="Account"
              active={currentPage === 'account'}
            />
            <NavLink
              href="/trader/payments"
              icon={<CreditCard className="w-5 h-5" />}
              label="My Payment Account"
              active={currentPage === 'payments'}
            />
            <NavLink
              href="/trader/card"
              icon={<CreditCard className="w-5 h-5" />}
              label="Pasture Card"
              active={currentPage === 'card'}
            />
            <NavLink
              href="/trader/customize"
              icon={<Settings className="w-5 h-5" />}
              label="Customize Shop"
              active={currentPage === 'customize'}
            />
            <NavLink
              href="/trader/shipping"
              icon={<Truck className="w-5 h-5" />}
              label="Shipping Profiles"
              active={currentPage === 'shipping'}
            />
          </nav>

          {/* Sign Out Button */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="pl-64">
        {children}
      </div>
    </div>
  )
}

interface NavLinkProps {
  href: string
  icon: React.ReactNode
  label: string
  active?: boolean
}

function NavLink({ href, icon, label, active }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
        active
          ? 'bg-primary/10 text-primary font-medium'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}
