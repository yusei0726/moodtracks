/**
 * Authentication-related type definitions
 */

import type {FirebaseAuthTypes} from '@react-native-firebase/auth';

/**
 * User information stored in Firestore
 * Corresponds to the users collection in Firestore
 */
export interface User {
  id: string; // Firestore document ID
  authId: string; // Firebase Auth UID
  username: string; // 3文字以上、一意
  fcmToken: string | null; // プッシュ通知用トークン
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Authentication state managed by AuthContext
 */
export interface AuthState {
  user: User | null;
  firebaseUser: FirebaseAuthTypes.User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Authentication context value
 */
export interface AuthContextValue extends AuthState {
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOut: () => Promise<void>;
}
