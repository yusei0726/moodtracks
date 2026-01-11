/**
 * Authentication Context
 * Manages authentication state and provides auth methods to the app
 *
 * TODO: This is a temporary mock implementation.
 * Firebase authentication has been disabled due to gRPC-Core build issues.
 * Re-enable Firebase when build issues are resolved.
 */

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from 'react';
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
    isLoading: false, // Changed from true to false for mock
  });

  /**
   * Mock sign-in with email/password
   */
  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<void> => {
      // Mock authentication - use user-1 to match UsersAPI mock data
      const mockUser: User = {
        id: 'user-1',
        authId: 'mock-auth-id',
        username: email.split('@')[0],
        fcmToken: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await saveAuthToken('mock-token');
      setState({
        user: mockUser,
        firebaseUser: null,
        isAuthenticated: true,
        isLoading: false,
      });
    },
    [],
  );

  /**
   * Mock sign-up with email/password
   */
  const signUpWithEmail = useCallback(
    async (email: string, password: string): Promise<void> => {
      // Mock authentication (same as sign-in for now)
      await signInWithEmail(email, password);
    },
    [signInWithEmail],
  );

  /**
   * Mock Google Sign-In
   */
  const signInWithGoogle = useCallback(async (): Promise<void> => {
    // Mock authentication - use user-2 to match UsersAPI mock data
    const mockUser: User = {
      id: 'user-2',
      authId: 'mock-google-auth-id',
      username: 'GoogleUser',
      fcmToken: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await saveAuthToken('mock-google-token');
    setState({
      user: mockUser,
      firebaseUser: null,
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  /**
   * Mock Apple Sign-In
   */
  const signInWithApple = useCallback(async (): Promise<void> => {
    // Mock authentication - use user-3 to match UsersAPI mock data
    const mockUser: User = {
      id: 'user-3',
      authId: 'mock-apple-auth-id',
      username: 'AppleUser',
      fcmToken: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await saveAuthToken('mock-apple-token');
    setState({
      user: mockUser,
      firebaseUser: null,
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  /**
   * Sign out
   */
  const signOut = useCallback(async (): Promise<void> => {
    await removeAuthToken();
    setState({
      user: null,
      firebaseUser: null,
      isAuthenticated: false,
      isLoading: false,
    });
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
 * useAuth hook
 * Access authentication context from any component
 */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
