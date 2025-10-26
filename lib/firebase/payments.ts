import { collection, getDocs, addDoc, updateDoc, doc, getDoc, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface Payment {
  id: string
  traderId: string
  amount: number
  status: 'pending' | 'processing' | 'completed' | 'failed'
  type: 'payout' | 'refund' | 'fee'
  description: string
  createdAt: string
  processedAt?: string
  reference?: string
  bankAccount?: string
  stripePayoutId?: string
}

export interface PayoutRequest {
  id: string
  traderId: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  requestedAt: string
  processedAt?: string
  reason?: string
  bankAccount?: string
  stripePayoutId?: string
}

export interface TraderBalance {
  traderId: string
  availableBalance: number
  pendingBalance: number
  totalEarned: number
  lastUpdated: string
}

// Get trader's payment history
export async function getTraderPayments(traderId: string): Promise<Payment[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const paymentsRef = collection(db, 'payments')
    const q = query(
      paymentsRef,
      where('traderId', '==', traderId),
      orderBy('createdAt', 'desc'),
      limit(50)
    )
    
    const querySnapshot = await getDocs(q)
    const payments: Payment[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      payments.push({
        id: doc.id,
        traderId: data.traderId || '',
        amount: data.amount || 0,
        status: data.status || 'pending',
        type: data.type || 'payout',
        description: data.description || '',
        createdAt: data.createdAt || '',
        processedAt: data.processedAt,
        reference: data.reference,
        bankAccount: data.bankAccount,
        stripePayoutId: data.stripePayoutId
      })
    })
    
    return payments
  } catch (error) {
    console.error('Error getting trader payments:', error)
    return []
  }
}

// Get trader's payout requests
export async function getTraderPayoutRequests(traderId: string): Promise<PayoutRequest[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const requestsRef = collection(db, 'payoutRequests')
    const q = query(
      requestsRef,
      where('traderId', '==', traderId),
      orderBy('requestedAt', 'desc'),
      limit(20)
    )
    
    const querySnapshot = await getDocs(q)
    const requests: PayoutRequest[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      requests.push({
        id: doc.id,
        traderId: data.traderId || '',
        amount: data.amount || 0,
        status: data.status || 'pending',
        requestedAt: data.requestedAt || '',
        processedAt: data.processedAt,
        reason: data.reason,
        bankAccount: data.bankAccount,
        stripePayoutId: data.stripePayoutId
      })
    })
    
    return requests
  } catch (error) {
    console.error('Error getting trader payout requests:', error)
    return []
  }
}

// Create a new payout request
export async function createPayoutRequest(
  traderId: string, 
  amount: number, 
  bankAccount?: string
): Promise<string | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    const requestData = {
      traderId,
      amount,
      status: 'pending',
      requestedAt: new Date().toISOString(),
      bankAccount: bankAccount || '',
      createdAt: new Date().toISOString()
    }

    const docRef = await addDoc(collection(db, 'payoutRequests'), requestData)
    return docRef.id
  } catch (error) {
    console.error('Error creating payout request:', error)
    throw error
  }
}

// Update payout request status
export async function updatePayoutRequestStatus(
  requestId: string, 
  status: 'approved' | 'rejected' | 'processing',
  reason?: string,
  stripePayoutId?: string
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    const updateData: any = {
      status,
      updatedAt: new Date().toISOString()
    }

    if (status === 'approved' || status === 'processing') {
      updateData.processedAt = new Date().toISOString()
    }

    if (reason) {
      updateData.reason = reason
    }

    if (stripePayoutId) {
      updateData.stripePayoutId = stripePayoutId
    }

    await updateDoc(doc(db, 'payoutRequests', requestId), updateData)
  } catch (error) {
    console.error('Error updating payout request status:', error)
    throw error
  }
}

// Get trader balance
export async function getTraderBalance(traderId: string): Promise<TraderBalance | null> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return null
    }

    const balanceDoc = await getDoc(doc(db, 'traderBalances', traderId))
    
    if (balanceDoc.exists()) {
      const data = balanceDoc.data()
      return {
        traderId,
        availableBalance: data.availableBalance || 0,
        pendingBalance: data.pendingBalance || 0,
        totalEarned: data.totalEarned || 0,
        lastUpdated: data.lastUpdated || new Date().toISOString()
      }
    }

    // Return default balance if no document exists
    return {
      traderId,
      availableBalance: 0,
      pendingBalance: 0,
      totalEarned: 0,
      lastUpdated: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error getting trader balance:', error)
    return null
  }
}

// Update trader balance
export async function updateTraderBalance(
  traderId: string,
  availableBalance: number,
  pendingBalance: number,
  totalEarned: number
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    const balanceData = {
      traderId,
      availableBalance,
      pendingBalance,
      totalEarned,
      lastUpdated: new Date().toISOString()
    }

    await updateDoc(doc(db, 'traderBalances', traderId), balanceData)
  } catch (error) {
    console.error('Error updating trader balance:', error)
    throw error
  }
}
