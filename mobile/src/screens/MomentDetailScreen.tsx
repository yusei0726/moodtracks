/**
 * MomentDetailScreen
 * Fullscreen moment display with metadata, reactions, and navigation
 * Requirements: 7, 8, 9
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Pressable,
} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {VideoPlayer} from '../components/VideoPlayer';
import {MomentsAPI, UsersAPI} from '../services/api';
import type {Moment, User} from '../types/database';
import type {MainStackParamList} from '../types/navigation';

type MomentDetailRouteProp = RouteProp<MainStackParamList, 'MomentDetail'>;
type MomentDetailNavigationProp = NativeStackNavigationProp<
  MainStackParamList,
  'MomentDetail'
>;

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const MomentDetailScreen: React.FC = () => {
  const route = useRoute<MomentDetailRouteProp>();
  const navigation = useNavigation<MomentDetailNavigationProp>();
  const {momentId} = route.params;

  const [moment, setMoment] = useState<Moment | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasReacted, setHasReacted] = useState(false);
  const [reactionCount, setReactionCount] = useState(0);

  // Fetch moment data
  useEffect(() => {
    const loadMoment = async () => {
      try {
        setIsLoading(true);
        const momentData = await MomentsAPI.getMomentById(momentId);
        if (momentData) {
          setMoment(momentData);
          setReactionCount(momentData.reactionCount);
          setHasReacted(MomentsAPI.hasReacted(momentId));

          // Fetch user data
          const userData = await UsersAPI.getUserById(momentData.userId);
          if (userData) {
            setUser(userData);
          }
        }
      } catch (error) {
        console.error('Failed to load moment:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMoment();
  }, [momentId]);

  // Handle reaction toggle
  const handleReactionToggle = async () => {
    if (!moment) return;

    try {
      if (hasReacted) {
        await MomentsAPI.removeReaction(momentId);
        setReactionCount(prev => Math.max(0, prev - 1));
        setHasReacted(false);
      } else {
        await MomentsAPI.addReaction(momentId);
        setReactionCount(prev => prev + 1);
        setHasReacted(true);
      }
    } catch (error) {
      console.error('Failed to toggle reaction:', error);
    }
  };

  // Handle user profile navigation
  const handleUserPress = () => {
    if (user) {
      navigation.navigate('Profile', {userId: user.id});
    }
  };

  // Handle back button
  const handleBack = () => {
    navigation.goBack();
  };

  // Format date
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  // Format time category
  const formatTimeCategory = (category: string) => {
    const labels = {
      morning: '朝',
      day: '昼',
      night: '夜',
    };
    return labels[category as keyof typeof labels] || category;
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer} testID="loading-indicator">
        <ActivityIndicator size="large" color="#9D5BD2" />
      </View>
    );
  }

  if (!moment) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Moment not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Media Content */}
      <View style={styles.mediaContainer}>
        {moment.mediaType === 'video' ? (
          <VideoPlayer
            videoUrl={moment.mediaUrl}
            thumbnailUrl={moment.thumbnailUrl}
            autoPlay={false}
          />
        ) : (
          <Image
            source={{uri: moment.mediaUrl}}
            style={styles.image}
            resizeMode="contain"
          />
        )}
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.backButtonTop} onPress={handleBack}>
        <Text style={styles.backButtonTopText}>✕</Text>
      </TouchableOpacity>

      {/* Metadata Overlay */}
      <View style={styles.metadataContainer}>
        <ScrollView
          style={styles.metadataScroll}
          contentContainerStyle={styles.metadataContent}>
          {/* User Info */}
          {user && (
            <Pressable
              style={styles.userInfo}
              onPress={handleUserPress}
              testID="user-info">
              <Text style={styles.username}>{user.username}</Text>
            </Pressable>
          )}

          {/* Location and Time */}
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>
              📍 {moment.cityName} • {formatTimeCategory(moment.timeCategory)}
            </Text>
          </View>

          {/* Date */}
          <View style={styles.infoRow}>
            <Text style={styles.dateText}>{formatDate(moment.createdAt)}</Text>
          </View>

          {/* Reaction Button */}
          <TouchableOpacity
            style={styles.reactionButton}
            onPress={handleReactionToggle}
            testID="reaction-button">
            <Text style={styles.reactionIcon}>{hasReacted ? '❤️' : '🤍'}</Text>
            <Text style={styles.reactionCount}>{reactionCount}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#9D5BD2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  mediaContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  backButtonTop: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonTopText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  metadataContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(26, 26, 29, 0.9)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.3,
  },
  metadataScroll: {
    flex: 1,
  },
  metadataContent: {
    padding: 20,
  },
  userInfo: {
    marginBottom: 12,
  },
  username: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  infoRow: {
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  dateText: {
    fontSize: 12,
    color: '#999999',
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: 'rgba(157, 91, 210, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  reactionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  reactionCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
