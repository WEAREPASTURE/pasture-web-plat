import { createSupabaseClient } from '@/lib/supabase'

export interface Subscriber {
  id: string
  email: string
  subscribed_at: string
  status: string
  source: string
}

// Get all subscribers
export async function getAllSubscribers(): Promise<Subscriber[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('coming_soon_subscribers')
      .select('*')
      .order('subscribed_at', { ascending: false })

    if (error) throw error
    return data as Subscriber[]
  } catch (error) {
    console.error('Error getting subscribers:', error)
    throw error
  }
}


