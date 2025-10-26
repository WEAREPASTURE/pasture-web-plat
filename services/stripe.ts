import { EmailTemplate } from "@/types/email"

export const stripeService = {
  async createCheckoutSession(purchaseData: {
    eventId: string;
    tickets: Array<{
      ticketId: string;
      quantity: number;
    }>;
    customerEmail: string;
    customerName: string;
  }) {
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          purchaseData,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to create checkout session")
      }

      const session = await response.json()
      return {
        url: session.url,
        sessionId: session.id,
      }
    } catch (error) {
      console.error("Error creating checkout session:", error)
      throw error
    }
  },

  async createPaymentIntent(amount: number, currency: string = 'gbp') {
    try {
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to create payment intent")
      }

      const paymentIntent = await response.json()
      return paymentIntent
    } catch (error) {
      console.error("Error creating payment intent:", error)
      throw error
    }
  },

  async handleSuccessfulPayment(sessionId: string) {
    try {
      // Update purchase status in database
      // Send confirmation email
      // Update event capacity
      
      console.log(`Payment successful for session: ${sessionId}`)
      return true
    } catch (error) {
      console.error("Error handling successful payment:", error)
      throw error
    }
  },

  async handleFailedPayment(sessionId: string) {
    try {
      // Log failed payment
      // Send failure notification
      
      console.log(`Payment failed for session: ${sessionId}`)
      return true
    } catch (error) {
      console.error("Error handling failed payment:", error)
      throw error
    }
  }
}