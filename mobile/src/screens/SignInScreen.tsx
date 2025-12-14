/**
 * Sign In Screen
 * Provides social login options (Google and Apple)
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import {useAuth} from '../contexts/AuthContext';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {AuthStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

export const SignInScreen: React.FC<Props> = () => {
  const {signInWithGoogle, signInWithApple, isLoading: authLoading} = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError(null);
      await signInWithGoogle();
    } catch (err) {
      console.error('Google sign-in failed:', err);
      setError('Google sign-in failed. Please try again.');
      Alert.alert('Sign In Failed', 'Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      setLoading(true);
      setError(null);
      await signInWithApple();
    } catch (err) {
      console.error('Apple sign-in failed:', err);
      setError('Apple sign-in failed. Please try again.');
      Alert.alert('Sign In Failed', 'Apple sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isButtonLoading = loading || authLoading;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* App Title */}
        <Text style={styles.title}>MoodTracks</Text>
        <Text style={styles.subtitle}>
          都市の呼吸を、みんなでつくる。
        </Text>

        {/* Sign In Buttons */}
        <View style={styles.buttonsContainer}>
          {/* Google Sign-In Button */}
          <TouchableOpacity
            style={[styles.button, styles.googleButton]}
            onPress={handleGoogleSignIn}
            disabled={isButtonLoading}>
            {isButtonLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Continue with Google</Text>
            )}
          </TouchableOpacity>

          {/* Apple Sign-In Button (iOS only) */}
          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.button, styles.appleButton]}
              onPress={handleAppleSignIn}
              disabled={isButtonLoading}>
              {isButtonLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Continue with Apple</Text>
              )}
            </TouchableOpacity>
          )}
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Terms and Privacy */}
        <Text style={styles.termsText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D', // Dark background (matches MoodTracks theme)
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#B0B0B0',
    marginBottom: 64,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  googleButton: {
    backgroundColor: '#4285F4', // Google blue
  },
  appleButton: {
    backgroundColor: '#000000', // Apple black
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  errorContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#FF4444',
    borderRadius: 8,
    width: '100%',
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
  },
  termsText: {
    marginTop: 32,
    fontSize: 12,
    color: '#707070',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
