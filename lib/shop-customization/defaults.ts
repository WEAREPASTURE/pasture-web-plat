import { ShopCustomization, CustomizationBlock } from './types'

export const getDefaultCustomization = (): ShopCustomization => {
  return {
    layout: 'grid',
    density: 'comfortable',
    fontPairing: 'system',
    fontSize: 16,
    buttonShape: 'rounded',
    buttonShadow: true,
    imageRounding: 'slight',
    darkMode: 'auto',
    animationSpeed: 'normal',
    blocks: getDefaultBlocks(),
    updatedAt: new Date()
  }
}

export const getDefaultBlocks = (): CustomizationBlock[] => {
  return [
    {
      id: 'announcements',
      type: 'announcements',
      enabled: false,
      order: 0,
      config: {
        message: '',
        dismissible: true
      }
    },
    {
      id: 'colorPalette',
      type: 'colorPalette',
      enabled: true,
      order: 1,
      config: {
        primaryColor: '#f58abf',
        accentColor: '#e06fa3',
        autoDarkMode: true,
        customDarkMode: false
      }
    },
    {
      id: 'heroBanner',
      type: 'heroBanner',
      enabled: true,
      order: 2,
      config: {
        ctaType: 'internal'
      }
    },
    {
      id: 'shopStory',
      type: 'shopStory',
      enabled: true,
      order: 3,
      config: {
        content: '',
        collapsible: true,
        maxChars: 280
      }
    },
    {
      id: 'featuredProducts',
      type: 'featuredProducts',
      enabled: true,
      order: 4,
      config: {
        productIds: [],
        showNewBadge: true,
        autoPlay: false,
        autoplayDelay: 5000
      }
    },
    {
      id: 'makerVideo',
      type: 'makerVideo',
      enabled: false,
      order: 5,
      config: {
        videoUrl: '',
        maxDuration: 30,
        maxSize: 50 * 1024 * 1024 // 50 MB
      }
    },
    {
      id: 'reviewsShowcase',
      type: 'reviewsShowcase',
      enabled: true,
      order: 6,
      config: {
        reviewIds: [],
        showAverage: true,
        showVerifiedBadge: true
      }
    },
    {
      id: 'socialLinks',
      type: 'socialLinks',
      enabled: true,
      order: 7,
      config: {
        links: [],
        order: []
      }
    },
    {
      id: 'shopPolicies',
      type: 'shopPolicies',
      enabled: true,
      order: 8,
      config: {
        collapsible: true
      }
    }
  ]
}

export const getBlockConfigDefaults = (type: string): any => {
  switch (type) {
    case 'announcements':
      return { message: '', dismissible: true }
    case 'heroBanner':
      return { ctaType: 'internal' as const }
    case 'shopStory':
      return { content: '', collapsible: true, maxChars: 280 }
    case 'featuredProducts':
      return { productIds: [], showNewBadge: true, autoPlay: false, autoplayDelay: 5000 }
    case 'makerVideo':
      return { videoUrl: '', maxDuration: 30, maxSize: 50 * 1024 * 1024 }
    case 'reviewsShowcase':
      return { reviewIds: [], showAverage: true, showVerifiedBadge: true }
    case 'socialLinks':
      return { links: [], order: [] }
    case 'shopPolicies':
      return { collapsible: true }
    case 'stockCounter':
      return { enabled: true, threshold: 5, style: 'low-stock' as const }
    case 'priceDisplay':
      return { showWasPrice: true, showVAT: false }
    default:
      return {}
  }
}

// Helper to reorder blocks
export const reorderBlocks = (blocks: CustomizationBlock[], sourceIndex: number, destinationIndex: number): CustomizationBlock[] => {
  const result = Array.from(blocks)
  const [removed] = result.splice(sourceIndex, 1)
  result.splice(destinationIndex, 0, removed)
  
  // Update order property
  return result.map((block, index) => ({
    ...block,
    order: index
  }))
}

// Helper to toggle block visibility
export const toggleBlock = (blocks: CustomizationBlock[], blockId: string): CustomizationBlock[] => {
  return blocks.map(block =>
    block.id === blockId ? { ...block, enabled: !block.enabled } : block
  )
}

// Helper to update block config
export const updateBlockConfig = (
  blocks: CustomizationBlock[],
  blockId: string,
  config: any
): CustomizationBlock[] => {
  return blocks.map(block =>
    block.id === blockId ? { ...block, config } : block
  )
}
