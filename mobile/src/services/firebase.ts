/**
 * Firebase Service
 *
 * Initializes and exports Firebase services for the MoodTracks app.
 *
 * Services:
 * - Authentication (Firebase Auth)
 * - Database (Cloud Firestore)
 * - Storage (Firebase Storage)
 * - Push Notifications (Firebase Cloud Messaging)
 * - Cloud Functions
 */

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import messaging from '@react-native-firebase/messaging';
import functions from '@react-native-firebase/functions';

/**
 * Firebase Auth instance
 * Used for user authentication (Google OAuth, Apple Sign-In)
 */
export const firebaseAuth = auth();

/**
 * Cloud Firestore instance
 * Used for storing users, moments, reactions, cityStats
 */
export const firebaseFirestore = firestore();

/**
 * Firebase Storage instance
 * Used for storing moment images and videos
 */
export const firebaseStorage = storage();

/**
 * Firebase Cloud Messaging instance
 * Used for push notifications
 */
export const firebaseMessaging = messaging();

/**
 * Firebase Functions instance (asia-northeast1 region)
 * Used for calling Cloud Functions (reverseGeocode, geocodeCity, etc.)
 */
export const firebaseFunctions = functions();

// Configure Functions region to match backend deployment
firebaseFunctions.useFunctionsEmulator('http://localhost:5001');

/**
 * Initialize Firebase App
 * Note: React Native Firebase automatically initializes from google-services.json (Android)
 * and GoogleService-Info.plist (iOS), so no manual initialization needed.
 */
export const initializeFirebase = () => {
  // Set Firestore settings
  firebaseFirestore.settings({
    persistence: true,
    cacheSizeBytes: firestore.CACHE_SIZE_UNLIMITED,
  });

  console.log('✅ Firebase initialized successfully');
};

/**
 * Connect to Firebase Emulators (for local development)
 * Call this function only in development mode
 */
export const useFirebaseEmulators = () => {
  if (__DEV__) {
    // Use localhost for iOS Simulator and 10.0.2.2 for Android Emulator
    const host = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

    firebaseAuth.useEmulator(`http://${host}:9099`);
    firebaseFirestore.useEmulator(host, 8080);
    firebaseStorage.useEmulator(host, 9199);
    firebaseFunctions.useFunctionsEmulator(`http://${host}:5001`);

    console.log('🔧 Using Firebase Emulators');
  }
};

// Import Platform for emulator configuration
import { Platform } from 'react-native';

export default {
  auth: firebaseAuth,
  firestore: firebaseFirestore,
  storage: firebaseStorage,
  messaging: firebaseMessaging,
  functions: firebaseFunctions,
  initialize: initializeFirebase,
  useEmulators: useFirebaseEmulators,
};
