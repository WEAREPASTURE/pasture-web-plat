import { createSupabaseClient } from '@/lib/supabase'
import { ShopCustomization } from '@/lib/shop-customization/types'

export interface ShopCustomizationRow {
  trader_id: string
  customization_data: ShopCustomization
  published?: boolean
  published_at?: string
  created_at?: string
  updated_at?: string
}

// Save shop customization to Supabase
export async function saveShopCustomization(traderId: string, customization: ShopCustomization): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('shop_customizations')
      .upsert({
        trader_id: traderId,
        customization_data: customization,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'trader_id'
      })

    if (error) throw error
  } catch (error) {
    console.error('Error saving shop customization:', error)
    throw error
  }
}

// Load shop customization from Supabase
export async function loadShopCustomization(traderId: string): Promise<ShopCustomization | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('shop_customizations')
      .select('customization_data')
      .eq('trader_id', traderId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null // Not found
      throw error
    }

    return data?.customization_data || null
  } catch (error) {
    console.error('Error loading shop customization:', error)
    throw error
  }
}

// Publish shop customization (mark as published)
export async function publishShopCustomization(traderId: string, customization: ShopCustomization): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('shop_customizations')
      .upsert({
        trader_id: traderId,
        customization_data: customization,
        published: true,
        published_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'trader_id'
      })

    if (error) throw error
  } catch (error) {
    console.error('Error publishing shop customization:', error)
    throw error
  }
}

// Get published shop customization for a trader
export async function getPublishedShopCustomization(traderId: string): Promise<ShopCustomization | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('shop_customizations')
      .select('customization_data')
      .eq('trader_id', traderId)
      .eq('published', true)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null // Not found
      throw error
    }

    return data?.customization_data || null
  } catch (error) {
    console.error('Error getting published shop customization:', error)
    throw error
  }
}


