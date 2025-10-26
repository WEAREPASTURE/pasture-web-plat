"use client"

import React from 'react'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const { 
    cart, 
    updateQuantity, 
    removeItem, 
    clearCart,
    toggleItemSelection,
    selectVendorItems,
    getSelectedTotals
  } = useCart()
  const router = useRouter()
  
  const selectedTotals = getSelectedTotals()
  const hasSelectedItems = (cart.selectedItems || []).length > 0

  const getCartByVendor = () => {
    const vendorGroups: Record<string, typeof cart.items> = {}
    cart.items.forEach(item => {
      if (!vendorGroups[item.vendorId]) {
        vendorGroups[item.vendorId] = []
      }
      vendorGroups[item.vendorId].push(item)
    })
    return vendorGroups
  }

  const vendorGroups = getCartByVendor()

  const handleCheckout = () => {
    router.push('/checkout')
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            </div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="mb-8">
            <svg className="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start adding items to your cart!</p>
          <Link href="/shop" className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors">
            Continue Shopping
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
            <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            <Link href="/shop" className="text-primary hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(vendorGroups).map(([vendorId, items]) => {
              const vendor = cart.vendorShipping.find(v => v.vendorId === vendorId)
              const vendorName = items[0]?.vendorName || 'Unknown Vendor'
              const shipping = vendor?.shippingCost || 0

              const vendorItems = items.map(i => i.id)
              const selectedItems = cart.selectedItems || []
              const allVendorItemsSelected = vendorItems.every(id => selectedItems.includes(id))
              const someVendorItemsSelected = vendorItems.some(id => selectedItems.includes(id))

              return (
                <div key={vendorId} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={allVendorItemsSelected}
                          ref={(input) => {
                            if (input) input.indeterminate = someVendorItemsSelected && !allVendorItemsSelected
                          }}
                          onChange={(e) => selectVendorItems(vendorId, e.target.checked)}
                          className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                        />
                        <div>
                          <h2 className="text-lg font-semibold text-gray-900">
                            {vendorName}
                          </h2>
                          <p className="text-sm text-gray-600">
                            Items ship together • Shipping: £{shipping.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (!allVendorItemsSelected) {
                            selectVendorItems(vendorId, true)
                          }
                          // Create a temporary cart with only this vendor's items for checkout
                          // For now, we'll just select all vendor items and proceed
                        }}
                        className="text-sm bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
                      >
                        Checkout from {vendorName}
                      </button>
                    </div>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {items.map((item) => (
                      <div key={item.id} className="p-6">
                        <div className="flex items-start space-x-4">
                          {/* Checkbox */}
                          <input
                            type="checkbox"
                            checked={(cart.selectedItems || []).includes(item.id)}
                            onChange={() => toggleItemSelection(item.id)}
                            className="mt-2 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                          />
                          {/* Product Image */}
                          <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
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

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                            <p className="text-gray-600">£{item.price.toFixed(2)} each</p>
                            
                            {/* Quantity Controls */}
                            <div className="mt-3 flex items-center space-x-3">
                              <label className="text-sm text-gray-700">Quantity:</label>
                              <div className="flex items-center border border-gray-300 rounded-md">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="px-2 py-1 hover:bg-gray-100"
                                  disabled={item.quantity <= 1}
                                >
                                  -
                                </button>
                                <span className="px-3 py-1 text-sm border-x border-gray-300">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="px-2 py-1 hover:bg-gray-100"
                                  disabled={item.quantity >= item.stock}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Price and Remove */}
                          <div className="flex flex-col items-end space-y-2">
                            <p className="text-lg font-semibold text-gray-900">
                              £{(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="space-y-4">
                {hasSelectedItems ? (
                  /* Selected Items Summary */
                  <div>
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal ({cart.selectedItems?.length || 0} items)</span>
                      <span className={hasSelectedItems ? "" : "opacity-50"}>£{selectedTotals.total.toFixed(2)}</span>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      {selectedTotals.total > 0 && (
                        <>
                          {/* Calculate shipping for selected items only */}
                          {cart.vendorShipping
                            .filter(vendor => cart.items.some(item => 
                              item.vendorId === vendor.vendorId && 
                              cart.selectedItems?.includes(item.id)
                            ))
                            .map((vendor) => (
                              <div key={vendor.vendorId} className="flex justify-between text-sm text-gray-600">
                                <span>Shipping from {vendor.vendorName}</span>
                                <span>£{vendor.shippingCost.toFixed(2)}</span>
                              </div>
                            ))}
                        </>
                      )}
                    </div>
                    
                    <div className="border-t border-gray-200 pt-3 mt-3">
                      <div className="flex justify-between text-lg font-bold text-gray-900">
                        <span>Total (Selected Items)</span>
                        <span>£{selectedTotals.grandTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Grayed out full cart summary */}
                    <div className="mt-4 pt-4 border-t border-gray-200 opacity-50">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Total (All Items)</span>
                        <span>£{cart.grandTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Full Cart Summary (no selection) */
                  <div>
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal ({cart.items.length} items)</span>
                      <span>£{cart.total.toFixed(2)}</span>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      {cart.vendorShipping.map((vendor) => (
                        <div key={vendor.vendorId} className="flex justify-between text-sm text-gray-600">
                          <span>Shipping from {vendor.vendorName}</span>
                          <span>£{vendor.shippingCost.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-gray-200 pt-3 mt-3">
                      <div className="flex justify-between text-lg font-bold text-gray-900">
                        <span>Total (All Items)</span>
                        <span>£{cart.grandTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-primary text-white py-3 px-6 rounded-md hover:bg-primary/90 font-semibold transition-colors"
                disabled={!hasSelectedItems}
              >
                {hasSelectedItems 
                  ? `Checkout Selected (${(cart.selectedItems || []).length} items)` 
                  : 'Select items to checkout'}
              </button>

              <Link
                href="/shop"
                className="block w-full mt-3 text-center text-gray-700 hover:text-gray-900 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
