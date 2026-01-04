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
import {MainTabNavigator} from './src/navigation/MainTabNavigator';
import {MoodBoardScreen} from './src/screens/MoodBoardScreen';
import {MomentDetailScreen} from './src/screens/MomentDetailScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';
import type {
  AuthStackParamList,
  MainStackParamList,
} from './src/types/navigation';

// TODO: Re-enable Firebase after resolving gRPC-Core build issues
// Initialize Firebase
// initializeFirebase();

// Use Firebase Emulators in development
// if (__DEV__) {
//   useFirebaseEmulators();
// }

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
 * Uses MainTabNavigator for bottom tabs and modal stack for MoodBoard/MomentDetail
 */
const MainNavigator: React.FC = () => {
  return (
    <MainStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <MainStack.Screen name="MainTabs" component={MainTabNavigator} />
      <MainStack.Screen
        name="MoodBoard"
        component={MoodBoardScreen}
        options={{
          presentation: 'modal',
        }}
      />
      <MainStack.Screen
        name="MomentDetail"
        component={MomentDetailScreen}
        options={{
          presentation: 'modal',
        }}
      />
      <MainStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          presentation: 'modal',
        }}
      />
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
