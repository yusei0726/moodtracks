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
 * Main tab screens (bottom tab navigation)
 */
export type MainTabsParamList = {
  Map: undefined;
  Upload: undefined;
  Profile: {userId?: string};
};

/**
 * Main stack screens (when user is logged in)
 * Includes tab navigator and modal screens
 */
export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabsParamList>;
  MoodBoard: {cityName: string};
  MomentDetail: {momentId: string};
  Profile: {userId?: string};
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
