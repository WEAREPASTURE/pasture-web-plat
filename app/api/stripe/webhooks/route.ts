import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getAllTraders, updateTrader } from '@/lib/supabase/traders'

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    })
  : null

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(request: NextRequest) {
  try {
    if (!stripe || !webhookSecret) {
      return NextResponse.json({ error: 'Stripe not configured' }, { status: 500 })
    }

    const body = await request.text()
    const signature = request.headers.get('stripe-signature')!

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    console.log('Received Stripe webhook:', event.type)

    switch (event.type) {
      case 'account.updated':
        await handleAccountUpdated(event.data.object as Stripe.Account)
        break

      case 'capability.updated':
        await handleCapabilityUpdated(event.data.object as Stripe.Capability)
        break

      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session)
        break

      case 'checkout.session.async_payment_succeeded':
        await handleAsyncPaymentSucceeded(event.data.object as Stripe.Checkout.Session)
        break

      case 'checkout.session.async_payment_failed':
        await handleAsyncPaymentFailed(event.data.object as Stripe.Checkout.Session)
        break

      case 'charge.dispute.created':
        await handleDisputeCreated(event.data.object as Stripe.Dispute)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 })
  }
}

async function handleAccountUpdated(account: Stripe.Account) {
  try {
    // Find trader by Stripe account ID
    const traders = await getAllTraders()
    const trader = traders.find(t => t.stripe_account_id === account.id)
    
    if (!trader || !trader.id) {
      console.log('No trader found with Stripe account ID:', account.id)
      return
    }
    
    // Update trader status based on Stripe account status
    const updates: any = {
      stripe_verification_status: account.details_submitted ? 'verified' : 'pending'
    }

    // Check if account is fully verified
    if (account.charges_enabled && account.payouts_enabled) {
      updates.stripe_verification_status = 'verified'
      updates.status = 'approved'
    }

    await updateTrader(trader.id, updates)
    console.log('Updated trader status for account:', account.id)
  } catch (error) {
    console.error('Error updating trader status:', error)
  }
}

async function handleCapabilityUpdated(capability: Stripe.Capability) {
  try {
    // Find trader by Stripe account ID
    const traders = await getAllTraders()
    const trader = traders.find(t => t.stripe_account_id === capability.account)
    
    if (!trader || !trader.id) {
      console.log('No trader found with Stripe account ID:', capability.account)
      return
    }
    
    // Note: Supabase doesn't support nested updates like Firebase
    // You might need to handle this differently based on your schema
    console.log('Capability updated for account:', capability.account, 'Status:', capability.status)
  } catch (error) {
    console.error('Error updating trader capabilities:', error)
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  try {
    console.log('Checkout session completed:', session.id)
    // Handle successful payment
    // You might want to update order status, send confirmation emails, etc.
  } catch (error) {
    console.error('Error handling checkout session completed:', error)
  }
}

async function handleAsyncPaymentSucceeded(session: Stripe.Checkout.Session) {
  try {
    console.log('Async payment succeeded:', session.id)
    // Handle successful async payment (e.g., bank transfers)
  } catch (error) {
    console.error('Error handling async payment succeeded:', error)
  }
}

async function handleAsyncPaymentFailed(session: Stripe.Checkout.Session) {
  try {
    console.log('Async payment failed:', session.id)
    // Handle failed async payment
  } catch (error) {
    console.error('Error handling async payment failed:', error)
  }
}

async function handleDisputeCreated(dispute: Stripe.Dispute) {
  try {
    console.log('Dispute created:', dispute.id)
    // Handle new dispute
    // You might want to notify the trader and create a support ticket
  } catch (error) {
    console.error('Error handling dispute created:', error)
  }
}
