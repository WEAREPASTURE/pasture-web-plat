"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'

interface User {
  uid: string
  email: string
  displayName?: string
}

interface UserProfile {
  uid: string
  email: string
  role: 'admin' | 'vendor' | 'customer'
  name: string
  businessName?: string
  contactName?: string
  stripeAccountId?: string
  payoutHold?: boolean
  payoutHoldReason?: string
}

interface AuthContextType {
  user: User | null
  profile: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  authError: Error | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState<Error | null>(null)

  // Load user profile from Firestore
  const loadUserProfile = useCallback(async (firebaseUser: FirebaseUser) => {
    try {
      if (!db) {
        throw new Error('Firebase database not available')
      }
      
      const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
      
      if (userDoc.exists()) {
        const userData = userDoc.data()
        const profile: UserProfile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          role: userData.role || 'customer',
          name: userData.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          businessName: userData.businessName,
          contactName: userData.contactName,
          stripeAccountId: userData.stripeAccountId,
          payoutHold: userData.payoutHold || false,
          payoutHoldReason: userData.payoutHoldReason
        }
        setProfile(profile)
        console.log('Profile loaded:', profile.role)
      } else {
        // Create default profile if none exists
        const defaultProfile: UserProfile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          role: 'customer',
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          businessName: undefined,
          contactName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          stripeAccountId: undefined
        }
        setProfile(defaultProfile)
        console.log('Default profile created:', defaultProfile.role)
        
        // Save default profile to Firestore
        await setDoc(doc(db, 'users', firebaseUser.uid), {
          role: 'customer',
          name: defaultProfile.name,
          email: firebaseUser.email,
          createdAt: new Date().toISOString()
        })
      }
    } catch (error) {
      console.error('Error loading user profile:', error)
      // Create default profile on error
      const defaultProfile: UserProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        role: 'customer',
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        businessName: undefined,
        contactName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        stripeAccountId: undefined
      }
      setProfile(defaultProfile)
    }
  }, [])

  // Initialize authentication
  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return
    }
    
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Firebase auth state changed:', firebaseUser?.email)
      
      if (firebaseUser) {
        const user: User = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || undefined
        }
        setUser(user)
        setAuthError(null)
        await loadUserProfile(firebaseUser)
      } else {
        setUser(null)
        setProfile(null)
        setAuthError(null)
      }
      
      setLoading(false)
    })

    return () => unsubscribe()
  }, [loadUserProfile])

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true)
      setAuthError(null)
      
      if (!auth) {
        throw new Error('Firebase auth not available')
      }
      
      await signInWithEmailAndPassword(auth, email, password)
      console.log('Firebase sign in successful:', email)
      // The auth state change listener will handle the rest
    } catch (error: any) {
      console.error('Firebase sign in error:', error)
      setAuthError(error)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const signOut = useCallback(async () => {
    try {
      console.log('Firebase signing out...')
      
      // Clear local state immediately
      setUser(null)
      setProfile(null)
      setAuthError(null)
      
      // Sign out from Firebase
      if (auth) {
        await firebaseSignOut(auth)
      }
      
      console.log('Firebase sign out complete')
    } catch (error) {
      console.error('Firebase sign out error:', error)
    }
  }, [])

  const refreshProfile = useCallback(async () => {
    if (!user || !db) return
    
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      
      if (userDoc.exists()) {
        const userData = userDoc.data()
        const newProfile: UserProfile = {
          uid: user.uid,
          email: user.email,
          role: userData.role || 'customer',
          name: userData.name || user.displayName || user.email.split('@')[0] || 'User',
          businessName: userData.businessName,
          contactName: userData.contactName,
          stripeAccountId: userData.stripeAccountId
        }
        setProfile(newProfile)
        console.log('Profile refreshed:', newProfile.role)
      }
    } catch (error) {
      console.error('Error refreshing profile:', error)
    }
  }, [user])

  return (
    <AuthContext.Provider value={{ 
      user, 
      profile, 
      loading, 
      signIn, 
      signOut, 
      refreshProfile,
      authError 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}