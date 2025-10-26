import { collection, getDocs, addDoc, updateDoc, doc, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface Cardholder {
  id: string
  traderId: string
  email: string
  name: string
  status: 'active' | 'inactive' | 'blocked' | 'pending'
  createdAt: string
  spendingLimit: number
  monthlySpend: number
  totalSpend: number
  balance: number
  lastActivity?: string
  stripeCardholderId?: string
}

export interface Card {
  id: string
  cardholderId: string
  traderId: string
  last4: string
  brand: 'visa' | 'mastercard'
  type: 'virtual' | 'physical'
  status: 'active' | 'inactive' | 'blocked' | 'cancelled'
  createdAt: string
  expiryMonth: number
  expiryYear: number
  stripeCardId?: string
}

export interface CardApplication {
  id: string
  traderId: string
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  submittedAt: string
  approvedAt?: string
  rejectedAt?: string
  rejectionReason?: string
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    phoneNumber: string
    address: {
      line1: string
      line2?: string
      city: string
      state: string
      postalCode: string
      country: string
    }
  }
  businessInfo: {
    businessName: string
    businessType: string
    taxId?: string
    website?: string
  }
  financialInfo: {
    annualRevenue: string
    monthlySpend: string
    bankAccount: string
  }
}

export interface CardTransaction {
  id: string
  cardId: string
  traderId: string
  amount: number
  merchant: string
  category: string
  status: 'pending' | 'completed' | 'declined' | 'disputed'
  createdAt: string
  location?: string
  riskScore?: number
  stripeTransactionId?: string
}

// Create card application
export async function createCardApplication(
  traderId: string,
  applicationData: Omit<CardApplication, 'id' | 'traderId' | 'status' | 'submittedAt'>
): Promise<string | null> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    const application: CardApplication = {
      id: '', // Will be set by Firestore
      traderId,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      ...applicationData
    }

    const docRef = await addDoc(collection(db, 'cardApplications'), application)
    return docRef.id
  } catch (error) {
    console.error('Error creating card application:', error)
    throw error
  }
}

// Get card applications for admin
export async function getCardApplications(): Promise<CardApplication[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const applicationsRef = collection(db, 'cardApplications')
    const q = query(applicationsRef, orderBy('submittedAt', 'desc'), limit(50))
    
    const querySnapshot = await getDocs(q)
    const applications: CardApplication[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      applications.push({
        id: doc.id,
        traderId: data.traderId || '',
        status: data.status || 'pending',
        submittedAt: data.submittedAt || '',
        approvedAt: data.approvedAt,
        rejectedAt: data.rejectedAt,
        rejectionReason: data.rejectionReason,
        personalInfo: data.personalInfo || {},
        businessInfo: data.businessInfo || {},
        financialInfo: data.financialInfo || {}
      })
    })
    
    return applications
  } catch (error) {
    console.error('Error getting card applications:', error)
    return []
  }
}

// Approve card application
export async function approveCardApplication(
  applicationId: string,
  stripeCardholderId: string
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    await updateDoc(doc(db, 'cardApplications', applicationId), {
      status: 'approved',
      approvedAt: new Date().toISOString(),
      stripeCardholderId
    })
  } catch (error) {
    console.error('Error approving card application:', error)
    throw error
  }
}

// Reject card application
export async function rejectCardApplication(
  applicationId: string,
  reason: string
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    await updateDoc(doc(db, 'cardApplications', applicationId), {
      status: 'rejected',
      rejectedAt: new Date().toISOString(),
      rejectionReason: reason
    })
  } catch (error) {
    console.error('Error rejecting card application:', error)
    throw error
  }
}

