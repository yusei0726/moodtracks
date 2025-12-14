# Firebase Project Setup Guide

This guide walks you through creating a Firebase project in Firebase Console for the MoodTracks MVP.

## Prerequisites

- Google Account
- Billing enabled (required for Cloud Functions and Firebase services)

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" (or "Create a project")
3. Enter project details:
   - **Project name**: `moodtracks-mvp`
   - **Project ID**: `moodtracks-mvp` (you may need to add a unique suffix if taken)
   - **Analytics**: Enable Google Analytics (recommended for production)

4. Click "Create project" and wait for provisioning to complete

## Step 2: Configure Firebase Services

### 2.1 Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get started"
3. Enable sign-in providers:
   - **Google**: Enable and configure OAuth consent screen
   - **Apple**: Enable (requires Apple Developer account for production)

### 2.2 Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create database"
3. Select **Production mode** (we'll deploy custom rules later)
4. **Important: Choose location**: `asia-northeast1` (Tokyo)
   - This cannot be changed later!
5. Click "Enable"

### 2.3 Enable Cloud Storage

1. Go to **Build > Storage**
2. Click "Get started"
3. Select **Production mode**
4. **Important: Choose location**: `asia-northeast1` (Tokyo)
   - Use the same region as Firestore
5. Click "Done"

### 2.4 Enable Cloud Functions

1. Go to **Build > Functions**
2. Click "Get started"
3. Follow the upgrade prompt to enable Cloud Functions
4. **Note**: This requires Blaze (pay-as-you-go) plan
   - You'll need to add billing information
   - Free tier includes generous quotas

### 2.5 Enable Cloud Messaging (FCM)

1. Go to **Build > Cloud Messaging**
2. Click "Get started"
3. FCM is automatically enabled for your project

## Step 3: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click the **Web** icon (`</>`) to add a web app
4. Register app:
   - **App nickname**: `moodtracks-mobile`
   - **Firebase Hosting**: Leave unchecked
5. Click "Register app"

6. Copy the Firebase configuration object:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "moodtracks-mvp.firebaseapp.com",
  projectId: "moodtracks-mvp",
  storageBucket: "moodtracks-mvp.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## Step 4: Update .env.production

Open `mobile/.env.production` and fill in the values:

```env
FIREBASE_API_KEY=AIza...
FIREBASE_AUTH_DOMAIN=moodtracks-mvp.firebaseapp.com
FIREBASE_PROJECT_ID=moodtracks-mvp
FIREBASE_STORAGE_BUCKET=moodtracks-mvp.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abc123
```

## Step 5: Set up Mapbox Access Token

1. Go to [Mapbox Account](https://account.mapbox.com/)
2. Sign up or log in
3. Go to **Access tokens**
4. Create a new token:
   - **Name**: `MoodTracks Production`
   - **Scopes**: Keep default (public scopes)
5. Copy the token and add to `mobile/.env.production`:

```env
MAPBOX_ACCESS_TOKEN=pk.eyJ1...
```

## Step 6: Deploy Firestore Security Rules

From the project root directory:

```bash
# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage
```

## Step 7: Create Firestore Indexes

Firestore composite indexes are required for complex queries. Deploy them:

```bash
firebase deploy --only firestore:indexes
```

Or create them manually in Firebase Console:
1. Go to **Firestore Database > Indexes**
2. Create composite indexes:
   - `moments`: `cityName` (Asc) + `timeCategory` (Asc) + `reactionCount` (Desc)
   - `moments`: `cityName` (Asc) + `timeCategory` (Asc) + `createdAt` (Desc)
   - `moments`: `userId` (Asc) + `createdAt` (Desc)
   - `reactions`: `momentId` (Asc) + `userId` (Asc)

## Step 8: Verify Setup

Run the validation tests:

```bash
npm test -- __tests__/firebase-integration.test.js
```

All tests should pass (except those requiring actual credentials).

## Development vs Production

- **Development** (`.env.development`): Uses Firebase Emulator Suite (local)
- **Production** (`.env.production`): Uses actual Firebase project (cloud)

To switch between environments:

```bash
# Development (emulator)
export NODE_ENV=development
npm run mobile:start

# Production (cloud)
export NODE_ENV=production
npm run mobile:start
```

## Important Notes

1. **Region Lock**: Once you choose `asia-northeast1` for Firestore and Storage, it cannot be changed
2. **Billing**: Cloud Functions require Blaze plan, but the free tier is generous
3. **Security**: Never commit `.env.production` to git (already in `.gitignore`)
4. **Apple Sign-In**: Production setup requires Apple Developer account

## Next Steps

After completing this setup:
- Continue to Task 1.4: Cloud Functions for Firebase setup
- Deploy your first Cloud Function to verify the setup

## Troubleshooting

### "Permission denied" errors
- Check that Firestore and Storage rules are deployed
- Verify authentication is working

### "Insufficient permissions" for Cloud Functions
- Ensure billing is enabled
- Check that Cloud Functions API is enabled in Google Cloud Console

### Emulator not starting
- Check that ports 4000, 8080, 9099, 9199, 5001 are not in use
- Run `firebase emulators:start` to see detailed logs

## References

- [Firebase Console](https://console.firebase.google.com)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Mapbox Documentation](https://docs.mapbox.com/)
