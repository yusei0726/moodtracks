/**
 * Cloud Functions for MoodTracks MVP
 *
 * All functions are deployed to asia-northeast1 region (Tokyo)
 *
 * Environment Variables:
 * - MAPBOX_ACCESS_TOKEN: Mapbox API token for geocoding operations
 *   Set via: firebase functions:config:set mapbox.access_token="pk.xxx"
 */

import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK
admin.initializeApp();

// Configure region for all functions (asia-northeast1 = Tokyo)
const region = 'asia-northeast1';

/**
 * Placeholder function for testing Cloud Functions setup
 *
 * This function will be replaced with actual implementations in later tasks:
 * - sendReactionNotification (Task 4.1)
 * - updateReactionCount (Task 4.2)
 * - reverseGeocode (Task 4.3)
 * - geocodeCity (Task 4.3)
 * - updateCityStats (Task 4.4)
 */
export const helloWorld = functions
  .region(region)
  .https.onRequest((request, response) => {
    functions.logger.info('Hello logs!', { structuredData: true });
    response.json({
      message: 'Hello from MoodTracks Cloud Functions!',
      region: region,
      timestamp: new Date().toISOString(),
    });
  });

/**
 * Example: Get Mapbox Access Token from environment
 *
 * Usage in future functions:
 * const mapboxToken = functions.config().mapbox?.access_token;
 * if (!mapboxToken) {
 *   throw new functions.https.HttpsError(
 *     'failed-precondition',
 *     'Mapbox access token is not configured'
 *   );
 * }
 */
