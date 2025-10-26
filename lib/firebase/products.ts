import { collection, getDocs, query, where, orderBy, doc, deleteDoc, addDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface Product {
  id?: string
  traderId: string
  name: string
  description: string
  price: number
  category: string
  stock: number
  sku?: string
  status: 'draft' | 'active'
  tags?: string[]
  shippingClass: string
  weight?: number
  dimensions?: {
    length?: number
    width?: number
    height?: number
  }
  imageUrl?: string
  createdAt?: string
  updatedAt?: string
}

// Get all active products (for public shop)
export async function getActiveProducts(): Promise<Product[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }
    
    console.log('Fetching products from Firebase...')
    const productsRef = collection(db, 'products')
    // Try without orderBy first to see if that's the issue
    const q = query(productsRef, where('status', '==', 'active'))
    
    const querySnapshot = await getDocs(q)
    console.log('Products query snapshot size:', querySnapshot.size)
    
    const products: Product[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      console.log('Product data:', { id: doc.id, ...data })
      products.push({
        id: doc.id,
        traderId: data.traderId || data.trader_id || '',
        name: data.name || '',
        description: data.description || '',
        price: data.price || 0,
        category: data.category || '',
        stock: data.stock || 0,
        sku: data.sku || '',
        status: data.status || 'draft',
        tags: data.tags || [],
        shippingClass: data.shippingClass || data.shipping_class || '',
        weight: data.weight,
        dimensions: data.dimensions,
        imageUrl: data.imageUrl || data.image_url,
        createdAt: data.createdAt || data.created_at,
        updatedAt: data.updatedAt || data.updated_at
      } as Product)
    })
    
    console.log('Total products found:', products.length)
    return products
  } catch (error) {
    console.error('Error getting active products:', error)
    // Return empty array instead of throwing to prevent crashes
    return []
  }
}

// Get all products for a specific trader
export async function getTraderProducts(traderId: string): Promise<Product[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }
    
    console.log('Fetching trader products for traderId:', traderId)
    const productsRef = collection(db, 'products')
    
    // Try multiple field name variations
    const queries = [
      query(productsRef, where('traderId', '==', traderId)),
      query(productsRef, where('trader_id', '==', traderId))
    ]
    
    let allProducts: Product[] = []
    
    for (const q of queries) {
      try {
        const querySnapshot = await getDocs(q)
        console.log(`Query snapshot size:`, querySnapshot.size)
        
        querySnapshot.forEach((doc) => {
          const data = doc.data()
          console.log('Trader product data:', { id: doc.id, ...data })
          
          // Check if we already have this product (avoid duplicates)
          const existingProduct = allProducts.find(p => p.id === doc.id)
          if (!existingProduct) {
            allProducts.push({
              id: doc.id,
              traderId: data.traderId || data.trader_id || '',
              name: data.name || '',
              description: data.description || '',
              price: data.price || 0,
              category: data.category || '',
              stock: data.stock || 0,
              sku: data.sku || '',
              status: data.status || 'draft',
              tags: data.tags || [],
              shippingClass: data.shippingClass || data.shipping_class || '',
              weight: data.weight,
              dimensions: data.dimensions,
              imageUrl: data.imageUrl || data.image_url,
              createdAt: data.createdAt || data.created_at,
              updatedAt: data.updatedAt || data.updated_at
            } as Product)
          }
        })
      } catch (queryError) {
        console.error(`Query error:`, queryError)
      }
    }
    
    // If no products found with specific queries, try getting all products and filtering client-side
    if (allProducts.length === 0) {
      console.log('No products found with specific queries, trying fallback...')
      try {
        const allProductsRef = collection(db, 'products')
        const allProductsSnapshot = await getDocs(allProductsRef)
        console.log('All products snapshot size:', allProductsSnapshot.size)
        
        allProductsSnapshot.forEach((doc) => {
          const data = doc.data()
          const productTraderId = data.traderId || data.trader_id || ''
          console.log('Checking product:', { id: doc.id, traderId: productTraderId, targetTraderId: traderId })
          
          if (productTraderId === traderId) {
            allProducts.push({
              id: doc.id,
              traderId: productTraderId,
              name: data.name || '',
              description: data.description || '',
              price: data.price || 0,
              category: data.category || '',
              stock: data.stock || 0,
              sku: data.sku || '',
              status: data.status || 'draft',
              tags: data.tags || [],
              shippingClass: data.shippingClass || data.shipping_class || '',
              weight: data.weight,
              dimensions: data.dimensions,
              imageUrl: data.imageUrl || data.image_url,
              createdAt: data.createdAt || data.created_at,
              updatedAt: data.updatedAt || data.updated_at
            } as Product)
          }
        })
        
        console.log('Fallback query found products:', allProducts.length)
      } catch (fallbackError) {
        console.error('Fallback query error:', fallbackError)
      }
    }
    
    console.log('Total trader products found:', allProducts.length)
    return allProducts
  } catch (error) {
    console.error('Error getting trader products:', error)
    return []
  }
}

