/**
 * ProfileScreen
 * User profile with moments grid, SNS links, and contribution metrics
 * Requirements: 9
 */

import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Dimensions,
} from 'react-native';
import {useRoute, useNavigation, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {UsersAPI} from '../services/api';
import {useAuth} from '../contexts/AuthContext';
import {MomentCard} from '../components/MomentCard';
import type {User, Moment} from '../types/database';
import type {MainStackParamList} from '../types/navigation';

type ProfileRouteProp = RouteProp<MainStackParamList, 'Profile'>;
type ProfileNavigationProp = NativeStackNavigationProp<
  MainStackParamList,
  'Profile'
>;

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const GRID_COLUMNS = 2;
const GRID_SPACING = 8;
const CARD_WIDTH = (SCREEN_WIDTH - GRID_SPACING * 3) / GRID_COLUMNS;

export const ProfileScreen: React.FC = () => {
  const route = useRoute<ProfileRouteProp>();
  const navigation = useNavigation<ProfileNavigationProp>();
  const {user: currentUser} = useAuth();

  // Get userId from route params or use current user
  const userId = route.params?.userId || currentUser?.id || '';

  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  // Fetch profile data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoading(true);

        // Fetch user data
        const userData = await UsersAPI.getUserById(userId);
        if (userData) {
          setProfileUser(userData);
          setIsOwnProfile(userData.id === currentUser?.id);

          // Fetch user's moments
          const userMoments = await UsersAPI.getMomentsByUserId(userId);
          setMoments(userMoments);
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (userId) {
      loadProfile();
    }
  }, [userId, currentUser]);

  // Handle moment card press
  const handleMomentPress = useCallback(
    (moment: Moment) => {
      navigation.navigate('MomentDetail', {momentId: moment.id});
    },
    [navigation],
  );

  // Handle reaction toggle
  const handleReactionToggle = useCallback((momentId: string) => {
    // TODO: Implement reaction toggle
    console.log('Reaction toggle for moment:', momentId);
  }, []);

  // Handle SNS link press
  const handleSNSPress = useCallback(async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  }, []);

  // Handle settings press (for own profile)
  const handleSettingsPress = useCallback(() => {
    // TODO: Navigate to settings/edit profile screen
    console.log('Settings pressed');
  }, []);

  // Render moment card
  const renderMomentCard = useCallback(
    ({item}: {item: Moment}) => (
      <MomentCard
        moment={item}
        size={CARD_WIDTH}
        onPress={() => handleMomentPress(item)}
        onReactionToggle={() => handleReactionToggle(item.id)}
      />
    ),
    [handleMomentPress, handleReactionToggle],
  );

  // Performance optimization: getItemLayout for grid items
  const getItemLayout = useCallback(
    (_data: Moment[] | null | undefined, index: number) => {
      const ITEM_HEIGHT = CARD_WIDTH + GRID_SPACING; // Card height + spacing
      const ITEMS_PER_ROW = GRID_COLUMNS;
      const rowIndex = Math.floor(index / ITEMS_PER_ROW);

      return {
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * rowIndex,
        index,
      };
    },
    [],
  );

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.loadingContainer} testID="loading-indicator">
        <ActivityIndicator size="large" color="#9D5BD2" />
      </View>
    );
  }

  // Error state
  if (!profileUser) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>User not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={moments}
        renderItem={renderMomentCard}
        keyExtractor={item => item.id}
        numColumns={GRID_COLUMNS}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.listContent}
        // Performance optimizations (Requirements: 17)
        windowSize={5}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        initialNumToRender={10}
        getItemLayout={getItemLayout}
        updateCellsBatchingPeriod={50}
        ListHeaderComponent={
          <>
            {/* Profile Header */}
            <View style={styles.header}>
              {/* Avatar */}
              <View style={styles.avatarContainer}>
                {profileUser.avatar ? (
                  <Image
                    source={{uri: profileUser.avatar}}
                    style={styles.avatar}
                  />
                ) : (
                  <View style={[styles.avatar, styles.avatarPlaceholder]}>
                    <Text style={styles.avatarPlaceholderText}>
                      {profileUser.username.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
              </View>

              {/* Username */}
              <Text style={styles.username}>{profileUser.username}</Text>

              {/* Contribution Metrics */}
              <View style={styles.metricsContainer}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>
                    {profileUser.momentCount}
                  </Text>
                  <Text style={styles.metricLabel}>投稿</Text>
                </View>
                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>
                    {profileUser.totalReactions}
                  </Text>
                  <Text style={styles.metricLabel}>リアクション</Text>
                </View>
              </View>

              {/* SNS Links & Settings */}
              <View style={styles.actionsContainer}>
                {/* Instagram Link */}
                {profileUser.instagramUrl && (
                  <TouchableOpacity
                    testID="instagram-link"
                    style={styles.snsButton}
                    onPress={() => handleSNSPress(profileUser.instagramUrl!)}>
                    <Text style={styles.snsButtonText}>📷 Instagram</Text>
                  </TouchableOpacity>
                )}

                {/* Twitter/X Link */}
                {profileUser.twitterUrl && (
                  <TouchableOpacity
                    testID="twitter-link"
                    style={styles.snsButton}
                    onPress={() => handleSNSPress(profileUser.twitterUrl!)}>
                    <Text style={styles.snsButtonText}>𝕏 Twitter</Text>
                  </TouchableOpacity>
                )}

                {/* Settings Button (own profile only) */}
                {isOwnProfile && (
                  <TouchableOpacity
                    testID="settings-button"
                    style={styles.settingsButton}
                    onPress={handleSettingsPress}>
                    <Text style={styles.settingsButtonText}>⚙️ 設定</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Moments Grid Title */}
            <View style={styles.gridHeader}>
              <Text style={styles.gridTitle}>投稿したMoment</Text>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>まだMomentがありません</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D',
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
  listContent: {
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60, // Extra padding to avoid status bar overlap
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    backgroundColor: '#9D5BD2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 24,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#999999',
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  snsButton: {
    backgroundColor: '#2A2A2D',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3A3A3D',
  },
  snsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#9D5BD2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  settingsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  gridHeader: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  gridTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  gridRow: {
    paddingHorizontal: GRID_SPACING,
    gap: GRID_SPACING,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
});
