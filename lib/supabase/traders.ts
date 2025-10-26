import { createSupabaseClient } from '@/lib/supabase'

export interface TraderSignup {
  id?: string
  first_name: string
  last_name: string
  email: string
  phone: string
  date_of_birth?: string
  address?: string
  postcode?: string
  shop_name: string
  shop_handle: string
  shop_description: string
  product_category: string
  business_type: string
  estimated_monthly_sales: string
  website_url?: string
  status: string
  stripe_account_id?: string
  stripe_verification_status: string
  admin_reviewed: boolean
  created_at?: string
  updated_at?: string
}

// Get all traders
export async function getAllTraders(): Promise<TraderSignup[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('traders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as TraderSignup[]
  } catch (error) {
    console.error('Error getting traders:', error)
    throw error
  }
}

// Get trader by ID
export async function getTraderById(traderId: string): Promise<TraderSignup | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('traders')
      .select('*')
      .eq('id', traderId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null
      throw error
    }

    return data as TraderSignup
  } catch (error) {
    console.error('Error getting trader:', error)
    throw error
  }
}

// Update trader
export async function updateTrader(traderId: string, traderData: Partial<TraderSignup>): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('traders')
      .update(traderData)
      .eq('id', traderId)

    if (error) throw error
  } catch (error) {
    console.error('Error updating trader:', error)
    throw error
  }
}
