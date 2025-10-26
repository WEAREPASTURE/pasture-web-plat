import { getFirebaseDb } from '@/lib/firebase'
import { doc, getDoc, setDoc, serverTimestamp, collection, query, where, getDocs } from 'firebase/firestore'
import { ShopCustomization } from './types'

export class ShopCustomizationService {
  /**
   * Get customization for a shop by handle
   */
  static async getCustomization(shopHandle: string): Promise<ShopCustomization | null> {
    try {
      const db = getFirebaseDb()
      if (!db) {
        console.error('Firebase not initialized')
        return null
      }

      const shopRef = doc(db, 'shops', shopHandle)
      const shopSnap = await getDoc(shopRef)

      if (!shopSnap.exists()) {
        console.log('No shop found for handle:', shopHandle)
        return null
      }

      const shopData = shopSnap.data()
      return shopData.customization as ShopCustomization
    } catch (error) {
      console.error('Error getting customization:', error)
      return null
    }
  }

  /**
   * Save customization for a shop
   */
  static async saveCustomization(
    shopHandle: string,
    customization: ShopCustomization,
    userId: string
  ): Promise<boolean> {
    try {
      const db = getFirebaseDb()
      if (!db) {
        console.error('Firebase not initialized')
        return false
      }

      const shopRef = doc(db, 'shops', shopHandle)
      
      // Update or create shop document
      await setDoc(
        shopRef,
        {
          customization: {
            ...customization,
            updatedAt: serverTimestamp()
          },
          updatedBy: userId,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      )

      return true
    } catch (error) {
      console.error('Error saving customization:', error)
      return false
    }
  }

  /**
   * Get all shops by owner
   */
  static async getShopsByOwner(userId: string) {
    try {
      const db = getFirebaseDb()
      if (!db) {
        console.error('Firebase not initialized')
        return []
      }

      const shopsRef = collection(db, 'shops')
      const q = query(shopsRef, where('ownerId', '==', userId))
      const snapshot = await getDocs(q)

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
    } catch (error) {
      console.error('Error getting shops by owner:', error)
      return []
    }
  }

  /**
   * Publish customization (move draft to live)
   */
  static async publishCustomization(shopHandle: string, customization: ShopCustomization, userId: string): Promise<boolean> {
    try {
      const db = getFirebaseDb()
      if (!db) {
        console.error('Firebase not initialized')
        return false
      }

      const shopRef = doc(db, 'shops', shopHandle)
      
      await setDoc(
        shopRef,
        {
          published: true,
          publishedCustomization: {
            ...customization,
            updatedAt: serverTimestamp()
          },
          publishedAt: serverTimestamp(),
          publishedBy: userId
        },
        { merge: true }
      )

      return true
    } catch (error) {
      console.error('Error publishing customization:', error)
      return false
    }
  }

  /**
   * Get published customization for display
   */
  static async getPublishedCustomization(shopHandle: string): Promise<ShopCustomization | null> {
    try {
      const db = getFirebaseDb()
      if (!db) {
        console.error('Firebase not initialized')
        return null
      }

      const shopRef = doc(db, 'shops', shopHandle)
      const shopSnap = await getDoc(shopRef)

      if (!shopSnap.exists()) {
        return null
      }

      const shopData = shopSnap.data()
      
      // Return published customization if available, otherwise draft
      return (shopData.publishedCustomization || shopData.customization) as ShopCustomization
    } catch (error) {
      console.error('Error getting published customization:', error)
      return null
    }
  }
}


