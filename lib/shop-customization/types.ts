// Shop Customization Types and Interfaces

export type ShopLayout = 'grid' | 'masonry' | 'list'
export type LayoutDensity = 'compact' | 'comfortable' | 'roomy'
export type FontPairing = 'system' | 'poppins' | 'inter' | 'lato'
export type ButtonShape = 'square' | 'rounded' | 'pill'
export type ImageRounding = 'square' | 'slight' | 'circle'
export type AnimationSpeed = 'off' | 'fast' | 'normal'
export type CustomizationBlockType = 
  | 'heroBanner'
  | 'colorPalette'
  | 'logo'
  | 'shopStory'
  | 'featuredProducts'
  | 'makerVideo'
  | 'reviewsShowcase'
  | 'customCategories'
  | 'announcements'
  | 'socialLinks'
  | 'messageWidget'
  | 'shopPolicies'
  | 'stockCounter'
  | 'priceDisplay'

export interface ShopCustomization {
  // General Settings
  layout: ShopLayout
  density: LayoutDensity
  fontPairing: FontPairing
  fontSize: number // 14-18px
  buttonShape: ButtonShape
  buttonShadow: boolean
  imageRounding: ImageRounding
  darkMode: 'auto' | 'light' | 'dark'
  animationSpeed: AnimationSpeed
  
  // Blocks Configuration
  blocks: CustomizationBlock[]
  
  // Custom CSS (Pro feature)
  customCSS?: string
  
  // SEO
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
  
  // Updated timestamp
  updatedAt: Date
}

export interface CustomizationBlock {
  id: string
  type: CustomizationBlockType
  enabled: boolean
  order: number
  config: BlockConfig
}

export type BlockConfig = 
  | HeroBannerConfig
  | ColorPaletteConfig
  | LogoConfig
  | ShopStoryConfig
  | FeaturedProductsConfig
  | MakerVideoConfig
  | ReviewsShowcaseConfig
  | CustomCategoriesConfig
  | AnnouncementsConfig
  | SocialLinksConfig
  | MessageWidgetConfig
  | ShopPoliciesConfig
  | StockCounterConfig
  | PriceDisplayConfig

// ====================
// INDIVIDUAL BLOCK CONFIGS
// ====================

export interface HeroBannerConfig {
  image?: string // Uploaded image URL
  unsplashId?: string // From Unsplash gallery
  overlayText?: string
  ctaText?: string
  ctaLink?: string // Internal or external
  ctaType: 'internal' | 'external'
}

export interface ColorPaletteConfig {
  primaryColor: string // Hex color
  accentColor: string // Hex color
  autoDarkMode: boolean
  customDarkMode?: boolean
}

export interface LogoConfig {
  imageUrl?: string // SVG/PNG/WebP
  cropShape: 'round' | 'square'
  fallbackLetter?: string // First letter of shop name
}

export interface ShopStoryConfig {
  content: string // WYSIWYG content as markdown
  instagramEmbed?: string // Instagram oembed URL
  tiktokEmbed?: string // TikTok oembed URL
  collapsible: boolean
  maxChars: number // After this, show "Read more"
}

export interface FeaturedProductsConfig {
  productIds: string[] // Array of product IDs to feature
  showNewBadge: boolean // Show "New" badge for products <7 days
  autoPlay: boolean // Auto-play carousel on hover
  autoplayDelay: number // in milliseconds
}

export interface MakerVideoConfig {
  videoUrl: string // MP4 upload URL
  posterFrame?: string // Thumbnail image URL
  captions?: string // Auto-transcribed captions
  maxDuration: number // 30 seconds
  maxSize: number // 50 MB
}

export interface ReviewsShowcaseConfig {
  reviewIds: string[] // 3-5 reviews to pin
  showAverage: boolean
  showVerifiedBadge: boolean
}

export interface CustomCategoriesConfig {
  categories: {
    id: string
    name: string
    slug: string
    productIds: string[] // Products in this category
  }[]
}

export interface AnnouncementsConfig {
  message: string // Markdown, max 280 chars
  backgroundColor?: string // Custom background color
  textColor?: string // Custom text color
  autoExpire?: Date // Optional expiry date
  dismissible: boolean // Can visitor dismiss?
}

export interface SocialLinksConfig {
  links: {
    id: string
    platform: 'instagram' | 'tiktok' | 'twitter' | 'website' | 'email'
    url: string
    icon: string // Icon identifier
  }[]
  order: string[] // Array of link IDs in display order
}

export interface MessageWidgetConfig {
  enabled: boolean
  offlineHours: {
    start: string // e.g. "22:00"
    end: string // e.g. "09:00"
    timezone: string // e.g. "Europe/London"
  }
  autoReplyMessage?: string
  position: 'bottom-right' | 'bottom-left'
}

export interface ShopPoliciesConfig {
  returnsPolicy?: string
  dispatchPolicy?: string
  careInstructions?: string
  collapsible: boolean
}

export interface StockCounterConfig {
  enabled: boolean
  threshold: number // 1-10 items
  style: 'low-stock' | 'countdown' | 'hidden'
  lowStockMessage?: string
}

export interface PriceDisplayConfig {
  showWasPrice: boolean
  showVAT: boolean
  vatMessage?: string // e.g., "+VAT applicable"
}

// ====================
// HELPER TYPES
// ====================

export interface ShopSettings {
  shopHandle: string
  shopName: string
  customization: ShopCustomization
}

// For the customization dashboard
export interface CustomizationSnapshot {
  previewImage?: string // Screenshot of current state
  lastPublished?: Date
  isPublished: boolean
  previewUrl?: string // Public preview link (no-index until published)
}


