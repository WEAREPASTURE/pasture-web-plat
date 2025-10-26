import { collection, getDocs, query, orderBy, where, doc, getDoc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface AdminUserProfile {
  id: string
  email: string
  name?: string
  role: string
  status?: string
  createdAt: string
  lastLogin?: string
  businessName?: string
  contactName?: string
  stripeAccountId?: string
  stripeVerificationStatus?: string
}

export interface Trader {
  id: string
  email: string
  name: string
  businessName?: string
  contactName?: string
  role: string
  status: string
  stripeAccountId?: string
  stripeVerificationStatus?: string
  createdAt: string
  lastLogin?: string
}

export interface Subscriber {
  id: string
  email: string
  name?: string
  subscribedAt: string
  status: string
  source?: string
}

export interface Job {
  id: string
  title: string
  description: string
  department: string
  location: string
  type: string
  status: string
  postedAt: string
  company?: string
  salary?: string
  featured?: boolean
}

// Get all user profiles for admin
export async function getAllUserProfiles(): Promise<AdminUserProfile[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }
    
    console.log('Fetching users from Firebase...')
    const usersRef = collection(db, 'users')
    // Try without orderBy first to see if that's the issue
    const querySnapshot = await getDocs(usersRef)
    console.log('Users query snapshot size:', querySnapshot.size)
    
    const users: AdminUserProfile[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      console.log('User data:', { id: doc.id, ...data })
      users.push({
        id: doc.id,
        email: data.email || '',
        name: data.name,
        role: data.role || 'customer',
        status: data.status || 'active',
        createdAt: data.createdAt || data.created_at || '',
        lastLogin: data.lastLogin || data.last_login,
        businessName: data.businessName || data.business_name,
        contactName: data.contactName || data.contact_name,
        stripeAccountId: data.stripeAccountId || data.stripe_account_id,
        stripeVerificationStatus: data.stripeVerificationStatus || data.stripe_verification_status
      })
    })
    
    console.log('Total users found:', users.length)
    return users
  } catch (error) {
    console.error('Error getting user profiles:', error)
    // Return empty array instead of throwing to prevent crashes
    return []
  }
}

// Get all traders
export async function getAllTraders(): Promise<Trader[]> {
  try {
    if (!db) {
      console.error('Firebase database not available')
      return []
    }
    
    console.log('Fetching traders from Firebase...')
    const usersRef = collection(db, 'users')
    // Try without orderBy first to see if that's the issue
    const q = query(usersRef, where('role', '==', 'vendor'))
    
    const querySnapshot = await getDocs(q)
    console.log('Traders query snapshot size:', querySnapshot.size)
    
    const traders: Trader[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      console.log('Trader data:', { id: doc.id, ...data })
      traders.push({
        id: doc.id,
        email: data.email || '',
        name: data.name || '',
        businessName: data.businessName || data.business_name,
        contactName: data.contactName || data.contact_name,
        role: data.role || 'vendor',
        status: data.status || 'active',
        stripeAccountId: data.stripeAccountId || data.stripe_account_id,
        stripeVerificationStatus: data.stripeVerificationStatus || data.stripe_verification_status,
        createdAt: data.createdAt || data.created_at || '',
        lastLogin: data.lastLogin || data.last_login
      })
    })
    
    console.log('Total traders found:', traders.length)
    return traders
  } catch (error) {
    console.error('Error getting traders:', error)
    // Return empty array instead of throwing to prevent crashes
    return []
  }
}

// Get all subscribers
export async function getAllSubscribers(): Promise<Subscriber[]> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const subscribersRef = collection(db, 'subscribers')
    const q = query(subscribersRef, orderBy('subscribedAt', 'desc'))
    
    const querySnapshot = await getDocs(q)
    const subscribers: Subscriber[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      subscribers.push({
        id: doc.id,
        email: data.email || '',
        name: data.name,
        subscribedAt: data.subscribedAt || '',
        status: data.status || 'active',
        source: data.source
      })
    })
    
    return subscribers
  } catch (error) {
    console.error('Error getting subscribers:', error)
    throw error
  }
}

// Get all jobs
export async function getAllJobs(): Promise<Job[]> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const jobsRef = collection(db, 'jobs')
    const q = query(jobsRef, orderBy('postedAt', 'desc'))
    
    const querySnapshot = await getDocs(q)
    const jobs: Job[] = []
    
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      jobs.push({
        id: doc.id,
        title: data.title || '',
        description: data.description || '',
        department: data.department || '',
        location: data.location || '',
        type: data.type || '',
        status: data.status || 'active',
        postedAt: data.postedAt || '',
        company: data.company,
        salary: data.salary,
        featured: data.featured || false
      })
    })
    
    return jobs
  } catch (error) {
    console.error('Error getting jobs:', error)
    throw error
  }
}

// Update user role
export async function updateUserRole(userId: string, role: string): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const userRef = doc(db, 'users', userId)
    await updateDoc(userRef, {
      role: role,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating user role:', error)
    throw error
  }
}

// Create a new job
export async function createJob(jobData: Omit<Job, 'id' | 'postedAt'>): Promise<string> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const jobsRef = collection(db, 'jobs')
    const docRef = await addDoc(jobsRef, {
      ...jobData,
      postedAt: new Date().toISOString()
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error creating job:', error)
    throw error
  }
}

// Update a job
export async function updateJob(jobId: string, jobData: Partial<Job>): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const jobRef = doc(db, 'jobs', jobId)
    await updateDoc(jobRef, {
      ...jobData,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating job:', error)
    throw error
  }
}

// Delete a job
export async function deleteJob(jobId: string): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const jobRef = doc(db, 'jobs', jobId)
    await deleteDoc(jobRef)
  } catch (error) {
    console.error('Error deleting job:', error)
    throw error
  }
}

// Update trader
export async function updateTrader(traderId: string, traderData: Partial<Trader>): Promise<void> {
  try {
    if (!db) {
      throw new Error('Firebase database not available')
    }
    
    const traderRef = doc(db, 'users', traderId)
    await updateDoc(traderRef, {
      ...traderData,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error updating trader:', error)
    throw error
  }
}

