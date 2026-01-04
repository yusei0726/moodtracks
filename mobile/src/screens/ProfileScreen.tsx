/**
 * ProfileScreen - Placeholder
 * Will be fully implemented in task 8
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useAuth} from '../contexts/AuthContext';

export const ProfileScreen: React.FC = () => {
  const {user} = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profile Screen</Text>
      {user && (
        <Text style={styles.subtitle}>Logged in as: {user.email}</Text>
      )}
      <Text style={styles.subtitle}>User moments and profile coming soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999999',
    marginTop: 4,
  },
});
