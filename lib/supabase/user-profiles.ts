import { createSupabaseClient } from '@/lib/supabase'

export interface AdminUserProfile {
  id?: string
  uid?: string
  email: string
  display_name?: string
  role: string
  created_at: string
  last_login?: string
  business_name?: string
  contact_name?: string
  stripe_account_id?: string
  stripe_verification_status?: string
}

// Get all user profiles (admin only)
export async function getAllUserProfiles(): Promise<AdminUserProfile[]> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as AdminUserProfile[]
  } catch (error) {
    console.error('Error getting user profiles:', error)
    throw error
  }
}

// Get user profile by ID
export async function getUserProfileById(userId: string): Promise<AdminUserProfile | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null
      throw error
    }

    return data as AdminUserProfile
  } catch (error) {
    console.error('Error getting user profile:', error)
    throw error
  }
}

// Get user profile by email
export async function getUserProfile(email: string): Promise<AdminUserProfile | null> {
  try {
    const supabase = createSupabaseClient()
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('email', email)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null
      throw error
    }

    return data as AdminUserProfile
  } catch (error) {
    console.error('Error getting user profile:', error)
    throw error
  }
}

// Update user role
export async function updateUserRole(userId: string, role: string): Promise<void> {
  try {
    const supabase = createSupabaseClient()
    const { error } = await supabase
      .from('user_profiles')
      .update({ role })
      .eq('id', userId)

    if (error) throw error
  } catch (error) {
    console.error('Error updating user role:', error)
    throw error
  }
}
