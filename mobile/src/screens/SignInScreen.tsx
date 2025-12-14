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
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import {useAuth} from '../contexts/AuthContext';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {AuthStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

type AuthMode = 'signin' | 'signup';

export const SignInScreen: React.FC<Props> = () => {
  const {
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signInWithApple,
    isLoading: authLoading,
  } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailAuth = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      if (mode === 'signup') {
        await signUpWithEmail(email, password);
      } else {
        await signInWithEmail(email, password);
      }
    } catch (err: any) {
      console.error('Email auth failed:', err);
      const errorMessage =
        err?.message || 'Authentication failed. Please try again.';
      setError(errorMessage);
      Alert.alert(
        mode === 'signup' ? 'Sign Up Failed' : 'Sign In Failed',
        errorMessage,
      );
    } finally {
      setLoading(false);
    }
  };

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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* App Title */}
          <Text style={styles.title}>MoodTracks</Text>
          <Text style={styles.subtitle}>都市の呼吸を、みんなでつくる。</Text>

          {/* Mode Toggle */}
          <View style={styles.modeToggle}>
            <TouchableOpacity
              style={[
                styles.modeButton,
                mode === 'signin' && styles.modeButtonActive,
              ]}
              onPress={() => setMode('signin')}>
              <Text
                style={[
                  styles.modeButtonText,
                  mode === 'signin' && styles.modeButtonTextActive,
                ]}>
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modeButton,
                mode === 'signup' && styles.modeButtonActive,
              ]}
              onPress={() => setMode('signup')}>
              <Text
                style={[
                  styles.modeButtonText,
                  mode === 'signup' && styles.modeButtonTextActive,
                ]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Email/Password Form */}
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#707070"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              editable={!isButtonLoading}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#707070"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              editable={!isButtonLoading}
            />
            <TouchableOpacity
              style={[styles.button, styles.emailButton]}
              onPress={handleEmailAuth}
              disabled={isButtonLoading}>
              {isButtonLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>
                  {mode === 'signup' ? 'Sign Up' : 'Sign In'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Sign In Buttons */}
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
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D', // Dark background (matches MoodTracks theme)
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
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
    marginBottom: 32,
    textAlign: 'center',
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: '#2D2D35',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
    width: '100%',
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  modeButtonActive: {
    backgroundColor: '#4A4A55',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888888',
  },
  modeButtonTextActive: {
    color: '#FFFFFF',
  },
  formContainer: {
    width: '100%',
    marginBottom: 24,
    gap: 12,
  },
  input: {
    width: '100%',
    height: 56,
    backgroundColor: '#2D2D35',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#FFFFFF',
  },
  emailButton: {
    backgroundColor: '#6B46C1', // Purple (primary color)
    marginTop: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#3A3A42',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: '#707070',
    fontWeight: '500',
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
