/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

// TODO: Re-enable Google Sign-In after resolving Firebase issues
// Configure Google Sign-In
// Note: webClientId should be replaced with actual value from Firebase Console
// For now, use a placeholder that works with Firebase Emulator
// GoogleSignin.configure({
//   webClientId: 'your-web-client-id.apps.googleusercontent.com', // Replace with actual Web Client ID from Firebase Console
//   offlineAccess: true,
// });

AppRegistry.registerComponent(appName, () => App);
