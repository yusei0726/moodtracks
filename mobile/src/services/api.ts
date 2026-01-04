/**
 * Moments API Service
 * TODO: This is a temporary mock implementation.
 * Firebase integration will be implemented in Task 2.1.5
 */

import type {Moment, TimeCategory, CityPin, User} from '../types/database';

// Mock data for testing
const MOCK_MOMENTS: Moment[] = [
  {
    id: '1',
    userId: 'user-1',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=1',
    thumbnailUrl: 'https://picsum.photos/200/200?random=1',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 5,
    staticScore: 0.8,
    createdAt: new Date('2025-12-20T08:30:00'),
    updatedAt: new Date('2025-12-20T08:30:00'),
  },
  {
    id: '2',
    userId: 'user-2',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=2',
    thumbnailUrl: 'https://picsum.photos/200/200?random=2',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 12,
    staticScore: 0.9,
    createdAt: new Date('2025-12-20T14:30:00'),
    updatedAt: new Date('2025-12-20T14:30:00'),
  },
  {
    id: '3',
    userId: 'user-1',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=3',
    thumbnailUrl: 'https://picsum.photos/200/200?random=3',
    mediaType: 'image',
    timeCategory: 'night',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 8,
    staticScore: 0.7,
    createdAt: new Date('2025-12-20T20:30:00'),
    updatedAt: new Date('2025-12-20T20:30:00'),
  },
  {
    id: '4',
    userId: 'user-3',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=4',
    thumbnailUrl: 'https://picsum.photos/200/200?random=4',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 3,
    staticScore: 0.6,
    createdAt: new Date('2025-12-20T12:30:00'),
    updatedAt: new Date('2025-12-20T12:30:00'),
  },
  {
    id: '5',
    userId: 'user-2',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=5',
    thumbnailUrl: 'https://picsum.photos/200/200?random=5',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 15,
    staticScore: 0.95,
    createdAt: new Date('2025-12-20T07:30:00'),
    updatedAt: new Date('2025-12-20T07:30:00'),
  },
  {
    id: '6',
    userId: 'user-3',
    cityName: '東京',
    mediaUrl: 'https://picsum.photos/400/400?random=6',
    thumbnailUrl: 'https://picsum.photos/200/200?random=6',
    mediaType: 'image',
    timeCategory: 'night',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 20,
    staticScore: 0.85,
    createdAt: new Date('2025-12-20T21:30:00'),
    updatedAt: new Date('2025-12-20T21:30:00'),
  },
];

// In-memory reaction storage
const userReactions = new Set<string>();

export class MomentsAPI {
  /**
   * Get mood board moments filtered by city and time category
   */
  static async getMoodBoard(
    cityName: string,
    timeCategory: TimeCategory,
  ): Promise<Moment[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Filter by city and time category
    const filtered = MOCK_MOMENTS.filter(
      m => m.cityName === cityName && m.timeCategory === timeCategory,
    );

    // Sort by reaction count (desc) and creation time (desc)
    return filtered.sort((a, b) => {
      if (b.reactionCount !== a.reactionCount) {
        return b.reactionCount - a.reactionCount;
      }
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  }

  /**
   * Add reaction to a moment
   */
  static async addReaction(momentId: string): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    const reactionKey = `mock-user-id:${momentId}`;
    if (userReactions.has(reactionKey)) {
      throw new Error('Already reacted');
    }

    userReactions.add(reactionKey);

    // Update mock data
    const moment = MOCK_MOMENTS.find(m => m.id === momentId);
    if (moment) {
      moment.reactionCount += 1;
    }
  }

  /**
   * Remove reaction from a moment
   */
  static async removeReaction(momentId: string): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    const reactionKey = `mock-user-id:${momentId}`;
    if (!userReactions.has(reactionKey)) {
      throw new Error('Reaction not found');
    }

    userReactions.delete(reactionKey);

    // Update mock data
    const moment = MOCK_MOMENTS.find(m => m.id === momentId);
    if (moment) {
      moment.reactionCount = Math.max(0, moment.reactionCount - 1);
    }
  }

  /**
   * Check if current user has reacted to a moment
   */
  static hasReacted(momentId: string): boolean {
    const reactionKey = `mock-user-id:${momentId}`;
    return userReactions.has(reactionKey);
  }

