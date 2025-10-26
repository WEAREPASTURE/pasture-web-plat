import { collection, getDocs, query, where, orderBy, doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface Order {
  id?: string
  orderNumber?: string
  customerId: string
  customerEmail?: string
  traderId: string
  products: Array<{
    productId: string
    traderId: string
    name: string
    price: number
    quantity: number
    imageUrl?: string
  }>
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  shippingAddress: {
    name: string
    address: string
    city: string
    postcode: string
    country: string
  }
  billingAddress?: {
    name: string
    address: string
    city: string
    postcode: string
    country: string
  }
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  stripePaymentIntentId?: string
  orderNotes?: string
  internalNotes?: string
  trackingNumber?: string
  carrier?: string
  expectedDispatchDate?: string
  refundAmount?: number
  refundReason?: string
  createdAt?: string
  updatedAt?: string
}

// Get all orders for a specific trader
export async function getTraderOrders(traderId: string): Promise<Order[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }
    
    console.log('Fetching trader orders for traderId:', traderId)
    const ordersRef = collection(db, 'orders')
    
    // First, let's see what orders exist and what their structure looks like
    console.log('Getting all orders to check structure...')
    const allOrdersSnapshot = await getDocs(ordersRef)
    console.log('Total orders in collection:', allOrdersSnapshot.size)
    
    allOrdersSnapshot.forEach((doc) => {
      const data = doc.data()
      console.log('Order structure:', { 
        id: doc.id, 
        traderId: data.traderId, 
        trader_id: data.trader_id,
        products: data.products?.length || 0,
        hasMultiVendor: data.traderId === 'multi-vendor'
      })
    })
    
    // Try multiple field name variations and remove orderBy to avoid index issues
    const queries = [
      query(ordersRef, where('traderId', '==', traderId)),
      query(ordersRef, where('trader_id', '==', traderId))
    ]
    
    let allOrders: Order[] = []
    
    for (const q of queries) {
      try {
        const querySnapshot = await getDocs(q)
        console.log(`Orders query snapshot size:`, querySnapshot.size)
        
        querySnapshot.forEach((doc) => {
          const data = doc.data()
          console.log('Trader order data:', { id: doc.id, ...data })
          
          // Check if we already have this order (avoid duplicates)
          const existingOrder = allOrders.find(o => o.id === doc.id)
          if (!existingOrder) {
            allOrders.push({
              id: doc.id,
              customerId: data.customerId || data.customer_id || '',
              traderId: data.traderId || data.trader_id || '',
              products: data.products || [],
              total: data.total || 0,
              status: data.status || 'pending',
              shippingAddress: data.shippingAddress || data.shipping_address || {},
              paymentStatus: data.paymentStatus || data.payment_status || 'pending',
              stripePaymentIntentId: data.stripePaymentIntentId || data.stripe_payment_intent_id,
              createdAt: data.createdAt || data.created_at,
              updatedAt: data.updatedAt || data.updated_at
            } as Order)
          }
        })
      } catch (queryError) {
        console.error(`Orders query error:`, queryError)
      }
    }
    
    // Sort by createdAt manually since we can't use orderBy
    allOrders.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime()
      const dateB = new Date(b.createdAt || 0).getTime()
      return dateB - dateA // Descending order (newest first)
    })
    
    // If no orders found with specific queries, try getting all orders and filtering client-side
    if (allOrders.length === 0) {
      console.log('No orders found with specific queries, trying fallback...')
      try {
        const allOrdersRef = collection(db, 'orders')
        const allOrdersSnapshot = await getDocs(allOrdersRef)
        console.log('All orders snapshot size:', allOrdersSnapshot.size)
        
        allOrdersSnapshot.forEach((doc) => {
          const data = doc.data()
          const orderTraderId = data.traderId || data.trader_id || ''
          console.log('Checking order:', { id: doc.id, traderId: orderTraderId, targetTraderId: traderId })
          
          let shouldInclude = false
          
          // Check if this is a direct trader order
          if (orderTraderId === traderId) {
            shouldInclude = true
          }
          // Check if this is a multi-vendor order with products from this trader
          else if (orderTraderId === 'multi-vendor' && data.products) {
            const traderProducts = data.products.filter((product: any) => 
              product.traderId === traderId
            )
            if (traderProducts.length > 0) {
              shouldInclude = true
              console.log(`Found multi-vendor order with ${traderProducts.length} products for trader ${traderId}`)
            }
          }
          
          if (shouldInclude) {
            allOrders.push({
              id: doc.id,
              customerId: data.customerId || data.customer_id || '',
              traderId: orderTraderId,
              products: data.products || [],
              total: data.total || 0,
              status: data.status || 'pending',
              shippingAddress: data.shippingAddress || data.shipping_address || {},
              paymentStatus: data.paymentStatus || data.payment_status || 'pending',
              stripePaymentIntentId: data.stripePaymentIntentId || data.stripe_payment_intent_id,
              createdAt: data.createdAt || data.created_at,
              updatedAt: data.updatedAt || data.updated_at
            } as Order)
          }
        })
        
        // Sort by createdAt manually
        allOrders.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0).getTime()
          const dateB = new Date(b.createdAt || 0).getTime()
          return dateB - dateA // Descending order (newest first)
        })
        
        console.log('Fallback query found orders:', allOrders.length)
      } catch (fallbackError) {
        console.error('Fallback query error:', fallbackError)
      }
    }
    
    console.log('Total trader orders found:', allOrders.length)
    return allOrders
  } catch (error) {
    console.error('Error getting trader orders:', error)
    return []
  }
}

