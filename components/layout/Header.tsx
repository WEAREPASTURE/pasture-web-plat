"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import LoginModal from '@/components/LoginModal'

export function Header() {
  const { cart } = useCart()
  const { user, signOut } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">🌱</span>
            <span className="text-2xl font-bold text-gray-900">Pasture</span>
          </Link>

          {/* Center: Search Bar */}
          <div className="flex-1 max-w-xl mx-4 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for anything"
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-gray-700">
                  {user.email}
                </span>
                <button 
                  onClick={() => {
                    console.log('Sign out button clicked')
                    // Force immediate sign out by clearing localStorage and reloading
                    localStorage.clear()
                    sessionStorage.clear()
                    signOut()
                    // Force page reload to ensure clean state
                    setTimeout(() => {
                      window.location.href = '/'
                    }, 100)
                  }}
                  className="text-sm text-gray-700 hover:text-primary cursor-pointer"
                >
                  Sign out
                </button>
              </>
            ) : (
              <button 
                onClick={() => setShowLoginModal(true)}
                className="text-sm text-gray-700 hover:text-primary cursor-pointer"
              >
                Sign in
              </button>
            )}
            
            <button className="text-gray-700 hover:text-primary relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            <Link href="/cart" className="text-gray-700 hover:text-primary relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-8 overflow-x-auto scrollbar-hide py-3">
            <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap">
              Gifts
            </Link>
            <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap">
              Fashion
            </Link>
            <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap">
              Home & Living
            </Link>
            <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap">
              Art & Collectibles
            </Link>
            <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap">
              Craft Supplies & Tools
            </Link>
            {user && (
              <Link href="/admin" className="text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap ml-auto">
                Seller
              </Link>
            )}
          </nav>
        </div>
      </div>
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />
    </header>
  )
}

