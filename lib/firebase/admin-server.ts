import { adminDb } from '@/lib/firebase-admin'
import { doc, getDoc } from 'firebase/firestore'

export interface Trader {
  id: string
  email: string
  name: string
  businessName?: string
  contactName?: string
  role: 'customer' | 'vendor' | 'admin'
  status: string
  stripeAccountId?: string
  stripeVerificationStatus?: string
  createdAt: string
  lastLogin?: string
}

// Get trader by ID (server-side version)
export async function getTraderById(traderId: string): Promise<Trader | null> {
  try {
    if (!adminDb) {
      throw new Error('Firebase database not available')
    }
    
    const traderRef = doc(adminDb, 'users', traderId)
    const traderDoc = await getDoc(traderRef)
    
    if (!traderDoc.exists()) {
      return null
    }
    
    const data = traderDoc.data()
    return {
      id: traderDoc.id,
      email: data.email || '',
      name: data.name || '',
      businessName: data.businessName || data.business_name,
      contactName: data.contactName || data.contact_name,
      role: data.role || 'vendor',
      status: data.status || 'active',
      stripeAccountId: data.stripeAccountId || data.stripe_account_id,
      stripeVerificationStatus: data.stripeVerificationStatus || data.stripe_verification_status,
      createdAt: data.createdAt || data.created_at || '',
      lastLogin: data.lastLogin || data.last_login
    }
  } catch (error) {
    console.error('Error getting trader by ID:', error)
    throw error
  }
}