// Get a single product by ID
export async function getProduct(productId: string): Promise<Product | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    console.log('Getting product with ID:', productId)
    const productsRef = collection(db, 'products')
    const q = query(productsRef, where('__name__', '==', productId))
    
    const querySnapshot = await getDocs(q)
    console.log('Product query snapshot size:', querySnapshot.size)
    
    if (querySnapshot.empty) {
      console.log('No product found with ID:', productId)
      return null
    }
    
    const doc = querySnapshot.docs[0]
    const data = doc.data()
    console.log('Product document data:', { id: doc.id, ...data })
    
    const product = {
      id: doc.id,
      traderId: data.traderId || data.trader_id || '',
      name: data.name || '',
      description: data.description || '',
      price: data.price || 0,
      category: data.category || '',
      stock: data.stock || 0,
      sku: data.sku || '',
      status: data.status || 'draft',
      tags: data.tags || [],
      shippingClass: data.shippingClass || data.shipping_class || '',
      weight: data.weight,
      dimensions: data.dimensions,
      imageUrl: data.imageUrl || data.image_url,
      createdAt: data.createdAt || data.created_at,
      updatedAt: data.updatedAt || data.updated_at
    } as Product
    
    console.log('Mapped product:', product)
    return product
  } catch (error) {
    console.error('Error getting product:', error)
    throw error
  }
}

// Create a new product
export async function createProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const productsRef = collection(db, 'products')
    const docRef = await addDoc(productsRef, {
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error creating product:', error)
    throw error
  }
}

// Update a product
export async function updateProduct(productId: string, productData: Partial<Product>): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const productRef = doc(db, 'products', productId)
    await updateDoc(productRef, {
      ...productData,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating product:', error)
    throw error
  }
}

// Delete a product
export async function deleteProduct(productId: string): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const productRef = doc(db, 'products', productId)
    await deleteDoc(productRef)
  } catch (error) {
    console.error('Error deleting product:', error)
    throw error
  }
}

// Get trader product statistics
export async function getTraderProductStats(traderId: string): Promise<{
  totalProducts: number
  activeProducts: number
  draftProducts: number
}> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return { totalProducts: 0, activeProducts: 0, draftProducts: 0 }
    }
    
    console.log('Fetching trader product stats for traderId:', traderId)
    const productsRef = collection(db, 'products')
    
    // Try multiple field name variations (same as getTraderProducts)
    const queries = [
      query(productsRef, where('traderId', '==', traderId)),
      query(productsRef, where('trader_id', '==', traderId))
    ]
    
    let allProducts: any[] = []
    
    for (const q of queries) {
      try {
        const querySnapshot = await getDocs(q)
        console.log(`Stats query snapshot size:`, querySnapshot.size)
        
        querySnapshot.forEach((doc) => {
          const data = doc.data()
          console.log('Stats product data:', { id: doc.id, traderId: data.traderId, trader_id: data.trader_id, status: data.status })
          
          // Check if we already have this product (avoid duplicates)
          const existingProduct = allProducts.find(p => p.id === doc.id)
          if (!existingProduct) {
            allProducts.push({
              id: doc.id,
              status: data.status
            })
          }
        })
      } catch (queryError) {
        console.error(`Stats query error:`, queryError)
      }
    }
    
    // If no products found with specific queries, try getting all products and filtering client-side
    if (allProducts.length === 0) {
      console.log('No products found with specific queries, trying fallback...')
      try {
        const allProductsSnapshot = await getDocs(productsRef)
        console.log('All products snapshot size:', allProductsSnapshot.size)
        
        allProductsSnapshot.forEach((doc) => {
          const data = doc.data()
          const productTraderId = data.traderId || data.trader_id || ''
          console.log('Checking product for stats:', { id: doc.id, traderId: productTraderId, targetTraderId: traderId })
          
          if (productTraderId === traderId) {
            allProducts.push({
              id: doc.id,
              status: data.status
            })
          }
        })
        
        console.log('Fallback query found products for stats:', allProducts.length)
      } catch (fallbackError) {
        console.error('Fallback query error for stats:', fallbackError)
      }
    }
    
    let totalProducts = 0
    let activeProducts = 0
    let draftProducts = 0
    
    allProducts.forEach((product) => {
      totalProducts++
      
      if (product.status === 'active') {
        activeProducts++
      } else if (product.status === 'draft') {
        draftProducts++
      }
    })
    
    console.log('Final stats:', { totalProducts, activeProducts, draftProducts })
    return { totalProducts, activeProducts, draftProducts }
  } catch (error) {
    console.error('Error getting trader product stats:', error)
    return { totalProducts: 0, activeProducts: 0, draftProducts: 0 }
  }
}
