import { initializeApp, getApps, FirebaseApp } from "firebase/app"
import { getFirestore, Firestore } from "firebase/firestore"

// Firebase configuration for server-side use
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
let db: Firestore | null = null

// Initialize Firebase for server-side use
if (!getApps().length) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}

if (app) {
  db = getFirestore(app)
}

// Getter function for server-side Firestore
export const getFirebaseDb = () => {
  if (!db) {
    throw new Error("Firestore is not available")
  }
  return db
}

export { app, db, firebaseConfig }




