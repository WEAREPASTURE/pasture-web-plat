"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

interface CartItem {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  vendorId: string
  vendorName: string
  quantity: number
  stock: number
}

interface VendorShipping {
  vendorId: string
  vendorName: string
  shippingCost: number
}

interface Cart {
  items: CartItem[]
  vendorShipping: VendorShipping[]
  total: number
  totalShipping: number
  grandTotal: number
  selectedItems: string[] // Array of item IDs that are selected for checkout
}

interface CartContextType {
  cart: Cart
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getCartByVendor: () => Record<string, CartItem[]>
  toggleItemSelection: (itemId: string) => void
  selectVendorItems: (vendorId: string, selected: boolean) => void
  getSelectedItems: () => CartItem[]
  getSelectedTotals: () => { total: number, totalShipping: number, grandTotal: number }
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({
    items: [],
    vendorShipping: [],
    total: 0,
    totalShipping: 0,
    grandTotal: 0,
    selectedItems: []
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('pasture_cart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        // Ensure selectedItems array exists
        if (!parsedCart.selectedItems) {
          parsedCart.selectedItems = []
        }
        setCart(parsedCart)
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pasture_cart', JSON.stringify(cart))
  }, [cart])

  // Calculate shipping per vendor (simple flat rate for now)
  const calculateShipping = (itemCount: number, vendorId: string) => {
    // Base shipping cost
    const baseCost = 2.50
    
    // Additional item cost
    const additionalItemCost = 0.50
    
    // Calculate: base + (additional items * additionalItemCost)
    if (itemCount <= 1) {
      return baseCost
    }
    
    return baseCost + ((itemCount - 1) * additionalItemCost)
  }

  // Recalculate cart totals
  const calculateTotals = (items: CartItem[]) => {
    // Calculate subtotal
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    // Group items by vendor
    const itemsByVendor = items.reduce((acc, item) => {
      if (!acc[item.vendorId]) {
        acc[item.vendorId] = {
          vendorId: item.vendorId,
          vendorName: item.vendorName,
          items: []
        }
      }
      acc[item.vendorId].items.push(item)
      return acc
    }, {} as Record<string, { vendorId: string, vendorName: string, items: CartItem[] }>)

    // Calculate shipping per vendor
    const vendorShipping: VendorShipping[] = Object.values(itemsByVendor).map(vendor => ({
      vendorId: vendor.vendorId,
      vendorName: vendor.vendorName,
      shippingCost: calculateShipping(vendor.items.reduce((sum, item) => sum + item.quantity, 0), vendor.vendorId)
    }))

    // Calculate total shipping
    const totalShipping = vendorShipping.reduce((sum, vs) => sum + vs.shippingCost, 0)

    // Calculate grand total
    const grandTotal = total + totalShipping

    return {
      total,
      vendorShipping,
      totalShipping,
      grandTotal
    }
  }

  const addItem = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prevCart => {
      // Check if item already exists
      const existingItem = prevCart.items.find(i => i.id === item.id)

      let newItems: CartItem[]
      if (existingItem) {
        // Update quantity if item exists
        newItems = prevCart.items.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      } else {
        // Add new item
        newItems = [...prevCart.items, { ...item, quantity: 1 }]
      }

      // Calculate new totals
      const totals = calculateTotals(newItems)

      return {
        items: newItems,
        ...totals,
        selectedItems: prevCart.selectedItems || []
      }
    })
  }

  const removeItem = (itemId: string) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(item => item.id !== itemId)
      const totals = calculateTotals(newItems)

      return {
        items: newItems,
        ...totals,
        selectedItems: prevCart.selectedItems || []
      }
    })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }

    setCart(prevCart => {
      const newItems = prevCart.items.map(item =>
        item.id === itemId
          ? { ...item, quantity }
          : item
      )
      const totals = calculateTotals(newItems)

      return {
        items: newItems,
        ...totals,
        selectedItems: prevCart.selectedItems || []
      }
    })
  }

  const clearCart = () => {
    setCart({
      items: [],
      vendorShipping: [],
      total: 0,
      totalShipping: 0,
      grandTotal: 0,
      selectedItems: []
    })
  }

  const getCartByVendor = () => {
    return cart.items.reduce((acc, item) => {
      if (!acc[item.vendorId]) {
        acc[item.vendorId] = []
      }
      acc[item.vendorId].push(item)
      return acc
    }, {} as Record<string, CartItem[]>)
  }

  const toggleItemSelection = (itemId: string) => {
    setCart(prevCart => {
      const currentSelected = prevCart.selectedItems || []
      const newSelectedItems = currentSelected.includes(itemId)
        ? currentSelected.filter(id => id !== itemId)
        : [...currentSelected, itemId]
      return {
        ...prevCart,
        selectedItems: newSelectedItems
      }
    })
  }

  const selectVendorItems = (vendorId: string, selected: boolean) => {
    setCart(prevCart => {
      const currentSelected = prevCart.selectedItems || []
      const vendorItems = prevCart.items.filter(item => item.vendorId === vendorId)
      const vendorItemIds = vendorItems.map(item => item.id)
      
      const newSelectedItems = selected
        ? Array.from(new Set([...currentSelected, ...vendorItemIds]))
        : currentSelected.filter(id => !vendorItemIds.includes(id))
      
      return {
        ...prevCart,
        selectedItems: newSelectedItems
      }
    })
  }

  const getSelectedItems = () => {
    if (!cart.selectedItems) return []
    return cart.items.filter(item => cart.selectedItems.includes(item.id))
  }

  const getSelectedTotals = () => {
    const selectedItems = getSelectedItems()
    
    if (selectedItems.length === 0) {
      return { total: 0, totalShipping: 0, grandTotal: 0 }
    }

    // Calculate subtotal for selected items
    const total = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    // Group selected items by vendor
    const itemsByVendor = selectedItems.reduce((acc, item) => {
      if (!acc[item.vendorId]) {
        acc[item.vendorId] = {
          vendorId: item.vendorId,
          vendorName: item.vendorName,
          items: []
        }
      }
      acc[item.vendorId].items.push(item)
      return acc
    }, {} as Record<string, { vendorId: string, vendorName: string, items: CartItem[] }>)

    // Calculate shipping per vendor for selected items
    const vendorShipping: VendorShipping[] = Object.values(itemsByVendor).map(vendor => ({
      vendorId: vendor.vendorId,
      vendorName: vendor.vendorName,
      shippingCost: calculateShipping(vendor.items.reduce((sum, item) => sum + item.quantity, 0), vendor.vendorId)
    }))

    // Calculate total shipping
    const totalShipping = vendorShipping.reduce((sum, vs) => sum + vs.shippingCost, 0)

    // Calculate grand total
    const grandTotal = total + totalShipping

    return { total, totalShipping, grandTotal }
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getCartByVendor,
        toggleItemSelection,
        selectVendorItems,
        getSelectedItems,
        getSelectedTotals
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
