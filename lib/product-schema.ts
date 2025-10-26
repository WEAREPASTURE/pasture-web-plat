// Product Schema for Firebase Firestore
export interface Product {
  id?: string
  name: string
  description: string
  price: number
  imageUrl: string
  category: string
  vendorId: string
  vendorName: string
  stock: number
  createdAt: any
  updatedAt: any
  status: 'active' | 'inactive' | 'sold_out'
  sku?: string
  weight?: number
  dimensions?: {
    length: number
    width: number
    height: number
  }
  tags?: string[]
  featured?: boolean
}

export interface ProductFilters {
  category?: string
  vendorId?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  featured?: boolean
}
