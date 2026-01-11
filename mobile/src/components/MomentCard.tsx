/**
 * Moment Card Component
 * Displays a single moment with image, reaction button, and reaction count
 */

import React, {useState, useEffect, memo} from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import {MomentsAPI} from '../services/api';
import type {Moment} from '../types/database';

interface Props {
  moment: Moment;
  size: number | string;
  onReaction?: () => void;
  onPress?: () => void;
  onReactionToggle?: () => void;
}

const MomentCardComponent: React.FC<Props> = ({
  moment,
  size,
  onReaction,
  onPress,
  onReactionToggle,
}) => {
  const [isReacted, setIsReacted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const scaleAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    setIsReacted(MomentsAPI.hasReacted(moment.id));
  }, [moment.id]);

  const handleReaction = async () => {
    if (isProcessing) return;

    setIsProcessing(true);

    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      if (isReacted) {
        await MomentsAPI.removeReaction(moment.id);
        setIsReacted(false);
      } else {
        await MomentsAPI.addReaction(moment.id);
        setIsReacted(true);
      }
      if (onReaction) onReaction();
      if (onReactionToggle) onReactionToggle();
    } catch (error) {
      console.error('Reaction error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePress = () => {
    if (onPress) onPress();
  };

  const cardSize = typeof size === 'string' ? undefined : size;

  return (
    <TouchableOpacity
      testID="moment-card"
      style={[
        styles.container,
        cardSize ? {width: cardSize, height: cardSize} : styles.smallCard,
      ]}
      onPress={handlePress}
      activeOpacity={onPress ? 0.8 : 1}>
      <Image
        testID="moment-image"
        source={{uri: moment.thumbnailUrl || moment.mediaUrl}}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Gradient overlay */}
      <View style={styles.overlay} />

      {/* Reaction button */}
      <TouchableOpacity
        testID="reaction-button"
        style={styles.reactionButton}
        onPress={handleReaction}
        activeOpacity={0.7}>
        <Animated.View style={{transform: [{scale: scaleAnim}]}}>
          <Text style={styles.reactionIcon}>{isReacted ? '❤️' : '🤍'}</Text>
        </Animated.View>
        <Text style={styles.reactionCount}>{moment.reactionCount}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// Performance optimization: Memoize component to prevent unnecessary re-renders
export const MomentCard = memo(MomentCardComponent, (prevProps, nextProps) => {
  // Custom comparison function for better memoization
  return (
    prevProps.moment.id === nextProps.moment.id &&
    prevProps.moment.reactionCount === nextProps.moment.reactionCount &&
    prevProps.size === nextProps.size
  );
});

const styles = StyleSheet.create({
  container: {
    margin: 4,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#2D2D35',
  },
  smallCard: {
    width: 150,
    height: 150,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: 'transparent',
    backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
  },
  reactionButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  reactionIcon: {
    fontSize: 18,
    marginRight: 4,
  },
  reactionCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
