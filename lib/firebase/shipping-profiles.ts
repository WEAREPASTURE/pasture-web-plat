import { collection, getDocs, query, where, doc, getDoc, setDoc, updateDoc, addDoc, deleteDoc, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface ShippingProfile {
  id?: string
  traderId: string
  name: string
  description?: string
  baseRate: number
  freeShippingThreshold?: number
  weightRates?: Array<{
    minWeight: number
    maxWeight: number
    rate: number
  }>
  zones?: Array<{
    name: string
    countries: string[]
    rate: number
  }>
  processingTime: number // days
  isActive: boolean
  createdAt?: string
  updatedAt?: string
}

// Get shipping profile for a trader
export async function getShippingProfile(traderId: string): Promise<ShippingProfile | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const shippingRef = collection(db, 'shipping_profiles')
    const q = query(shippingRef, where('traderId', '==', traderId))
    
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return null
    }
    
    const doc = querySnapshot.docs[0]
    return {
      id: doc.id,
      ...doc.data()
    } as ShippingProfile
  } catch (error) {
    console.error('Error getting shipping profile:', error)
    throw error
  }
}

// Save shipping profile
export async function saveShippingProfile(profileData: Omit<ShippingProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const shippingRef = collection(db, 'shipping_profiles')
    const docRef = await addDoc(shippingRef, {
      ...profileData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error saving shipping profile:', error)
    throw error
  }
}

// Update shipping profile
export async function updateShippingProfile(profileId: string, profileData: Partial<ShippingProfile>): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const profileRef = doc(db, 'shipping_profiles', profileId)
    await updateDoc(profileRef, {
      ...profileData,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating shipping profile:', error)
    throw error
  }
}

// Get all shipping profiles for a trader
export async function getTraderShippingProfiles(traderId: string): Promise<ShippingProfile[]> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const shippingRef = collection(db, 'shipping_profiles')
    const q = query(
      shippingRef,
      where('traderId', '==', traderId),
      orderBy('createdAt', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    const profiles: ShippingProfile[] = []
    
    querySnapshot.forEach((doc) => {
      profiles.push({
        id: doc.id,
        ...doc.data()
      } as ShippingProfile)
    })
    
    return profiles
  } catch (error) {
    console.error('Error getting trader shipping profiles:', error)
    throw error
  }
}

// Create shipping profile
export async function createShippingProfile(profileData: Omit<ShippingProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const shippingRef = collection(db, 'shipping_profiles')
    const docRef = await addDoc(shippingRef, {
      ...profileData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error creating shipping profile:', error)
    throw error
  }
}

// Delete shipping profile
export async function deleteShippingProfile(profileId: string): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const profileRef = doc(db, 'shipping_profiles', profileId)
    await deleteDoc(profileRef)
  } catch (error) {
    console.error('Error deleting shipping profile:', error)
    throw error
  }
}
