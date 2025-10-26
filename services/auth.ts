// Simplified auth service for demo purposes
export interface User {
  uid: string
  email: string
  displayName?: string
}

export interface UserProfile {
  uid: string
  email: string
  role: 'admin' | 'vendor' | 'customer'
  name: string
  businessName?: string
  contactName?: string
}

export class AuthenticationError extends Error {
  constructor(message: string, public code: string) {
    super(message)
    this.name = "AuthenticationError"
  }
}

export async function createUser(
  email: string,
  password: string,
  profileData: Partial<UserProfile>
): Promise<{ user: User }> {
  // Simulate user creation
  const user: User = {
    uid: Math.random().toString(36).substr(2, 9),
    email,
    displayName: profileData.name
  }
  
  return { user }
}

export async function signIn(email: string, password: string): Promise<{ user: User }> {
  // Simulate sign in
  const user: User = {
    uid: Math.random().toString(36).substr(2, 9),
    email,
    displayName: email.split('@')[0]
  }
  
  return { user }
}

export async function getUserProfile(user: User): Promise<UserProfile | null> {
  // Simulate profile loading
  const profile: UserProfile = {
    uid: user.uid,
    email: user.email,
    role: 'customer',
    name: user.displayName || user.email.split('@')[0],
    businessName: 'Demo Business',
    contactName: 'Demo User'
  }
  
  return profile
}