"use client"

import React from 'react'

export default function AdminTestPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Test Page</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">This is a test page</h2>
          <p className="text-gray-600 mb-4">
            If you can see this page, the basic routing is working.
          </p>
          <div className="space-y-2">
            <p><strong>Current Time:</strong> {new Date().toLocaleString()}</p>
            <p><strong>User Agent:</strong> {typeof window !== 'undefined' ? window.navigator.userAgent : 'Server'}</p>
            <p><strong>Environment:</strong> {process.env.NODE_ENV}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

