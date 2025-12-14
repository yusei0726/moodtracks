/**
 * Authentication Context
 * Manages authentication state and provides auth methods to the app
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import auth, {FirebaseAuthTypes} from '@react-native-firebase/auth';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {appleAuth} from '@invertase/react-native-apple-authentication';
import type {AuthContextValue, AuthState, User} from '../types/auth';
import {saveAuthToken, removeAuthToken} from '../services/storage';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * AuthProvider component
 * Wraps the app to provide authentication context
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    firebaseUser: null,
    isAuthenticated: false,
    isLoading: true,
  });

  /**
   * Handle Firebase auth state changes
   */
  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(
      async (firebaseUser: FirebaseAuthTypes.User | null) => {
        if (firebaseUser) {
          try {
            // Get ID token and save to storage
            const token = await firebaseUser.getIdToken();
            await saveAuthToken(token);

            // TODO: Fetch user data from Firestore (Task 2.2)
            // For now, create a minimal user object
            const user: User = {
              id: firebaseUser.uid,
              authId: firebaseUser.uid,
              username: firebaseUser.displayName || 'Anonymous',
              fcmToken: null,
              createdAt: new Date(),
              updatedAt: new Date(),
            };

            setState({
              user,
              firebaseUser,
              isAuthenticated: true,
              isLoading: false,
            });
          } catch (error) {
            console.error('Error handling auth state change:', error);
            setState({
              user: null,
              firebaseUser: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        } else {
          // User signed out
          await removeAuthToken();
          setState({
            user: null,
            firebaseUser: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },
    );

    return unsubscribe;
  }, []);

  /**
   * Sign up with email and password
   */
  const signUpWithEmail = useCallback(
    async (email: string, password: string): Promise<void> => {
      try {
        await auth().createUserWithEmailAndPassword(email, password);
        // onAuthStateChanged will handle the rest
      } catch (error) {
        console.error('Email sign-up error:', error);
        throw error;
      }
    },
    [],
  );

  /**
   * Sign in with email and password
   */
  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<void> => {
      try {
        await auth().signInWithEmailAndPassword(email, password);
        // onAuthStateChanged will handle the rest
      } catch (error) {
        console.error('Email sign-in error:', error);
        throw error;
      }
    },
    [],
  );

  /**
   * Sign in with Google OAuth
   */
  const signInWithGoogle = useCallback(async (): Promise<void> => {
    try {
      // Check if device supports Google Play Services
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});

      // Get Google ID token
      const {idToken} = await GoogleSignin.signIn();

      // Create Firebase credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);

      // Sign in with Firebase
      await auth().signInWithCredential(googleCredential);
    } catch (error) {
      console.error('Google sign-in error:', error);
      throw error;
    }
  }, []);

  /**
   * Sign in with Apple
   */
  const signInWithApple = useCallback(async (): Promise<void> => {
    try {
      // Start Apple sign in request
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });

      // Ensure we have an identity token
      if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Apple Sign-In failed - no identity token returned');
      }

      // Create Firebase credential with Apple ID token
      const {identityToken, nonce} = appleAuthRequestResponse;
      const appleCredential = auth.AppleAuthProvider.credential(
        identityToken,
        nonce,
      );

      // Sign in with Firebase
      await auth().signInWithCredential(appleCredential);
    } catch (error) {
      console.error('Apple sign-in error:', error);
      throw error;
    }
  }, []);

  /**
   * Sign out
   */
  const signOut = useCallback(async (): Promise<void> => {
    try {
      // Sign out from Google if signed in
      if (await GoogleSignin.isSignedIn()) {
        await GoogleSignin.revokeAccess();
        await GoogleSignin.signOut();
      }

      // Sign out from Firebase
      await auth().signOut();

      // Token removal is handled by onAuthStateChanged
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signInWithApple,
      signOut,
    }),
    [state, signInWithEmail, signUpWithEmail, signInWithGoogle, signInWithApple, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use auth context
 * @throws Error if used outside AuthProvider
 */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
