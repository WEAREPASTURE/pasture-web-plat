import { createSupabaseClient } from '@/lib/supabase'

export interface ShippingProfile {
  id?: string
  trader_id: string
  name: string
  base_cost: number
  cost_per_item: number
  free_shipping_threshold?: number | null
  estimated_days: number
  regions: string[]
  created_at?: string
  updated_at?: string
}

// Create a new shipping profile
export async function createShippingProfile(profileData: Omit<ShippingProfile, 'id' | 'created_at' | 'updated_at'>): Promise<string> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('shipping_profiles')
      .insert(profileData)
      .select('id')
      .single()

    if (error) throw error
    return data.id
  } catch (error) {
    console.error('Error creating shipping profile:', error)
    throw error
  }
}

// Get all shipping profiles for a specific trader
export async function getTraderShippingProfiles(traderId: string): Promise<ShippingProfile[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('shipping_profiles')
      .select('*')
      .eq('trader_id', traderId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as ShippingProfile[]
  } catch (error) {
    console.error('Error getting shipping profiles:', error)
    throw error
  }
}

// Get a single shipping profile by ID
export async function getShippingProfile(profileId: string): Promise<ShippingProfile | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('shipping_profiles')
      .select('*')
      .eq('id', profileId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null // Not found
      throw error
    }

    return data as ShippingProfile
  } catch (error) {
    console.error('Error getting shipping profile:', error)
    throw error
  }
}

// Update a shipping profile
export async function updateShippingProfile(profileId: string, profileData: Partial<ShippingProfile>): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('shipping_profiles')
      .update(profileData)
      .eq('id', profileId)

    if (error) throw error
  } catch (error) {
    console.error('Error updating shipping profile:', error)
    throw error
  }
}

// Delete a shipping profile
export async function deleteShippingProfile(profileId: string): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('shipping_profiles')
      .delete()
      .eq('id', profileId)

    if (error) throw error
  } catch (error) {
    console.error('Error deleting shipping profile:', error)
    throw error
  }
}


