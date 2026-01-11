/**
 * ProfileScreen Performance Tests
 * Tests for FlatList optimization
 */

// Mock dependencies first
jest.mock('../../services/api', () => ({
  UsersAPI: {
    getUserById: jest.fn(),
    getMomentsByUserId: jest.fn(),
  },
}));

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../../components/MomentCard', () => ({
  MomentCard: () => null,
}));

import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {FlatList} from 'react-native';
import {ProfileScreen} from '../ProfileScreen';
import {UsersAPI} from '../../services/api';
import {useAuth} from '../../contexts/AuthContext';

describe('ProfileScreen - Performance Optimizations', () => {
  const mockUser = {
    id: 'user1',
    username: 'TestUser',
    email: 'test@example.com',
    momentCount: 5,
    totalReactions: 10,
  };

  const mockMoments = [
    {
      id: 'moment1',
      userId: 'user1',
      cityName: 'Tokyo',
      mediaUrl: 'https://example.com/image1.jpg',
      mediaType: 'image',
      timeCategory: 'day',
      reactionCount: 2,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({
      user: {id: 'user1', email: 'test@example.com'},
    });
    (UsersAPI.getUserById as jest.Mock).mockResolvedValue(mockUser);
    (UsersAPI.getMomentsByUserId as jest.Mock).mockResolvedValue(mockMoments);
  });

  it('should apply FlatList performance props', async () => {
    const {UNSAFE_getAllByType} = render(<ProfileScreen />);

    await waitFor(() => {
      const flatLists = UNSAFE_getAllByType(FlatList);
      expect(flatLists.length).toBeGreaterThan(0);

      const flatList = flatLists[0];
      expect(flatList.props.windowSize).toBe(5);
      expect(flatList.props.removeClippedSubviews).toBe(true);
      expect(flatList.props.maxToRenderPerBatch).toBe(10);
      expect(flatList.props.initialNumToRender).toBe(10);
    });
  });

  it('should use getItemLayout for grid items', async () => {
    const {UNSAFE_getAllByType} = render(<ProfileScreen />);

    await waitFor(() => {
      const flatLists = UNSAFE_getAllByType(FlatList);
      expect(flatLists.length).toBeGreaterThan(0);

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
