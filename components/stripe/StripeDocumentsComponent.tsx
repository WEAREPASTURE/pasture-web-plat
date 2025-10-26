"use client"

import React, { useEffect, useRef } from 'react'
import { loadStripe } from '@stripe/stripe-js'

interface StripeDocumentsComponentProps {
  accountSession: string
}

export default function StripeDocumentsComponent({ accountSession }: StripeDocumentsComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initializeStripe = async () => {
      try {
        const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
        
        if (!stripe) {
          console.error('Failed to load Stripe')
          return
        }

        // Initialize embedded components
        const embeddedComponent = (stripe as any).embeddedComponent({
          clientSecret: accountSession
        })

        // Mount the documents component
        const documents = embeddedComponent.create('documents')

        if (containerRef.current) {
          documents.mount(containerRef.current)
        }

        // Cleanup function
        return () => {
          try {
            documents.unmount()
          } catch (error) {
            console.error('Error unmounting Stripe component:', error)
          }
        }
      } catch (error) {
        console.error('Error loading Stripe embedded component:', error)
      }
    }

    initializeStripe()
  }, [accountSession])

  return (
    <div ref={containerRef} className="w-full h-full min-h-[200px]">
      {/* Stripe embedded component will mount here */}
    </div>
  )
}




