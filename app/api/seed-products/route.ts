import { NextResponse } from 'next/server'
import { createProduct } from '@/lib/supabase/products'

const sampleProducts = [
  {
    name: "Hand-Knit Organic Scarf",
    description: "Beautifully hand-knitted scarf made from 100% organic wool. Available in multiple colors. Perfect for chilly autumn days.",
    price: 45.00,
    imageUrl: "https://images.unsplash.com/photo-1610040361332-93ca83a82ba6?w=800",
    category: "clothing",
    vendorId: "vendor1",
    vendorName: "Cozy Creations",
    stock: 15,
    status: "active",
    sku: "SCF-001",
    featured: true,
    tags: ["wool", "organic", "handmade", "winter"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Artisan Ceramic Mug",
    description: "Unique hand-thrown ceramic mug with a beautiful glaze. Dishwasher and microwave safe. Makes a perfect gift.",
    price: 25.00,
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
    category: "home",
    vendorId: "vendor2",
    vendorName: "The Little Pottery",
    stock: 8,
    status: "active",
    sku: "CMG-001",
    featured: true,
    tags: ["ceramic", "handmade", "home", "kitchen"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Raw Organic Honey",
    description: "Pure, unfiltered honey from local beehives. Rich in flavor and nutrients. Sustainably sourced from local farms.",
    price: 15.00,
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e7840bf?w=800",
    category: "food",
    vendorId: "vendor3",
    vendorName: "Sweet Meadows Farm",
    stock: 30,
    status: "active",
    sku: "HNY-001",
    featured: true,
    tags: ["organic", "local", "raw", "healthy"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Handmade Leather Wallet",
    description: "Premium leather wallet crafted by hand. Features multiple card slots and a cash compartment. Ages beautifully.",
    price: 65.00,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    category: "crafts",
    vendorId: "vendor1",
    vendorName: "Cozy Creations",
    stock: 5,
    status: "active",
    sku: "WLT-001",
    featured: false,
    tags: ["leather", "handmade", "accessories", "premium"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Lavender Soy Candle",
    description: "Hand-poured soy candle with natural lavender essential oils. Burns cleanly for 40+ hours. Perfect for relaxation.",
    price: 20.00,
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
    category: "home",
    vendorId: "vendor4",
    vendorName: "Scented Serenity",
    stock: 20,
    status: "active",
    sku: "CND-001",
    featured: false,
    tags: ["soy", "candle", "lavender", "aromatherapy"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Artistic Nature Print",
    description: "Beautiful watercolor print featuring a whimsical nature scene. Printed on high-quality archival paper. Perfect for home décor.",
    price: 15.00,
    imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
    category: "home",
    vendorId: "vendor2",
    vendorName: "The Little Pottery",
    stock: 50,
    status: "active",
    sku: "PRT-001",
    featured: false,
    tags: ["art", "print", "nature", "decor"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Organic Face Cream",
    description: "Nourishing face cream made with all-natural ingredients. Suitable for all skin types. Hydrates and rejuvenates.",
    price: 35.00,
    imageUrl: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800",
    category: "beauty",
    vendorId: "vendor5",
    vendorName: "Natural Beauty Co",
    stock: 12,
    status: "active",
    sku: "CRM-001",
    featured: true,
    tags: ["organic", "skincare", "natural", "moisturizer"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Silver Dangle Earrings",
    description: "Elegant sterling silver earrings with a minimalist design. Hypoallergenic and tarnish-resistant. Timeless piece for any occasion.",
    price: 45.00,
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
    category: "jewelry",
    vendorId: "vendor6",
    vendorName: "Sparkle & Shine",
    stock: 8,
    status: "active",
    sku: "ERNG-001",
    featured: false,
    tags: ["silver", "jewelry", "elegant", "minimalist"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Homemade Sourdough Bread",
    description: "Traditional sourdough bread made with a 50-year-old starter. Perfect crust and tangy flavor. Baked fresh daily.",
    price: 8.00,
    imageUrl: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800",
    category: "food",
    vendorId: "vendor3",
    vendorName: "Sweet Meadows Farm",
    stock: 10,
    status: "active",
    sku: "BRD-001",
    featured: false,
    tags: ["bread", "sourdough", "fresh", "bakery"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Handwoven Basket",
    description: "Beautifully handwoven basket made from natural materials. Perfect for storage or as a decorative piece. Unique and sustainable.",
    price: 40.00,
    imageUrl: "https://images.unsplash.com/photo-1602656815668-3e93e27c605e?w=800",
    category: "home",
    vendorId: "vendor7",
    vendorName: "Rustic Woven",
    stock: 6,
    status: "active",
    sku: "BSK-001",
    featured: false,
    tags: ["handwoven", "basket", "natural", "storage"],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

export async function POST() {
  try {
    console.log('Starting to seed products...')
    const results = []

    for (const product of sampleProducts) {
      try {
        const productData = {
          trader_id: product.vendorId,
          name: product.name,
          description: product.description,
          price: product.price,
          image_url: product.imageUrl,
          category: product.category,
          stock: product.stock,
          status: product.status as 'active' | 'draft',
          sku: product.sku,
          is_featured: product.featured,
          tags: product.tags,
          shipping_class: 'standard' as const
        }
        
        const productId = await createProduct(productData)
        console.log(`✅ Added product: ${product.name} with ID: ${productId}`)
        results.push({ success: true, product: product.name, id: productId })
      } catch (productError: any) {
        console.error(`❌ Failed to add product "${product.name}":`, productError.message)
        results.push({ success: false, product: product.name, error: productError.message })
      }
    }

    console.log('🎉 Finished seeding products!')
    return NextResponse.json({
      success: true,
      message: 'Successfully seeded products',
      results
    })

  } catch (error: any) {
    console.error('Error seeding products:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