  /**
   * Get cities with moments (aggregate data)
   * Returns list of cities with moment count and coordinates
   */
  static async getCitiesWithMoments(): Promise<CityPin[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Group moments by city and count
    const cityMap = new Map<string, {count: number; lat: number; lng: number}>();

    MOCK_MOMENTS.forEach(moment => {
      const existing = cityMap.get(moment.cityName);
      if (existing) {
        existing.count += 1;
      } else {
        cityMap.set(moment.cityName, {
          count: 1,
          lat: moment.latitude,
          lng: moment.longitude,
        });
      }
    });

    // Convert to CityPin array
    return Array.from(cityMap.entries()).map(([cityName, data]) => ({
      cityName,
      momentCount: data.count,
      latitude: data.lat,
      longitude: data.lng,
    }));
  }

  /**
   * Get top moments for a city (sorted by reaction count)
   * Used for representative moments overlay on map
   */
  static async getTopMomentsForCity(
    cityName: string,
    limit: number = 3,
  ): Promise<Moment[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Filter by city
    const cityMoments = MOCK_MOMENTS.filter(m => m.cityName === cityName);

    // Sort by reaction count (desc) and static score (desc)
    const sorted = cityMoments.sort((a, b) => {
      if (b.reactionCount !== a.reactionCount) {
        return b.reactionCount - a.reactionCount;
      }
      return b.staticScore - a.staticScore;
    });

    // Return top N moments
    return sorted.slice(0, limit);
  }

  /**
   * Get a single moment by ID
   */
  static async getMomentById(momentId: string): Promise<Moment | null> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    const moment = MOCK_MOMENTS.find(m => m.id === momentId);
    return moment || null;
  }

  /**
   * Create a new moment (add to in-memory store)
   * Requirements: 12
   */
  static async createMoment(
    momentData: Omit<Moment, 'id' | 'reactionCount' | 'createdAt' | 'updatedAt'>,
  ): Promise<Moment> {
    // Simulate network delay
    const delay = 200 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Generate unique ID
    const id = `moment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create new moment
    const newMoment: Moment = {
      ...momentData,
      id,
      reactionCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add to in-memory store
    MOCK_MOMENTS.unshift(newMoment);

    return newMoment;
  }
}

// Mock user data for testing
const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'user1@example.com',
    username: 'tokyowalker',
    avatar: 'https://i.pravatar.cc/150?img=1',
    instagramUrl: 'https://instagram.com/tokyowalker',
    twitterUrl: 'https://twitter.com/tokyowalker',
    momentCount: 0,
    totalReactions: 0,
  },
  {
    id: 'user-2',
    email: 'user2@example.com',
    username: 'cityscaper',
    avatar: 'https://i.pravatar.cc/150?img=2',
    instagramUrl: 'https://instagram.com/cityscaper',
    twitterUrl: undefined,
    momentCount: 0,
    totalReactions: 0,
  },
  {
    id: 'user-3',
    email: 'user3@example.com',
    username: 'moodseeker',
    avatar: 'https://i.pravatar.cc/150?img=3',
    instagramUrl: undefined,
    twitterUrl: 'https://twitter.com/moodseeker',
    momentCount: 0,
    totalReactions: 0,
  },
];

// In-memory storage for user updates
const userUpdates = new Map<string, Partial<User>>();

/**
 * Users API Service (Mock Implementation)
 */
export class UsersAPI {
  /**
   * Get user by ID
   */
  static async getUserById(userId: string): Promise<User | null> {
    // Simulate network delay (200-500ms)
    const delay = 200 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Find user in mock data
    const user = MOCK_USERS.find(u => u.id === userId);
    if (!user) {
      return null;
    }

    // Apply any updates from in-memory storage
    const updates = userUpdates.get(userId);
    if (updates) {
      return {...user, ...updates};
    }

    // Calculate momentCount and totalReactions from MOCK_MOMENTS
    const userMoments = MOCK_MOMENTS.filter(m => m.userId === userId);
    const momentCount = userMoments.length;
    const totalReactions = userMoments.reduce(
      (sum, m) => sum + m.reactionCount,
      0,
    );

    return {...user, momentCount, totalReactions};
  }

  /**
   * Get moments by user ID
   */
  static async getMomentsByUserId(userId: string): Promise<Moment[]> {
    // Simulate network delay (200-500ms)
    const delay = 200 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Filter moments by user ID
    const userMoments = MOCK_MOMENTS.filter(m => m.userId === userId);

    // Sort by created time (newest first)
    return userMoments.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  /**
   * Update user profile (in-memory only)
   */
  static async updateProfile(
    userId: string,
    profileData: Partial<User>,
  ): Promise<User> {
    // Simulate network delay (200-500ms)
    const delay = 200 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Check if user exists
    const user = MOCK_USERS.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Store updates in memory
    const existingUpdates = userUpdates.get(userId) || {};
    const newUpdates = {...existingUpdates, ...profileData};
    userUpdates.set(userId, newUpdates);

    // Return updated user
    return {...user, ...newUpdates};
  }
}
