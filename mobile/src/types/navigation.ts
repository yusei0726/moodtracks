/**
 * Navigation type definitions for React Navigation
 */

import type {NavigatorScreenParams} from '@react-navigation/native';

/**
 * Authentication stack screens (when user is not logged in)
 */
export type AuthStackParamList = {
  SignIn: undefined;
};

/**
 * Main stack screens (when user is logged in)
 * Will be extended with more screens in later tasks
 */
export type MainStackParamList = {
  Home: undefined;
  // More screens will be added in later tasks:
  // MoodBoard: {cityName: string; timeCategory: TimeCategory};
  // MomentDetail: {momentId: string};
  // Profile: {userId: string};
  // Upload: undefined;
};

/**
 * Root navigator param list
 */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
