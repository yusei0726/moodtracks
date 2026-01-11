import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface EmptyStateProps {
  message?: string;
  iconName?: string;
}

// Map icon names to emoji equivalents for simplicity
const ICON_MAP: Record<string, string> = {
  'image-outline': '🖼️',
  'albums-outline': '📷',
  'person-outline': '👤',
  'location-outline': '📍',
};

const getIconEmoji = (name?: string): string => {
  return ICON_MAP[name || 'albums-outline'] || '📷';
};

const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'データがありません',
  iconName,
}) => {

  return (
    <View style={styles.container} testID="empty-state-container">
      <Text style={styles.icon} testID="empty-state-icon">
        {getIconEmoji(iconName)}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#1A1A1D',
  },
  icon: {
    fontSize: 80,
    marginBottom: 16,
  },
  message: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '500',
  },
});

export default EmptyState;
