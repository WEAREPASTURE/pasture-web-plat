import { adminDb } from '../lib/firebase-admin'

// Seed data for Pasture Marketplace
const seedData = {
  // Default admin user (you'll need to create this user manually in Firebase Auth first)
  users: [
    {
      id: 'admin-user-id', // Replace with actual admin user ID from Firebase Auth
      email: 'admin@pasture.com',
      role: 'admin',
      displayName: 'Pasture Admin',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],
  
  // Sample categories
  categories: [
    {
      id: 'food-beverage',
      name: 'Food & Beverage',
      description: 'Local food producers, beverages, and culinary delights',
      icon: '🍽️',
      createdAt: new Date()
    },
    {
      id: 'handmade-crafts',
      name: 'Handmade Crafts',
      description: 'Artisan crafts, jewelry, pottery, and handmade goods',
      icon: '🎨',
      createdAt: new Date()
    },
    {
      id: 'home-garden',
      name: 'Home & Garden',
      description: 'Home decor, garden supplies, and outdoor living',
      icon: '🏡',
      createdAt: new Date()
    },
    {
      id: 'fashion-accessories',
      name: 'Fashion & Accessories',
      description: 'Clothing, accessories, and personal style items',
      icon: '👗',
      createdAt: new Date()
    }
  ],
  
  // Sample locations
  locations: [
    {
      id: 'town-square',
      name: 'Town Square',
      address: '123 Main Street, Your Town',
      capacity: 50,
      facilities: ['Electricity', 'Water', 'Parking', 'Restrooms'],
      coordinates: { lat: 51.5074, lng: -0.1278 },
      createdAt: new Date()
    },
    {
      id: 'community-center',
      name: 'Community Center',
      address: '456 Community Lane, Your Town',
      capacity: 30,
      facilities: ['Electricity', 'Water', 'Parking', 'Restrooms', 'WiFi'],
      coordinates: { lat: 51.5074, lng: -0.1278 },
      createdAt: new Date()
    }
  ],
  
  // Sample events
  events: [
    {
      id: 'spring-market-2024',
      title: 'Spring Market 2024',
      description: 'Celebrate spring with local artisans and producers',
      date: new Date('2024-04-15'),
      time: '10:00 AM - 4:00 PM',
      location: 'Town Square',
      locationId: 'town-square',
      category: 'food-beverage',
      capacity: 25,
      price: 25.00,
      status: 'active',
      imageUrl: '/images/spring-market.jpg',
      organizer: 'Pasture Marketplace',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],
  
  // System settings
  settings: [
    {
      id: 'general',
      siteName: 'Pasture Marketplace',
      siteDescription: 'Connecting local artisans with their community',
      contactEmail: 'hello@pasture.com',
      contactPhone: '+44 1234 567890',
      socialMedia: {
        facebook: 'https://facebook.com/pasture',
        instagram: 'https://instagram.com/pasture',
        twitter: 'https://twitter.com/pasture'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
}

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...')
    
    // Seed categories
    console.log('📂 Seeding categories...')
    for (const category of seedData.categories) {
      await adminDb.collection('categories').doc(category.id).set(category)
    }
    
    // Seed locations
    console.log('📍 Seeding locations...')
    for (const location of seedData.locations) {
      await adminDb.collection('locations').doc(location.id).set(location)
    }
    
    // Seed events
    console.log('🎪 Seeding events...')
    for (const event of seedData.events) {
      await adminDb.collection('events').doc(event.id).set(event)
    }
    
    // Seed settings
    console.log('⚙️ Seeding settings...')
    for (const setting of seedData.settings) {
      await adminDb.collection('settings').doc(setting.id).set(setting)
    }
    
    console.log('✅ Database seeded successfully!')
    
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error)
      process.exit(1)
    })
}

