import { createSupabaseClient } from '@/lib/supabase'

export interface Order {
  id?: string
  order_number: string
  customer_name: string
  customer_email: string
  customer_phone: string
  shipping_address: {
    address_line_1: string
    address_line_2?: string
    city: string
    county?: string
    postcode: string
    country: string
  }
  items: {
    product_id: string
    product_name: string
    quantity: number
    price: number
    trader_id: string
    trader_name: string
  }[]
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number
  shipping_cost: number
  payment_intent_id?: string
  notes?: string
  created_at?: string
  updated_at?: string
}

// Get all orders for a specific trader
export async function getTraderOrders(traderId: string): Promise<Order[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .contains('items', [{ trader_id: traderId }])
      .order('created_at', { ascending: false })
    
    if (error) throw error
    
    // Filter orders to only include items from this trader
    const filteredOrders = (data as Order[]).map(order => ({
      ...order,
      items: order.items.filter(item => item.trader_id === traderId)
    })).filter(order => order.items.length > 0)
    
    return filteredOrders
  } catch (error) {
    console.error('Error getting trader orders:', error)
    throw error
  }
}

// Get a single order by ID
export async function getOrder(orderId: string): Promise<Order | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single()
    
    if (error) {
      if (error.code === 'PGRST116') return null // Not found
      throw error
    }
    
    return data as Order
  } catch (error) {
    console.error('Error getting order:', error)
    throw error
  }
}

// Update order status
export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
    
    if (error) throw error
  } catch (error) {
    console.error('Error updating order status:', error)
    throw error
  }
}


