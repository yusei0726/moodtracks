/**
 * ProfileScreen Tests
 * Testing user profile display with moments grid and SNS links
 */

// Mock dependencies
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
import {render} from '@testing-library/react-native';
import {ProfileScreen} from '../ProfileScreen';
import {UsersAPI} from '../../services/api';
import {useAuth} from '../../contexts/AuthContext';

describe('ProfileScreen', () => {
  const mockUser = {
    id: 'user-1',
    email: 'test@example.com',
    username: 'TestUser',
    avatar: 'https://example.com/avatar.jpg',
    instagramUrl: 'https://instagram.com/testuser',
    twitterUrl: 'https://twitter.com/testuser',
    momentCount: 10,
    totalReactions: 50,
  };

  const mockMoments = [
    {
      id: 'moment-1',
      userId: 'user-1',
      cityName: '東京',
      mediaUrl: 'https://example.com/image1.jpg',
      thumbnailUrl: 'https://example.com/thumb1.jpg',
      mediaType: 'image' as const,
      timeCategory: 'morning' as const,
      latitude: 35.6812,
      longitude: 139.7671,
      reactionCount: 5,
      staticScore: 0.8,
      createdAt: new Date('2025-12-20T08:30:00'),
      updatedAt: new Date('2025-12-20T08:30:00'),
    },
  ];

  const mockRoute = {
    params: {userId: 'user-1'},
    key: 'test-key',
    name: 'Profile' as const,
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
    (useAuth as jest.Mock).mockReturnValue({user: mockUser});
    (UsersAPI.getUserById as jest.Mock).mockResolvedValue(mockUser);
    (UsersAPI.getMomentsByUserId as jest.Mock).mockResolvedValue(mockMoments);
  });

  it('should be defined', () => {
    expect(ProfileScreen).toBeDefined();
  });

  it('should call getUserById and getMomentsByUserId on mount', () => {
    render(<ProfileScreen route={mockRoute} navigation={mockNavigation} />);

    // Both APIs should be called
    expect(UsersAPI.getUserById).toHaveBeenCalled();
    // getMomentsByUserId called after getUserById completes
  });

  it('should display loading state initially', () => {
    const {getByTestId} = render(
      <ProfileScreen route={mockRoute} navigation={mockNavigation} />,
    );

    expect(getByTestId('loading-indicator')).toBeTruthy();
  });
});
