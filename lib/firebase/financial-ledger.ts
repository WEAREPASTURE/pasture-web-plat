import { collection, getDocs, addDoc, updateDoc, doc, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface FinancialTransaction {
  id: string
  transactionId: string
  traderId: string
  type: 'gross_payment' | 'fee_deduction' | 'payout_request' | 'payout_processed' | 'shipping_label' | 'refund' | 'adjustment'
  description: string
  orderId?: string
  amount: number
  balance: number
  createdAt: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled'
  reference?: string
  metadata?: {
    orderNumber?: string
    customerEmail?: string
    stripeTransactionId?: string
    bankAccount?: string
  }
}

// Generate unique transaction ID
export function generateTransactionId(): string {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `TXN-${timestamp}-${random}`
}

// Create a new financial transaction
export async function createFinancialTransaction(
  traderId: string,
  type: FinancialTransaction['type'],
  description: string,
  amount: number,
  orderId?: string,
  reference?: string,
  metadata?: FinancialTransaction['metadata']
): Promise<string | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    // Get current balance
    const currentBalance = await getCurrentTraderBalance(traderId)
    const newBalance = currentBalance + amount

    const transactionData = {
      transactionId: generateTransactionId(),
      traderId,
      type,
      description,
      orderId,
      amount,
      balance: newBalance,
      createdAt: new Date().toISOString(),
      status: 'completed',
      reference,
      metadata
    }

    const docRef = await addDoc(collection(db, 'financialTransactions'), transactionData)
    return docRef.id
  } catch (error) {
    console.error('Error creating financial transaction:', error)
    throw error
  }
}

// Get trader's financial transactions
export async function getTraderFinancialTransactions(traderId: string): Promise<FinancialTransaction[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const transactionsRef = collection(db, 'financialTransactions')
    const q = query(
      transactionsRef,
      where('traderId', '==', traderId),
      orderBy('createdAt', 'desc'),
      limit(100)
    )
    
    const querySnapshot = await getDocs(q)
    const transactions: FinancialTransaction[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      transactions.push({
        id: doc.id,
        transactionId: data.transactionId || '',
        traderId: data.traderId || '',
        type: data.type || 'adjustment',
        description: data.description || '',
        orderId: data.orderId,
        amount: data.amount || 0,
        balance: data.balance || 0,
        createdAt: data.createdAt || '',
        status: data.status || 'completed',
        reference: data.reference,
        metadata: data.metadata
      })
    })
    
    return transactions
  } catch (error) {
    console.error('Error getting trader financial transactions:', error)
    return []
  }
}

// Get current trader balance
export async function getCurrentTraderBalance(traderId: string): Promise<number> {
  try {
    if (!db) {
      return 0
    }

    const transactionsRef = collection(db, 'financialTransactions')
    const q = query(
      transactionsRef,
      where('traderId', '==', traderId),
      orderBy('createdAt', 'desc'),
      limit(1)
    )
    
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return 0
    }
    
    const latestTransaction = querySnapshot.docs[0].data()
    return latestTransaction.balance || 0
  } catch (error) {
    console.error('Error getting current trader balance:', error)
    return 0
  }
}

// Record gross payment for an order
export async function recordGrossPayment(
  traderId: string,
  orderId: string,
  amount: number,
  orderNumber: string,
  customerEmail: string,
  stripeTransactionId: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'gross_payment',
    `Gross payment for order #${orderNumber}`,
    amount,
    orderId,
    stripeTransactionId,
    {
      orderNumber,
      customerEmail,
      stripeTransactionId
    }
  )
}

// Record platform fee deduction
export async function recordFeeDeduction(
  traderId: string,
  orderId: string,
  feeAmount: number,
  orderNumber: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'fee_deduction',
    `Platform fee (4.5%) for order #${orderNumber}`,
    -feeAmount, // Negative amount for deduction
    orderId,
    `FEE-${orderId}`,
    {
      orderNumber
    }
  )
}

// Record payout request
export async function recordPayoutRequest(
  traderId: string,
  amount: number,
  bankAccount: string
): Promise<string | null> {
  return await createFinancialTransaction(
    traderId,
    'payout_request',
    `Payout request to bank account ending ${bankAccount.slice(-4)}`,
    -amount, // Negative amount for payout
    undefined,
    `PAYOUT-${Date.now()}`,
    {
      bankAccount
    }
  )
}

// Record payout processed
export async function recordPayoutProcessed(
  traderId: string,
  amount: number,
  stripePayoutId: string,
  bankAccount: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'payout_processed',
    `Payout processed to bank account ending ${bankAccount.slice(-4)}`,
    0, // No balance change, just status update
    undefined,
    stripePayoutId,
    {
      bankAccount,
      stripeTransactionId: stripePayoutId
    }
  )
}

// Record shipping label purchase
export async function recordShippingLabel(
  traderId: string,
  amount: number,
  labelId: string,
  carrier: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'shipping_label',
    `Shipping label purchased (${carrier})`,
    -amount, // Negative amount for purchase
    undefined,
    labelId,
    {
      stripeTransactionId: labelId
    }
  )
}

// Record refund
export async function recordRefund(
  traderId: string,
  orderId: string,
  amount: number,
  orderNumber: string,
  reason: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'refund',
    `Refund for order #${orderNumber} - ${reason}`,
    -amount, // Negative amount for refund
    orderId,
    `REFUND-${orderId}`,
    {
      orderNumber
    }
  )
}

// Record manual adjustment
export async function recordAdjustment(
  traderId: string,
  amount: number,
  description: string,
  reason: string
): Promise<void> {
  await createFinancialTransaction(
    traderId,
    'adjustment',
    `Manual adjustment: ${description}`,
    amount,
    undefined,
    `ADJ-${Date.now()}`,
    {
      customerEmail: reason
    }
  )
}

