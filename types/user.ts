import { Timestamp } from "firebase/firestore"

export type UserRole = "admin" | "vendor" | "customer"

export interface User {
  uid: string
  email: string
  role: UserRole
  displayName?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface Claims {
  approved: boolean
}

export interface Permissions {
  role: UserRole
  timestamp: number
}

export interface InsuranceDocument {
  fileName: string
  fileType: string
  fileSize: number
  uploadDate: Timestamp
  expiryDate: Timestamp
  status: "pending" | "approved" | "rejected"
  data: string
}

export interface BaseUserProfile {
  uid: string
  email: string
  role: UserRole
  permissions: {
    role: UserRole
    timestamp: number
  }
  lastLoginAt?: Timestamp
  createdAt: Timestamp
  updatedAt: Timestamp
  status: "active" | "inactive" | "suspended"
}

export interface VendorProfile extends BaseUserProfile {
  businessName: string
  contactName: string
  category?: string
  claims: {
    approved: boolean
  }
  applicationStatus: "pending" | "approved" | "rejected" | "waitlisted"
  productDescription: string
  phoneNumber: string
  website?: string
  instagram?: string
  facebook?: string
  imageUrl?: string
  publicLiabilityInsurance?: string
  insuranceExpiryDate?: Timestamp
  hasInsuranceDocument?: boolean
  lastInsuranceUpload?: Timestamp
  insuranceDocument?: {
    fileName: string
    fileType: string
    fileSize: number
    uploadDate: Timestamp
    expiryDate?: Timestamp
    status: "pending" | "approved" | "rejected"
    rejectionReason?: string
    reviewedAt?: Timestamp
    reviewedBy?: string
  }
  emailNotifications: boolean
  smsNotifications: boolean
  approved: boolean
  applicationId?: string
}

export interface AdminProfile extends BaseUserProfile {
  name: string
  permissions: {
    role: "admin"
    timestamp: number
    level: "super" | "standard"
  }
}

export interface CustomerProfile extends BaseUserProfile {
  name: string
  phoneNumber?: string
  emailNotifications: boolean
  smsNotifications: boolean
}

export type UserProfile = VendorProfile | CustomerProfile | AdminProfile

export interface BaseApplication {
  id: string
  businessName: string
  contactName: string
  email: string
  phoneNumber: string
  category: string
  status: "pending" | "approved" | "rejected" | "waitlisted"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  paymentMethod?: string
  paymentDate?: Timestamp | null
  paymentReference?: string | null
  paymentDueDate?: Timestamp | null
  notes?: string
  createdAt: Timestamp
  updatedAt: Timestamp
  submittedAt?: Timestamp | null
  reviewedAt?: Timestamp | null
  reviewedBy?: string | null
  vendorId?: string
}

export interface PortalApplication extends BaseApplication {
  type: "portal"
  aboutBusiness: string
}

export interface ManualApplication extends BaseApplication {
  type: "manual"
  addedBy: string
}

export type VendorApplication = PortalApplication | ManualApplication

export interface CustomerOrder {
  id: string
  orderId: string
  vendorId: string
  vendorName: string
  uniqueCode: string
  purchaseDate: Timestamp
  status: "active" | "completed" | "cancelled" | "refunded"
  totalAmount: number
  items: {
    productId: string
    productName: string
    quantity: number
    price: number
  }[]
  validatedAt?: Timestamp
  rewardApplied?: boolean
}

export interface LoyaltyProgram {
  ordersCompleted: number
  totalRewardsEarned: number
  currentProgress: number
  lastRewardDate?: Timestamp
  orderHistory: {
    orderId: string
    completedDate: Timestamp
    vendorId: string
    amount: number
  }[]
}


