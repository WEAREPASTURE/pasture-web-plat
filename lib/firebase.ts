"use client"

import { initializeApp, getApps, FirebaseApp } from "firebase/app"
import { getAuth, Auth } from "firebase/auth"
import { getFirestore, Firestore } from "firebase/firestore"
import { getStorage, FirebaseStorage } from "firebase/storage"

// Firebase configuration for Pasture Marketplace
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDW2HznD1a6hF9jgPAR2wBwLv2eqQ9ec2s",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "pasture-marketplace1.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "pasture-marketplace1",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "pasture-marketplace1.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "996698094715",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:996698094715:web:e49f24b70551e6149d36de",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-PZ74M6Q6L4"
}

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let storage: FirebaseStorage | null = null

// Initialize Firebase only on the client side
if (typeof window !== "undefined") {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0]
  auth = getAuth(app)
  db = getFirestore(app)
  storage = getStorage(app)
}

// Getter functions for Firebase services
export const getFirebaseAuth = () => {
  if (typeof window === "undefined") {
    throw new Error("Firebase Auth is not available on the server side")
  }
  return auth
}

export const getFirebaseDb = () => {
  if (typeof window === "undefined") {
    throw new Error("Firestore is not available on the server side")
  }
  return db
}

export const getFirebaseStorage = () => {
  if (typeof window === "undefined") {
    throw new Error("Firebase Storage is not available on the server side")
  }
  return storage
}

export { app, auth, db, storage, firebaseConfig }