// Get cardholder by trader ID
export async function getCardholderByTraderId(traderId: string): Promise<Cardholder | null> {
  try {
    if (!db) {
      return null
    }

    const cardholdersRef = collection(db, 'cardholders')
    const q = query(cardholdersRef, where('traderId', '==', traderId), limit(1))
    
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return null
    }
    
    const doc = querySnapshot.docs[0]
    const data = doc.data()
    
    return {
      id: doc.id,
      traderId: data.traderId || '',
      email: data.email || '',
      name: data.name || '',
      status: data.status || 'pending',
      createdAt: data.createdAt || '',
      spendingLimit: data.spendingLimit || 0,
      monthlySpend: data.monthlySpend || 0,
      totalSpend: data.totalSpend || 0,
      balance: data.balance || 0,
      lastActivity: data.lastActivity,
      stripeCardholderId: data.stripeCardholderId
    }
  } catch (error) {
    console.error('Error getting cardholder by trader ID:', error)
    return null
  }
}

// Get cards for a trader
export async function getTraderCards(traderId: string): Promise<Card[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const cardsRef = collection(db, 'cards')
    const q = query(cardsRef, where('traderId', '==', traderId), orderBy('createdAt', 'desc'))
    
    const querySnapshot = await getDocs(q)
    const cards: Card[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      cards.push({
        id: doc.id,
        cardholderId: data.cardholderId || '',
        traderId: data.traderId || '',
        last4: data.last4 || '',
        brand: data.brand || 'visa',
        type: data.type || 'virtual',
        status: data.status || 'active',
        createdAt: data.createdAt || '',
        expiryMonth: data.expiryMonth || 0,
        expiryYear: data.expiryYear || 0,
        stripeCardId: data.stripeCardId
      })
    })
    
    return cards
  } catch (error) {
    console.error('Error getting trader cards:', error)
    return []
  }
}

// Get card transactions
export async function getCardTransactions(cardId: string): Promise<CardTransaction[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }

    const transactionsRef = collection(db, 'cardTransactions')
    const q = query(
      transactionsRef,
      where('cardId', '==', cardId),
      orderBy('createdAt', 'desc'),
      limit(50)
    )
    
    const querySnapshot = await getDocs(q)
    const transactions: CardTransaction[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      transactions.push({
        id: doc.id,
        cardId: data.cardId || '',
        traderId: data.traderId || '',
        amount: data.amount || 0,
        merchant: data.merchant || '',
        category: data.category || '',
        status: data.status || 'pending',
        createdAt: data.createdAt || '',
        location: data.location,
        riskScore: data.riskScore,
        stripeTransactionId: data.stripeTransactionId
      })
    })
    
    return transactions
  } catch (error) {
    console.error('Error getting card transactions:', error)
    return []
  }
}

// Update cardholder status
export async function updateCardholderStatus(
  cardholderId: string,
  status: 'active' | 'inactive' | 'blocked'
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    await updateDoc(doc(db, 'cardholders', cardholderId), {
      status,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating cardholder status:', error)
    throw error
  }
}

// Update card status
export async function updateCardStatus(
  cardId: string,
  status: 'active' | 'inactive' | 'blocked' | 'cancelled'
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    await updateDoc(doc(db, 'cards', cardId), {
      status,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating card status:', error)
    throw error
  }
}

// Fund card from central pool
export async function fundCard(
  cardholderId: string,
  amount: number,
  reason: string
): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }

    // Update cardholder balance
    const cardholderRef = doc(db, 'cardholders', cardholderId)
    await updateDoc(cardholderRef, {
      balance: amount, // This would be more complex in production
      lastActivity: new Date().toISOString()
    })

    // Record funding transaction
    await addDoc(collection(db, 'cardTransactions'), {
      cardId: '', // Would need to get from cardholder
      traderId: '', // Would need to get from cardholder
      amount: amount,
      merchant: 'Pasture Platform',
      category: 'Funding',
      status: 'completed',
      createdAt: new Date().toISOString(),
      stripeTransactionId: `fund_${Date.now()}`
    })
  } catch (error) {
    console.error('Error funding card:', error)
    throw error
  }
}

