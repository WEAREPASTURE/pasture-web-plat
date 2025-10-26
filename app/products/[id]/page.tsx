"use client"

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getProduct } from '@/lib/firebase/products'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'
import { Product as ProductType } from '@/lib/firebase/products'

interface Product {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  category: string
  vendorId: string
  vendorName: string
  stock: number
  status: string
  sku?: string
  tags?: string[]
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const router = useRouter()
  const { addItem, cart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addingToCart, setAddingToCart] = useState(false)
  const [showViewCart, setShowViewCart] = useState(false)

  useEffect(() => {
    if (id) {
      fetchProduct()
    }
  }, [id])

  const fetchProduct = async () => {
    try {
      console.log('Fetching product with ID:', id)
      const productData = await getProduct(id as string)
      console.log('Product data received:', productData)

      if (productData) {
        // Map snake_case to camelCase for display
        const mappedProduct = {
          id: productData.id!,
          name: productData.name,
          description: productData.description,
          price: productData.price,
          imageUrl: productData.imageUrl || '',
          category: productData.category,
          vendorId: productData.traderId,
          vendorName: 'Trader', // TODO: Get actual trader name
          stock: productData.stock,
          status: productData.status,
          sku: productData.sku,
          tags: productData.tags
        } as Product
        
        console.log('Mapped product:', mappedProduct)
        setProduct(mappedProduct)
      } else {
        console.error('Product not found')
      }
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product) return

    setAddingToCart(true)
    
    // Add item to cart (with quantity)
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        vendorId: product.vendorId,
        vendorName: product.vendorName,
        stock: product.stock
      })
    }

    // Reset state after a short delay
    setTimeout(() => {
      setAddingToCart(false)
      setShowViewCart(true)
    }, 500)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading product...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Product not found</p>
          <Link href="/shop" className="text-primary hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/shop" className="text-primary hover:underline">
              ← Back to Shop
            </Link>
            <Link href="/cart" className="relative text-gray-600 hover:text-gray-900">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cart.items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.items.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Breadcrumb */}
              <div className="text-sm text-gray-600 mb-4">
                <Link href="/shop" className="hover:text-gray-900">Shop</Link>
                <span className="mx-2">/</span>
                <span className="capitalize">{product.category}</span>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

              {/* Vendor */}
              <p className="text-lg text-gray-600 mb-4">
                by <span className="font-semibold">{product.vendorName}</span>
              </p>

              {/* Price */}
              <div className="mb-6">
                <p className="text-4xl font-bold text-primary">£{product.price.toFixed(2)}</p>
              </div>

              {/* Description */}
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <p className="text-green-600 font-semibold">In Stock ({product.stock} available)</p>
                ) : (
                  <p className="text-red-600 font-semibold">Out of Stock</p>
                )}
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Add to Cart */}
              <div className="mt-auto space-y-4">
                <div className="flex items-center space-x-4">
                  <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-100"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      className="w-16 px-3 py-2 text-center border-x border-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-3 py-2 hover:bg-gray-100"
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </div>

                {showViewCart ? (
                  <div className="space-y-2">
                    <button
                      onClick={() => router.push('/cart')}
                      className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary/90 font-semibold transition-colors"
                    >
                      View Cart ({cart.items.length} items)
                    </button>
                    <button
                      onClick={() => setShowViewCart(false)}
                      className="w-full bg-gray-100 text-gray-700 py-2 px-6 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || addingToCart}
                    className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-colors"
                  >
                    {addingToCart ? 'Adding...' : 'Add to Cart'}
                  </button>
                )}

                {product.sku && !showViewCart && (
                  <p className="text-sm text-gray-500 text-center">
                    SKU: {product.sku}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
