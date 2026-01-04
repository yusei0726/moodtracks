/**
 * UploadScreen - Placeholder
 * Will be fully implemented in task 7
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export const UploadScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Upload Screen</Text>
      <Text style={styles.subtitle}>Camera and gallery integration coming soon</Text>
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
  },
});
