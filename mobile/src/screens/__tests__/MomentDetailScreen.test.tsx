/**
 * MomentDetailScreen Tests
 * Testing fullscreen moment display with metadata and reactions
 */

// Mock dependencies
jest.mock('../../services/api', () => ({
  MomentsAPI: {
    getMomentById: jest.fn(),
    addReaction: jest.fn(),
    removeReaction: jest.fn(),
    hasReacted: jest.fn(),
  },
  UsersAPI: {
    getUserById: jest.fn(),
  },
}));

jest.mock('../../components/VideoPlayer', () => ({
  VideoPlayer: () => null,
}));

import React from 'react';
import {render} from '@testing-library/react-native';
import {MomentDetailScreen} from '../MomentDetailScreen';
import {MomentsAPI, UsersAPI} from '../../services/api';

describe('MomentDetailScreen', () => {
  const mockMoment = {
    id: 'moment-1',
    userId: 'user-1',
    cityName: '東京',
    mediaUrl: 'https://example.com/image.jpg',
    thumbnailUrl: 'https://example.com/thumb.jpg',
    mediaType: 'image' as const,
    timeCategory: 'morning' as const,
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 5,
    staticScore: 0.8,
    createdAt: new Date('2025-12-20T08:30:00'),
    updatedAt: new Date('2025-12-20T08:30:00'),
  };

  const mockUser = {
    id: 'user-1',
    email: 'test@example.com',
    username: 'TestUser',
    avatar: 'https://example.com/avatar.jpg',
    momentCount: 10,
    totalReactions: 50,
  };

  const mockRoute = {
    params: {momentId: 'moment-1'},
    key: 'test-key',
    name: 'MomentDetail' as const,
  };

  const mockNavigation = {
    navigate: jest.fn(),
    goBack: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    reset: jest.fn(),
    setParams: jest.fn(),
    dispatch: jest.fn(),
    isFocused: jest.fn(),
    canGoBack: jest.fn(),
    getParent: jest.fn(),
    getState: jest.fn(),
    setOptions: jest.fn(),
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
    (MomentsAPI.getMomentById as jest.Mock).mockResolvedValue(mockMoment);
    (UsersAPI.getUserById as jest.Mock).mockResolvedValue(mockUser);
    (MomentsAPI.hasReacted as jest.Mock).mockReturnValue(false);
  });

  it('should be defined', () => {
    expect(MomentDetailScreen).toBeDefined();
  });

  it('should call getMomentById on mount', () => {
    render(
      <MomentDetailScreen route={mockRoute} navigation={mockNavigation} />,
    );

    // Verify API was called (async completion tested separately)
    expect(MomentsAPI.getMomentById).toHaveBeenCalled();
  });

  it('should display loading state initially', () => {
    const {getByTestId} = render(
      <MomentDetailScreen route={mockRoute} navigation={mockNavigation} />,
    );

    expect(getByTestId('loading-indicator')).toBeTruthy();
  });
});
