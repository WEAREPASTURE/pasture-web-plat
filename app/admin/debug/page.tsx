"use client"

import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { db } from '@/lib/firebase'
import { doc, setDoc } from 'firebase/firestore'

export default function AdminDebugPage() {
  const { user, profile, loading } = useAuth()
  const [debugInfo, setDebugInfo] = React.useState<any>(null)

  const createTestAdmin = async () => {
    try {
      if (!user?.uid) {
        setDebugInfo({ error: 'No user ID available' })
        return
      }
      
      if (!db) {
        setDebugInfo({ error: 'Firebase database not available' })
        return
      }
      
      // Create a test admin profile in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: 'admin',
        name: 'Test Admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }, { merge: true })

      console.log('Admin profile created in Firestore')
      setDebugInfo({ success: 'Admin profile created in Firestore' })
      // Refresh the page to reload auth
      window.location.reload()
    } catch (error) {
      console.error('Error:', error)
      setDebugInfo({ error: error instanceof Error ? error.message : 'Unknown error' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Debug Page</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
          <div className="space-y-2">
            <p><strong>Loading:</strong> {loading ? 'Yes' : 'No'}</p>
            <p><strong>User:</strong> {user ? user.email : 'Not logged in'}</p>
            <p><strong>Profile:</strong> {profile ? JSON.stringify(profile, null, 2) : 'No profile'}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Debug Actions</h2>
          <div className="space-y-4">
            <button
              onClick={createTestAdmin}
              disabled={!user}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
            >
              Create Test Admin Profile
            </button>
            
            <button
              onClick={() => window.location.reload()}
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
            >
              Reload Page
            </button>
          </div>
        </div>

        {debugInfo && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Debug Info</h2>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
