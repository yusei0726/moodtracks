/**
 * MoodBoardScreen Performance Tests
 * Tests for FlatList optimization (windowSize, removeClippedSubviews, etc.)
 */

import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {FlatList} from 'react-native';
import {MoodBoardScreen} from '../MoodBoardScreen';
import {MomentsAPI} from '../../services/api';

// Mock dependencies
jest.mock('../../services/api');
jest.mock('../../components/TimeCategorySelector', () => ({
  TimeCategorySelector: () => null,
}));
jest.mock('../../components/MomentCard', () => ({
  MomentCard: () => null,
}));

describe('MoodBoardScreen - Performance Optimizations', () => {
  const mockRoute = {
    params: {
      cityName: 'Tokyo',
    },
  };

  beforeEach(() => {
    // Mock API to return data quickly
    (MomentsAPI.getMoodBoard as jest.Mock).mockResolvedValue([
      {
        id: 'moment1',
        cityName: 'Tokyo',
        mediaUrl: 'https://example.com/image1.jpg',
        reactionCount: 5,
        timeCategory: 'day',
      },
    ]);
  });

  it('should apply FlatList performance props', async () => {
    const {UNSAFE_getAllByType} = render(<MoodBoardScreen route={mockRoute} />);

    await waitFor(() => {
      const flatLists = UNSAFE_getAllByType(FlatList);
      expect(flatLists.length).toBeGreaterThan(0);

      const flatList = flatLists[0];
      // Verify FlatList optimization props are set
      expect(flatList.props.windowSize).toBe(5);
      expect(flatList.props.removeClippedSubviews).toBe(true);
      expect(flatList.props.maxToRenderPerBatch).toBe(10);
      expect(flatList.props.initialNumToRender).toBe(10);
    });
  });

  it('should use getItemLayout for fixed-height items', async () => {
    const {UNSAFE_getAllByType} = render(<MoodBoardScreen route={mockRoute} />);

    await waitFor(() => {
      const flatLists = UNSAFE_getAllByType(FlatList);
      const flatList = flatLists[0];
      expect(flatList.props.getItemLayout).toBeDefined();

      // Test getItemLayout calculation
      const layout = flatList.props.getItemLayout(null, 0);
      expect(layout).toHaveProperty('length');
      expect(layout).toHaveProperty('offset');
      expect(layout).toHaveProperty('index');
    });
  });
});
