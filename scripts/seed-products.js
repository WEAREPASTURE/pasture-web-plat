const { initializeApp } = require('firebase/app')
const { getFirestore, collection, addDoc, serverTimestamp } = require('firebase/firestore')

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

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
    tags: ["wool", "organic", "handmade", "winter"]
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
    tags: ["ceramic", "handmade", "home", "kitchen"]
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
    tags: ["organic", "local", "raw", "healthy"]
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
    tags: ["leather", "handmade", "accessories", "premium"]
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
    tags: ["soy", "candle", "lavender", "aromatherapy"]
  }
]

async function seedProducts() {
  try {
    console.log('Starting to seed products...')
    
    for (const product of sampleProducts) {
      try {
        const now = new Date()
        // Clean the product data - remove any undefined fields
        const cleanedProduct = Object.fromEntries(
          Object.entries({
            ...product,
            createdAt: now,
            updatedAt: now
          }).filter(([_, value]) => value !== undefined)
        )
        
        console.log('Attempting to add:', product.name)
        const docRef = await addDoc(collection(db, 'products'), cleanedProduct)
        console.log(`✅ Added product: ${product.name} with ID: ${docRef.id}`)
      } catch (productError) {
        console.error(`❌ Failed to add product "${product.name}":`, productError.message)
      }
    }
    
    console.log('🎉 Successfully seeded all products!')
  } catch (error) {
    console.error('❌ Error seeding products:', error)
  }
}

seedProducts()
