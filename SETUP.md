# Pasture Marketplace Setup

## Environment Variables Required

Create a `.env.local` file in the root directory with the following variables:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com

# Firebase Admin SDK (for server-side operations)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY=your_private_key

# Stripe Configuration (for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

## Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Enable Storage
5. Copy the configuration values to your `.env.local` file

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## What's Been Copied

✅ **Complete Authentication System**
- Firebase Auth integration
- Role-based user management (Admin, Vendor, Customer)
- User profiles with different schemas
- AuthContext with loading states

✅ **Database Structure**
- User types and interfaces
- Application management system
- Order tracking system
- Loyalty program structure

✅ **Core Infrastructure**
- Firebase configuration
- Service layer patterns
- Error handling
- Type definitions

## Next Steps

1. Set up Firebase project and add environment variables
2. Install dependencies: `npm install`
3. Copy more services (payments, email, admin dashboard)
4. Customize for Pasture marketplace branding
