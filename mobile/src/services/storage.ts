/**
 * Secure storage service for authentication tokens
 * Uses AsyncStorage for persistent token storage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage keys
 */
const AUTH_TOKEN_KEY = '@moodtracks:auth_token';

/**
 * Save authentication token to secure storage
 * @param token Firebase Auth ID token
 */
export const saveAuthToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
  } catch (error) {
    console.error('Failed to save auth token:', error);
    throw new Error('Failed to save authentication token');
  }
};

/**
 * Retrieve authentication token from secure storage
 * @returns The stored auth token, or null if not found
 */
export const getAuthToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Failed to get auth token:', error);
    return null;
  }
};

/**
 * Remove authentication token from secure storage
 */
export const removeAuthToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Failed to remove auth token:', error);
    throw new Error('Failed to remove authentication token');
  }
};