// Get a single order by ID
export async function getOrder(orderId: string): Promise<Order | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const orderRef = doc(db, 'orders', orderId)
    const orderDoc = await getDoc(orderRef)
    
    if (!orderDoc.exists()) {
      return null
    }
    
    return {
      id: orderDoc.id,
      ...orderDoc.data()
    } as Order
  } catch (error) {
    console.error('Error getting order:', error)
    throw error
  }
}

// Update order status
export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const orderRef = doc(db, 'orders', orderId)
    await updateDoc(orderRef, {
      status: status,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating order status:', error)
    throw error
  }
}

// Update order details (tracking, notes, etc.)
export async function updateOrderDetails(orderId: string, updates: Partial<Order>): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const orderRef = doc(db, 'orders', orderId)
    await updateDoc(orderRef, {
      ...updates,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating order details:', error)
    throw error
  }
}

// Get trader order statistics
export async function getTraderOrderStats(traderId: string): Promise<{
  totalOrders: number
  activeOrders: number
  totalRevenue: number
  pendingRevenue: number
}> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return { totalOrders: 0, activeOrders: 0, totalRevenue: 0, pendingRevenue: 0 }
    }
    
    // Get all orders for this trader (including multi-vendor orders)
    const orders = await getTraderOrders(traderId)
    
    let totalOrders = 0
    let activeOrders = 0
    let totalRevenue = 0
    let pendingRevenue = 0
    
    orders.forEach((order) => {
      totalOrders++
      
      // Count active orders (not cancelled or refunded)
      if (order.status !== 'cancelled' && order.status !== 'refunded') {
        activeOrders++
      }
      
      // Calculate revenue for this trader's products only
      const traderProducts = order.products.filter(p => p.traderId === traderId)
      const traderOrderValue = traderProducts.reduce((sum, product) => 
        sum + (product.price * product.quantity), 0
      )
      
      totalRevenue += traderOrderValue
      
      // Count pending revenue (orders that are paid but not yet delivered)
      if (order.paymentStatus === 'paid' && 
          order.status !== 'delivered' && 
          order.status !== 'cancelled' && 
          order.status !== 'refunded') {
        pendingRevenue += traderOrderValue
      }
    })
    
    return { totalOrders, activeOrders, totalRevenue, pendingRevenue }
  } catch (error) {
    console.error('Error getting trader order stats:', error)
    return { totalOrders: 0, activeOrders: 0, totalRevenue: 0, pendingRevenue: 0 }
  }
}
