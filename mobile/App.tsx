/**
 * MoodTracks Mobile App
 * Entry point for the React Native application
 */

import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AuthProvider, useAuth} from './src/contexts/AuthContext';
import {SignInScreen} from './src/screens/SignInScreen';
import {MainScreen} from './src/screens/MainScreen';
import {
  initializeFirebase,
  useFirebaseEmulators,
} from './src/services/firebase';
import type {
  AuthStackParamList,
  MainStackParamList,
} from './src/types/navigation';

// Initialize Firebase
initializeFirebase();

// Use Firebase Emulators in development
if (__DEV__) {
  useFirebaseEmulators();
}

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainStack = createNativeStackNavigator<MainStackParamList>();

/**
 * Auth Navigator (when user is not logged in)
 */
const AuthNavigator: React.FC = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <AuthStack.Screen name="SignIn" component={SignInScreen} />
    </AuthStack.Navigator>
  );
};

/**
 * Main Navigator (when user is logged in)
 */
const MainNavigator: React.FC = () => {
  return (
    <MainStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <MainStack.Screen name="Home" component={MainScreen} />
      {/* More screens will be added in later tasks:
       * - MoodBoard
       * - MomentDetail
       * - Profile
       * - Upload
       */}
    </MainStack.Navigator>
  );
};

/**
 * Root Navigator
 * Switches between Auth and Main navigators based on authentication state
 */
const RootNavigator: React.FC = () => {
  const {isAuthenticated, isLoading} = useAuth();

  // Show nothing while checking authentication state
  if (isLoading) {
    return null;
  }

  return isAuthenticated ? <MainNavigator /> : <AuthNavigator />;
};

/**
 * App Component
 */
const App: React.FC = () => {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#1A1A1D" />
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
};

export default App;
