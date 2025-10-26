import { createSupabaseClient } from './supabase'
import { createSupabaseAdmin } from './supabase-admin'
import { EmailService } from './email-service'

export interface TraderSignupData {
  // Step 1
  firstName: string
  lastName: string
  email: string
  password: string
  postcode?: string
  address: string
  dateOfBirth: string
  phone: string
  
  // Step 2
  shopName: string
  shopHandle: string
  shopDescription: string
  productCategory: string
  averageDispatchTime: string
  alreadySellOnline: boolean
  existingWebsiteUrl?: string
  creativeStyle?: string
  instagramHandle?: string
  twitterHandle?: string
  
  // Step 3
  homeAddress: string
  stripeDataSharing: boolean
  businessType: string
  estimatedMonthlySales: string
  websiteUrl?: string
  
  // Step 4
  bankSortCode: string
  bankAccountNumber: string
  termsAccepted: boolean
  privacyAccepted: boolean
  marketingOptIn: boolean
  ageConfirmed: boolean
}

export interface TraderSignupResult {
  success: boolean
  message: string
  traderId?: string
  error?: string
}

export class TraderSignupService {
  static async checkShopHandleAvailability(shopHandle: string): Promise<boolean> {
    try {
      const supabase = createSupabaseClient()
      const { data } = await supabase
        .from('traders')
        .select('shop_handle')
        .eq('shop_handle', shopHandle)
        .single()
      
      // If no data found, handle is available
      return !data
    } catch (error) {
      console.error('Error checking shop handle availability:', error)
      return false
    }
  }

  static async createTraderAccount(data: TraderSignupData): Promise<TraderSignupResult> {
    try {
      // Check if shop handle is available
      const isHandleAvailable = await this.checkShopHandleAvailability(data.shopHandle)
      if (!isHandleAvailable) {
        return {
          success: false,
          message: 'Shop handle is already taken. Please choose a different one.',
          error: 'SHOP_HANDLE_TAKEN'
        }
      }

      const supabase = createSupabaseClient()

      // Create Supabase Auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      })

      if (authError || !authData.user) {
        throw new Error(authError?.message || 'Failed to create user account')
      }

      const userId = authData.user.id

      // Create trader document in Supabase
      const traderData = {
        // Basic info - snake_case for Supabase
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        date_of_birth: data.dateOfBirth,
        postcode: data.postcode || '',
        address: data.address || data.homeAddress || '',
        
        // Shop info
        shop_name: data.shopName,
        shop_handle: data.shopHandle,
        shop_description: data.shopDescription,
        product_category: data.productCategory,
        average_dispatch_time: data.averageDispatchTime,
        already_sell_online: data.alreadySellOnline,
        existing_website_url: data.existingWebsiteUrl || '',
        creative_style: data.creativeStyle || '',
        instagram_handle: data.instagramHandle || '',
        twitter_handle: data.twitterHandle || '',
        
        // Business info
        home_address: data.homeAddress,
        business_type: data.businessType,
        estimated_monthly_sales: data.estimatedMonthlySales || '',
        website_url: data.websiteUrl || '',
        
        // Bank info
        bank_sort_code: data.bankSortCode,
        bank_account_number: data.bankAccountNumber,
        
        // Legal
        stripe_data_sharing: data.stripeDataSharing,
        terms_accepted: data.termsAccepted,
        privacy_accepted: data.privacyAccepted,
        marketing_opt_in: data.marketingOptIn,
        age_confirmed: data.ageConfirmed,
        
        // Status
        status: 'pending_approval',
        stripe_verification_status: 'pending',
        admin_reviewed: false,
        
        // User ID
        user_id: userId
      }

      // Save to traders table
      const { data: traderRecord, error: traderError } = await supabase
        .from('traders')
        .insert(traderData)
        .select('id')
        .single()

      if (traderError || !traderRecord) {
        throw new Error(traderError?.message || 'Failed to create trader record')
      }

      const traderId = traderRecord.id

      // Wait a moment for the trigger to create the profile
      await new Promise(resolve => setTimeout(resolve, 500))

      // Update user profile with trader info
      // Note: Profile is auto-created by trigger, we update it to vendor
      const profileData = {
        email: data.email,
        name: `${data.firstName} ${data.lastName}`,
        role: 'vendor',
        business_name: data.shopName,
        contact_name: `${data.firstName} ${data.lastName}`
      }

      const { error: profileError } = await supabase
        .from('user_profiles')
        .update(profileData)
        .eq('id', userId)

      if (profileError) {
        console.error('Error updating user profile:', profileError)
        // Try to insert if update fails (profile might not exist yet)
        const { error: insertError } = await supabase
          .from('user_profiles')
          .insert({
            id: userId,
            email: data.email,
            name: `${data.firstName} ${data.lastName}`,
            role: 'vendor',
            business_name: data.shopName,
            contact_name: `${data.firstName} ${data.lastName}`
          })
        
        if (insertError) {
          console.error('Error inserting user profile:', insertError)
        }
      }

      // Create admin notification
      await this.createAdminNotification(traderId, data)

      // Send confirmation email
      await this.sendConfirmationEmail(data)

      console.log('Trader signup completed. Stripe account will be created after admin approval.')

      return {
        success: true,
        message: 'Trader account created successfully!',
        traderId: traderId
      }

    } catch (error: any) {
      console.error('Error creating trader account:', error)
      return {
        success: false,
        message: 'Failed to create trader account. Please try again.',
        error: error.message
      }
    }
  }

  static async createAdminNotification(traderId: string, data: TraderSignupData): Promise<void> {
    try {
      // Send email notification to admin
      await EmailService.sendAdminNotificationEmail({
        traderName: `${data.firstName} ${data.lastName}`,
        shopName: data.shopName,
        shopHandle: data.shopHandle,
        email: data.email
      })
    } catch (error) {
      console.error('Error creating admin notification:', error)
    }
  }

  static async sendConfirmationEmail(data: TraderSignupData): Promise<void> {
    try {
      console.log('Sending confirmation email to:', data.email)
      
      const result = await EmailService.sendTraderConfirmationEmail({
        email: data.email,
        firstName: data.firstName,
        shopName: data.shopName,
        shopHandle: data.shopHandle
      })
      
      if (result.success) {
        console.log('Confirmation email sent successfully')
      } else {
        console.error('Failed to send confirmation email:', result.error)
      }
    } catch (error) {
      console.error('Error sending confirmation email:', error)
    }
  }

  static async createStripeConnectAccount(traderId: string, data: TraderSignupData): Promise<{
    success: boolean
    accountId?: string
    error?: string
  }> {
    try {
      console.log('Creating Stripe Connect account for trader:', traderId)
      
      // This will be handled by admin approval flow
      console.log('Stripe account creation pending admin approval')
      
      return {
        success: true,
        accountId: undefined
      }
    } catch (error: any) {
      console.error('Error creating Stripe Connect account:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}
