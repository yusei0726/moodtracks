/**
 * MoodBoard Screen
 * Displays moments filtered by city and time category in a grid layout
 */

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {TimeCategorySelector} from '../components/TimeCategorySelector';
import {MomentCard} from '../components/MomentCard';
import {MomentsAPI} from '../services/api';
import type {Moment, TimeCategory} from '../types/database';
import type {MainStackParamList} from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

interface Props {
  route: {
    params: {
      cityName: string;
    };
  };
}

export const MoodBoardScreen: React.FC<Props> = ({route}) => {
  const navigation = useNavigation<NavigationProp>();
  const {cityName} = route.params;
  const [timeCategory, setTimeCategory] = useState<TimeCategory>('day');
  const [moments, setMoments] = useState<Moment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMoments();
  }, [cityName, timeCategory]);

  const loadMoments = async () => {
    setLoading(true);
    try {
      const data = await MomentsAPI.getMoodBoard(cityName, timeCategory);
      setMoments(data);
    } catch (error) {
      console.error('Failed to load moments:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateCardSize = (reactionCount: number): number => {
    // MVP: Size calculation based on reaction count only
    // staticScore will be integrated in Phase 2
    const baseSize = 150;
    const increment = Math.min(reactionCount * 5, 100); // Max +100px
    return baseSize + increment;
  };

  const handleMomentPress = (momentId: string) => {
    navigation.navigate('MomentDetail', {momentId});
  };

  const renderItem = ({item}: {item: Moment}) => {
    const size = calculateCardSize(item.reactionCount);
    return (
      <MomentCard
        moment={item}
        size={size}
        onReaction={loadMoments}
        onPress={() => handleMomentPress(item.id)}
      />
    );
  };

  // Performance optimization: getItemLayout for fixed-size grid items
  const getItemLayout = (_data: Moment[] | null | undefined, index: number) => {
    const ITEM_HEIGHT = 170; // Base size (150) + margin (4*2) + spacing
    const ITEMS_PER_ROW = 2;
    const rowIndex = Math.floor(index / ITEMS_PER_ROW);

    return {
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * rowIndex,
      index,
    };
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{cityName}</Text>
      </View>

      {/* Time Category Selector */}
      <TimeCategorySelector selected={timeCategory} onSelect={setTimeCategory} />

      {/* Moments Grid */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6B4EFF" />
        </View>
      ) : (
        <FlatList
          data={moments}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          refreshing={loading}
          onRefresh={loadMoments}
          // Performance optimizations (Requirements: 17)
          windowSize={5}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          initialNumToRender={10}
          getItemLayout={getItemLayout}
          updateCellsBatchingPeriod={50}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F11',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60, // Account for status bar
    backgroundColor: '#1A1A1D',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    padding: 8,
  },
});
