import { createSupabaseClient } from '@/lib/supabase'

export interface Product {
  id?: string
  trader_id: string
  name: string
  description: string
  price: number
  category: string
  stock: number
  sku?: string
  status: 'draft' | 'active'
  tags?: string[]
  shipping_class: string
  weight?: number
  dimensions?: {
    length?: number
    width?: number
    height?: number
  }
  image_url?: string
  created_at?: string
  updated_at?: string
}

// Create a new product
export async function createProduct(productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<string> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .insert(productData)
      .select('id')
      .single()
    
    if (error) throw error
    return data.id
  } catch (error) {
    console.error('Error creating product:', error)
    throw error
  }
}

// Get all products for a specific trader
export async function getTraderProducts(traderId: string): Promise<Product[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('trader_id', traderId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Product[]
  } catch (error) {
    console.error('Error getting trader products:', error)
    throw error
  }
}

// Get a single product by ID
export async function getProduct(productId: string): Promise<Product | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single()
    
    if (error) {
      if (error.code === 'PGRST116') return null // Not found
      throw error
    }
    
    return data as Product
  } catch (error) {
    console.error('Error getting product:', error)
    throw error
  }
}

// Update a product
export async function updateProduct(productId: string, productData: Partial<Product>): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('products')
      .update(productData)
      .eq('id', productId)
    
    if (error) throw error
  } catch (error) {
    console.error('Error updating product:', error)
    throw error
  }
}

// Delete a product
export async function deleteProduct(productId: string): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId)
    
    if (error) throw error
  } catch (error) {
    console.error('Error deleting product:', error)
    throw error
  }
}

// Get all active products (for public shop)
export async function getActiveProducts(): Promise<Product[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Product[]
  } catch (error) {
    console.error('Error getting active products:', error)
    throw error
  }
}


