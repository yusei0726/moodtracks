/**
 * Main Screen (Home)
 * Displayed after successful authentication
 * Placeholder until MapScreen is implemented
 */

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useAuth} from '../contexts/AuthContext';

export const MainScreen: React.FC = () => {
  const {user, signOut} = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>MoodTracks</Text>
        <Text style={styles.subtitle}>ログイン成功！</Text>

        {user && (
          <View style={styles.userInfo}>
            <Text style={styles.infoLabel}>ユーザー名:</Text>
            <Text style={styles.infoValue}>{user.username}</Text>
            <Text style={styles.infoLabel}>User ID:</Text>
            <Text style={styles.infoValue}>{user.id}</Text>
          </View>
        )}

        <Text style={styles.message}>
          MapScreen、MoodBoardScreen等は今後のタスクで実装します。
        </Text>

        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D',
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
    fontSize: 24,
    color: '#6B46C1',
    marginBottom: 48,
    fontWeight: '600',
  },
  userInfo: {
    backgroundColor: '#2D2D35',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    marginBottom: 32,
  },
  infoLabel: {
    fontSize: 12,
    color: '#888888',
    marginTop: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoValue: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 4,
    marginBottom: 16,
  },
  message: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 20,
  },
  signOutButton: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  signOutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
