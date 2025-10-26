"use client"

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { TraderLayout } from '@/components/layout/TraderLayout'
import { ArrowLeft, Save, Upload, X } from 'lucide-react'
import { getProduct, updateProduct } from '@/lib/firebase/products'
import ImageUpload from '@/components/ImageUpload'

export default function EditProductPage() {
  const { profile } = useAuth()
  const router = useRouter()
  const params = useParams()
  const productId = params?.id as string
  
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [uploadedImage, setUploadedImage] = useState<{
    public_id: string
    secure_url: string
    width: number
    height: number
    bytes: number
  } | null>(null)
  const [imageUploading, setImageUploading] = useState(false)
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    sku: '',
    status: 'draft',
    tags: '',
    shippingClass: 'standard',
    weight: '',
    dimensions: { length: '', width: '', height: '' }
  })

  useEffect(() => {
    if (productId && profile) {
      loadProduct()
    }
  }, [productId, profile])

  const loadProduct = async () => {
    if (!productId) return
    
    setIsLoading(true)
    try {
      const product = await getProduct(productId)
      
      if (product && product.traderId === profile?.uid) {
        setFormData({
          name: product.name,
          description: product.description,
          price: product.price.toString(),
          category: product.category,
          stock: product.stock.toString(),
          sku: product.sku || '',
          status: product.status,
          tags: product.tags?.join(', ') || '',
          shippingClass: product.shippingClass,
          weight: product.weight?.toString() || '',
          dimensions: {
            length: product.dimensions?.length?.toString() || '',
            width: product.dimensions?.width?.toString() || '',
            height: product.dimensions?.height?.toString() || ''
          }
        })
        // Set current image URL if exists
        if (product.imageUrl) {
          setCurrentImageUrl(product.imageUrl)
        }
      } else {
        alert('Product not found or you do not have permission to edit it')
        router.push('/trader/products')
      }
    } catch (error) {
      console.error('Error loading product:', error)
      alert('Failed to load product')
      router.push('/trader/products')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name.startsWith('dimension.')) {
      const dimensionType = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [dimensionType]: value
        }
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleImageUpload = (result: {
    public_id: string
    secure_url: string
    width: number
    height: number
    bytes: number
  }) => {
    setUploadedImage(result)
    setImageUploading(false)
  }

  const handleImageError = (error: string) => {
    alert(error)
    setImageUploading(false)
  }

  const handleRemoveImage = () => {
    setUploadedImage(null)
    setCurrentImageUrl(null)
  }

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    if (!formData.name.trim()) {
      errors.name = 'Product name is required'
    }

    if (!formData.description.trim()) {
      errors.description = 'Description is required'
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Valid price is required'
    }

    if (!formData.category) {
      errors.category = 'Category is required'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form
    if (!validateForm()) {
      return
    }

    setIsSaving(true)
    setImageUploading(true)
    
    try {
      if (!profile) {
        alert('You must be logged in to update a product')
        return
      }

      // Use uploaded image if available, otherwise keep current image
      const imageUrl = uploadedImage?.secure_url || currentImageUrl

      const productData: any = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        stock: parseInt(formData.stock) || 0,
        sku: formData.sku || undefined,
        status: formData.status as 'draft' | 'active',
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
        shippingClass: formData.shippingClass,
        weight: formData.weight ? parseFloat(formData.weight) : undefined,
        dimensions: {
          length: formData.dimensions.length ? parseFloat(formData.dimensions.length) : undefined,
          width: formData.dimensions.width ? parseFloat(formData.dimensions.width) : undefined,
          height: formData.dimensions.height ? parseFloat(formData.dimensions.height) : undefined
        }
      }

      // Only include imageUrl if we uploaded a new image
      if (imageUrl) {
        productData.imageUrl = imageUrl
      }

      await updateProduct(productId, productData)
      
      alert('Product updated successfully!')
      router.push('/trader/products')
    } catch (error) {
      console.error('Error updating product:', error)
      alert('Failed to update product')
    } finally {
      setIsSaving(false)
      setImageUploading(false)
    }
  }

  if (!profile || profile.role !== 'vendor') {
    router.push('/auth/login')
    return null
  }

  if (isLoading) {
    return (
      <TraderLayout currentPage="products">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </TraderLayout>
    )
  }

  return (
    <TraderLayout currentPage="products">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/trader/products"
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
                  <p className="text-sm text-gray-600">Update your product listing</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/trader/products"
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </Link>
                <button
                  onClick={handleSubmit}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Updating...' : 'Update Product'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content - Reuse the form from new product page */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Basic Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${
                        formErrors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter product name"
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={6}
                      value={formData.description}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${
                        formErrors.description ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Describe your product in detail"
                    />
                    {formErrors.description && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.description}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing & Inventory */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Pricing & Inventory</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                      Price (£) *
                    </label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      required
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${
                        formErrors.price ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="0.00"
                    />
                    {formErrors.price && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.price}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      id="stock"
                      name="stock"
                      min="0"
                      value={formData.stock}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label htmlFor="sku" className="block text-sm font-medium text-gray-700 mb-1">
                      SKU
                    </label>
                    <input
                      type="text"
                      id="sku"
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="SKU-123456"
                    />
                  </div>

                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option value="draft">Draft</option>
                      <option value="active">Active</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Shipping</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="shippingClass" className="block text-sm font-medium text-gray-700 mb-1">
                      Shipping Class
                    </label>
                    <select
                      id="shippingClass"
                      name="shippingClass"
                      value={formData.shippingClass}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                      <option value="standard">Standard (3-5 days)</option>
                      <option value="express">Express (1-2 days)</option>
                      <option value="nextDay">Next Day</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        id="weight"
                        name="weight"
                        step="0.1"
                        value={formData.weight}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        placeholder="0.0"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Dimensions (cm)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          name="dimension.length"
                          value={formData.dimensions.length}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                          placeholder="L"
                        />
                        <input
                          type="number"
                          name="dimension.width"
                          value={formData.dimensions.width}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                          placeholder="W"
                        />
                        <input
                          type="number"
                          name="dimension.height"
                          value={formData.dimensions.height}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                          placeholder="H"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Category & Tags */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Category & Tags</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary ${
                        formErrors.category ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select a category</option>
                      <option value="jewelry">Jewelry</option>
                      <option value="clothing">Clothing</option>
                      <option value="home">Home & Living</option>
                      <option value="art">Art & Prints</option>
                      <option value="accessories">Accessories</option>
                      <option value="other">Other</option>
                    </select>
                    {formErrors.category && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.category}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
                      Tags
                    </label>
                    <input
                      type="text"
                      id="tags"
                      name="tags"
                      value={formData.tags}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="tag1, tag2, tag3"
                    />
                    <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                  </div>
                </div>
              </div>

              {/* Product Image */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Product Image</h2>
                
                {(uploadedImage || currentImageUrl) ? (
                  <div className="relative">
                    <img
                      src={uploadedImage?.secure_url || currentImageUrl || ''}
                      alt="Product preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {uploadedImage && (
                      <div className="mt-2 text-xs text-gray-500">
                        {uploadedImage.width} × {uploadedImage.height} • {(uploadedImage.bytes / 1024).toFixed(1)} KB
                      </div>
                    )}
                  </div>
                ) : (
                  <ImageUpload
                    onUpload={handleImageUpload}
                    onError={handleImageError}
                    folder="products"
                    maxFiles={1}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors"
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload product image</p>
                    <p className="text-sm text-primary hover:text-primary/80 cursor-pointer">
                      Click to choose file
                    </p>
                    <p className="text-xs text-gray-500 mt-2">JPG, PNG, GIF or WebP (max 10MB)</p>
                  </ImageUpload>
                )}
                {imageUploading && (
                  <div className="mt-3 text-sm text-primary">Uploading image...</div>
                )}
              </div>
            </div>
          </form>
        </main>
      </div>
    </TraderLayout>
  )
}
