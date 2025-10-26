import { NextResponse } from 'next/server'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { collection, addDoc } from 'firebase/firestore'

export async function POST(request: Request) {
  try {
    const { email, password, fullName } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Create user with Firebase Auth
    if (!auth) {
      throw new Error('Firebase auth not initialized')
    }
    
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Update user profile with display name
    if (fullName) {
      await updateProfile(user, {
        displayName: fullName
      })
    }

    // Create user profile in Firestore
    try {
      if (!db) {
        throw new Error('Firebase database not initialized')
      }
      
      await addDoc(collection(db, 'users'), {
        uid: user.uid,
        email: user.email,
        displayName: fullName || '',
        role: 'customer',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
    } catch (firestoreError) {
      console.error('Error creating user profile:', firestoreError)
      // Don't fail the signup if Firestore fails
    }

    return NextResponse.json({
      success: true,
      user: {
        uid: user.uid,
        email: user.email,
        displayName: fullName || user.displayName
      }
    })

  } catch (error: any) {
    console.error('Signup error:', error)
    
    let errorMessage = 'Account creation failed'
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = 'An account with this email already exists'
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Invalid email address'
    } else if (error.code === 'auth/weak-password') {
      errorMessage = 'Password is too weak'
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    )
  }
}
