import { NextResponse } from 'next/server'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/lib/firebase'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Sign in with Firebase Auth
    if (!auth) {
      throw new Error('Firebase auth not initialized')
    }
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    return NextResponse.json({
      success: true,
      user: {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName
      }
    })

  } catch (error: any) {
    console.error('Login error:', error)
    
    let errorMessage = 'Login failed'
    if (error.code === 'auth/user-not-found') {
      errorMessage = 'No account found with this email address'
    } else if (error.code === 'auth/wrong-password') {
      errorMessage = 'Incorrect password'
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Invalid email address'
    } else if (error.code === 'auth/too-many-requests') {
      errorMessage = 'Too many failed attempts. Please try again later'
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    )
  }
}
