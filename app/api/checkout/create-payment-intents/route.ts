import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getTraderById } from '@/lib/firebase/admin-server'
import { EmailService } from '@/lib/email-service'
import { adminDb } from '@/lib/firebase-admin'
import { collection, addDoc } from 'firebase/firestore'
import { stripeConfig, getStripeApiVersion } from '@/lib/stripe-config'

const stripe = new Stripe(stripeConfig.secretKey || '', {
  apiVersion: getStripeApiVersion()
})

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  vendorId: string
  vendorName: string
}

interface VendorShipping {
  vendorId: string
  vendorName: string
  shippingCost: number
}

// Generate a unique order number
function generateOrderNumber(): string {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 10000)
  return `ORD-${timestamp}-${random.toString().padStart(4, '0')}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const { cart, shippingInfo, billingInfo, orderNotes, customerId } = body

    // Debug information to return
    const debugInfo = {
      hasCart: !!cart,
      hasItems: !!(cart && cart.items),
      itemsLength: cart?.items?.length || 0,
      cartKeys: cart ? Object.keys(cart) : [],
      bodyKeys: Object.keys(body)
    }

    if (!cart || !cart.items || cart.items.length === 0) {
      return NextResponse.json(
        { 
          error: 'Cart is empty or invalid', 
          debug: debugInfo,
          received: body 
        },
        { status: 400 }
      )
    }

    // Group items by vendor
    const vendorGroups: Record<string, { items: CartItem[], shipping: number }> = {}

    try {
      cart.items.forEach((item: CartItem) => {
        if (!vendorGroups[item.vendorId]) {
          vendorGroups[item.vendorId] = {
            items: [],
            shipping: 0
          }
        }
        vendorGroups[item.vendorId].items.push(item)
      })
    } catch (forEachError) {
      return NextResponse.json(
        { 
          error: 'Error processing cart items', 
          forEachError: forEachError instanceof Error ? forEachError.message : String(forEachError),
          debug: debugInfo,
          cartItems: cart.items,
          cartItemsType: typeof cart.items,
          cartItemsIsArray: Array.isArray(cart.items)
        },
        { status: 400 }
      )
    }

    // Add shipping costs (if provided)
    if (cart.vendorShipping && Array.isArray(cart.vendorShipping)) {
      cart.vendorShipping.forEach((shipping: VendorShipping) => {
        if (vendorGroups[shipping.vendorId]) {
          vendorGroups[shipping.vendorId].shipping = shipping.shippingCost
        }
      })
    }

    // Create payment intents for each vendor
    const paymentIntents = []

    for (const [vendorId, vendorData] of Object.entries(vendorGroups)) {
      try {
        // Calculate vendor total
        const itemTotal = vendorData.items.reduce((sum, item) => 
          sum + (item.price * item.quantity), 0
        )
        const vendorTotal = itemTotal + vendorData.shipping

        console.log(`Processing vendor ${vendorId}: total = ${vendorTotal}`)

        // Get vendor's Stripe account ID from Firebase
        const traderData = await getTraderById(vendorId)
        console.log(`Trader data for ${vendorId}:`, traderData ? 'Found' : 'Not found')

        let paymentIntent

        if (traderData?.stripeAccountId) {
          // Create payment intent on the vendor's connected account (Stripe Connect)
          console.log(`Creating Stripe Connect payment intent for ${vendorId}`)
          paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(vendorTotal * 100), // Convert to pence
            currency: 'gbp',
            application_fee_amount: Math.round(vendorTotal * 0.05 * 100), // 5% platform fee
            on_behalf_of: traderData.stripeAccountId,
            transfer_data: {
              destination: traderData.stripeAccountId
            },
            metadata: {
              vendorId,
              vendorName: vendorData.items[0]?.vendorName || 'Unknown',
              orderType: 'multi_vendor'
            }
          }, {
            stripeAccount: traderData.stripeAccountId
          })
        } else {
          // For testing: create a simple payment intent without Stripe Connect
          console.log(`Creating test payment intent for vendor: ${vendorId} (no Stripe Connect)`)
          paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(vendorTotal * 100), // Convert to pence
            currency: 'gbp',
            metadata: {
              vendorId,
              vendorName: vendorData.items[0]?.vendorName || 'Unknown',
              orderType: 'multi_vendor_test'
            }
          })
        }

        console.log(`Payment intent created for ${vendorId}:`, paymentIntent.id)

        paymentIntents.push({
          vendorId,
          vendorName: vendorData.items[0]?.vendorName || 'Unknown',
          amount: vendorTotal,
          paymentIntentId: paymentIntent.id,
          clientSecret: paymentIntent.client_secret,
          items: vendorData.items
        })
      } catch (vendorError) {
        console.error(`Error processing vendor ${vendorId}:`, vendorError)
        // Continue with other vendors instead of failing completely
      }
    }

    if (paymentIntents.length === 0) {
      throw new Error('No payment intents could be created for any vendor')
    }

    // Generate order number
    const orderNumber = generateOrderNumber()

    // Save order to Firebase
    const orderData = {
      orderNumber: orderNumber || 'UNKNOWN',
      customerId: customerId || shippingInfo?.email || 'guest@example.com',
      customerEmail: shippingInfo?.email || 'unknown@example.com',
      isGuestOrder: !customerId,
      traderId: 'multi-vendor', // Special ID for multi-vendor orders
      products: cart.items.map((item: CartItem) => ({
        productId: item.id || 'unknown',
        traderId: item.vendorId || 'unknown',
        name: item.name || 'Unknown Product',
        price: item.price || 0,
        quantity: item.quantity || 1,
        imageUrl: (item as any).imageUrl || ''
      })),
      total: cart.grandTotal || 0,
      status: 'pending',
      paymentStatus: 'pending',
      shippingAddress: {
        name: shippingInfo?.fullName || 'Unknown Customer',
        address: shippingInfo?.address || 'Unknown Address',
        city: shippingInfo?.city || 'Unknown City',
        postcode: shippingInfo?.postcode || 'Unknown',
        country: shippingInfo?.country || 'United Kingdom'
      },
      billingAddress: {
        name: billingInfo?.fullName || shippingInfo?.fullName || 'Unknown Customer',
        address: billingInfo?.address || shippingInfo?.address || 'Unknown Address',
        city: billingInfo?.city || shippingInfo?.city || 'Unknown City',
        postcode: billingInfo?.postcode || shippingInfo?.postcode || 'Unknown',
        country: billingInfo?.country || shippingInfo?.country || 'United Kingdom'
      },
      orderNotes: orderNotes || '',
      paymentIntents: paymentIntents.map(pi => ({
        vendorId: pi.vendorId || 'unknown',
        vendorName: pi.vendorName || 'Unknown Vendor',
        paymentIntentId: pi.paymentIntentId || 'unknown',
        amount: pi.amount || 0
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Remove any undefined values
    const cleanOrderData = JSON.parse(JSON.stringify(orderData, (key, value) => {
      return value === undefined ? null : value
    }))

    console.log('Saving order to Firebase:', JSON.stringify(cleanOrderData, null, 2))

    if (!adminDb) {
      throw new Error('Firebase database not available')
    }

    const orderRef = await addDoc(collection(adminDb, 'orders'), cleanOrderData)
    const order = { id: orderRef.id }

    // Send confirmation email
    if (shippingInfo?.email) {
      try {
        await EmailService.sendOrderConfirmationEmail({
          email: shippingInfo.email,
          fullName: shippingInfo.fullName || 'Customer',
          orderNumber,
          items: cart.items.map((item: CartItem) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          subtotal: cart.total || 0,
          shipping: cart.totalShipping || 0,
          total: cart.grandTotal || 0
        })
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError)
        // Don't fail the entire request if email fails
      }
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      orderId: order.id,
      paymentIntents
    })

  } catch (error: any) {
    console.error('Error creating payment intents:', error)
    console.error('Error stack:', error.stack)
    return NextResponse.json(
      { 
        error: error.message || 'Unknown error occurred',
        details: error.toString(),
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}
