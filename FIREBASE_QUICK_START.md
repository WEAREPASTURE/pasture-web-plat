# 🚀 Firebase Quick Start Guide for Pasture Marketplace

## ✅ What's Already Done

Your Firebase project is configured with:
- **Project ID**: `pasture-marketplace1`
- **Configuration**: Updated in `lib/firebase.ts`
- **Test Page**: Created at `/firebase-test`

## 📋 Next Steps (Do These Now)

### 1. Create Environment Variables File

Create a `.env.local` file in your project root with:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDW2HznD1a6hF9jgPAR2wBwLv2eqQ9ec2s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=pasture-marketplace1.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=pasture-marketplace1
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=pasture-marketplace1.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=996698094715
NEXT_PUBLIC_FIREBASE_APP_ID=1:996698094715:web:e49f24b70551e6149d36de
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-PZ74M6Q6L4

# App Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Pasture Marketplace
```

### 2. Enable Firebase Services

Go to your Firebase Console: https://console.firebase.google.com/project/pasture-marketplace1

#### Enable Authentication:
1. Go to **Authentication** → **Get started**
2. Go to **Sign-in method** tab
3. Enable **Email/Password**
4. Click **Save**

#### Create Firestore Database:
1. Go to **Firestore Database** → **Create database**
2. Start in **test mode** (we'll secure it later)
3. Choose location: **europe-west2** (or closest to you)

#### Enable Storage:
1. Go to **Storage** → **Get started**
2. Start in **test mode**
3. Choose location: **europe-west2**

### 3. Test Your Setup

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Visit the test page**:
   http://localhost:3000/firebase-test

3. **Test Firebase connection**:
   - You should see "✅ Firebase connected successfully!"
   - Try signing up with a test email
   - Test Firestore read/write operations

### 4. Deploy Security Rules

1. **Login to Firebase CLI**:
   ```bash
   npm run firebase:login
   ```

2. **Deploy Firestore rules**:
   ```bash
   npm run firebase:rules
   ```

3. **Deploy Storage rules**:
   ```bash
   firebase deploy --only storage
   ```

### 5. Create Your First Admin User

1. **Go to Firebase Console** → **Authentication** → **Users**
2. **Click "Add user"**
3. **Email**: `admin@pasture.com`
4. **Password**: Choose a secure password
5. **Click "Add user"**

6. **Go to Firestore Database**
7. **Create a new document** in the `users` collection
8. **Document ID**: Use the user's UID from Authentication
9. **Add these fields**:
   ```json
   {
     "email": "admin@pasture.com",
     "role": "admin",
     "displayName": "Pasture Admin",
     "createdAt": "2024-01-01T00:00:00Z"
   }
   ```

### 6. Test the Admin Portal

1. **Visit**: http://localhost:3000/admin
2. **Sign in** with your admin credentials
3. **You should see** the admin dashboard

## 🎯 What You Can Do Now

### ✅ Working Features:
- **Firebase Authentication** - Sign up, sign in, sign out
- **Firestore Database** - Read/write data
- **Admin Portal** - Complete dashboard
- **Trader Portal** - Application management
- **Customer Portal** - Profile and tickets
- **Security Rules** - Database protection

### 🚀 Next Steps:
1. **Seed your database** with sample data
2. **Create your first event**
3. **Test the trader application flow**
4. **Set up email notifications**
5. **Configure Stripe payments**

## 🔧 Troubleshooting

### If Firebase connection fails:
1. Check your `.env.local` file exists
2. Verify all environment variables are set
3. Restart the development server
4. Check browser console for errors

### If authentication fails:
1. Make sure Authentication is enabled in Firebase Console
2. Check that Email/Password is enabled
3. Verify your Firebase project ID is correct

### If Firestore fails:
1. Make sure Firestore Database is created
2. Check that security rules are deployed
3. Verify you're using the correct project ID

## 📞 Need Help?

- **Firebase Console**: https://console.firebase.google.com/project/pasture-marketplace1
- **Firebase Docs**: https://firebase.google.com/docs
- **Test Page**: http://localhost:3000/firebase-test

Your Pasture marketplace is ready to go! 🌱

