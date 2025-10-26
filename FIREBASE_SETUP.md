# Firebase Setup Guide for Pasture Marketplace

## Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Create a project"
3. Project Name: `pasture-marketplace`
4. Enable Google Analytics: Yes
5. Click "Create project"

## Step 2: Enable Authentication
1. Go to Authentication → Get started
2. Go to Sign-in method tab
3. Enable these providers:
   - ✅ Email/Password
   - ✅ Google (optional)
   - ✅ Phone (optional)

## Step 3: Create Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Start in test mode
4. Choose location: `europe-west2`

## Step 4: Get Firebase Configuration
1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click Web icon (`</>`)
4. App nickname: `pasture-marketplace-web`
5. Copy the config object

## Step 5: Create Environment Variables
Create a `.env.local` file in your project root with:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Firebase Admin (Server-side)
FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_CLIENT_EMAIL=your-service-account-email
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-private-key-here\n-----END PRIVATE KEY-----"

# App Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Pasture Marketplace
```

## Step 6: Get Firebase Admin Service Account
1. Go to Project Settings → Service accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Extract the values for:
   - `project_id`
   - `client_email`
   - `private_key`

## Step 7: Set Up Firestore Security Rules
Go to Firestore → Rules and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events are readable by all authenticated users
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Applications are readable by the applicant and admins
    match /applications/{applicationId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Messages are readable by sender and recipient
    match /messages/{messageId} {
      allow read, write: if request.auth != null && 
        (resource.data.senderId == request.auth.uid || 
         resource.data.recipientId == request.auth.uid);
    }
  }
}
```

## Step 8: Test the Setup
Run the development server:
```bash
npm run dev
```

Visit: http://localhost:3000

## Next Steps
1. Create your first admin user
2. Set up your first event
3. Test the authentication flow
4. Configure email templates
5. Set up Stripe payments (optional)

