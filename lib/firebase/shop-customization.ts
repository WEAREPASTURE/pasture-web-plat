import { collection, getDocs, query, where, doc, getDoc, setDoc, updateDoc, addDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface ShopCustomization {
  id?: string
  traderId: string
  layout: 'grid' | 'masonry' | 'list'
  density: 'compact' | 'comfortable' | 'roomy'
  fontPairing: 'system' | 'poppins' | 'inter' | 'lato'
  fontSize: number
  buttonShape: 'square' | 'rounded' | 'pill'
  buttonShadow: boolean
  imageRounding: 'square' | 'slight' | 'circle'
  darkMode: 'auto' | 'light' | 'dark'
  animationSpeed: 'off' | 'fast' | 'normal'
  blocks: any[] // CustomizationBlock[]
  customCSS?: string
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
  updatedAt: Date
  isPublished: boolean
  createdAt?: string
}

// Load shop customization
export async function loadShopCustomization(traderId: string): Promise<ShopCustomization | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const customizationRef = collection(db, 'shop_customizations')
    const q = query(customizationRef, where('traderId', '==', traderId))
    
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return null
    }
    
    const doc = querySnapshot.docs[0]
    return {
      id: doc.id,
      ...doc.data()
    } as ShopCustomization
  } catch (error) {
    console.error('Error loading shop customization:', error)
    throw error
  }
}

// Save shop customization
export async function saveShopCustomization(customizationData: Omit<ShopCustomization, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const customizationRef = collection(db, 'shop_customizations')
    const docRef = await addDoc(customizationRef, {
      ...customizationData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error saving shop customization:', error)
    throw error
  }
}

// Publish shop customization
export async function publishShopCustomization(traderId: string): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const customizationRef = collection(db, 'shop_customizations')
    const q = query(customizationRef, where('traderId', '==', traderId))
    
    const querySnapshot = await getDocs(q)
    
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0]
      await updateDoc(doc.ref, {
        isPublished: true,
        updatedAt: new Date().toISOString()
      })
    }
  } catch (error) {
    console.error('Error publishing shop customization:', error)
    throw error
  }
}
