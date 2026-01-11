/**
 * Moments API Service
 * TODO: This is a temporary mock implementation.
 * Firebase integration will be implemented in Task 2.1.5
 */

import type {Moment, TimeCategory, CityPin, User} from '../types/database';

// Mock data for testing (Extended: 20 moments across multiple cities, users, time categories, and reaction counts)
const MOCK_MOMENTS: Moment[] = [
  // Tokyo moments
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
  // Osaka moments
  {
    id: '7',
    userId: 'user-1',
    cityName: '大阪',
    mediaUrl: 'https://picsum.photos/400/400?random=7',
    thumbnailUrl: 'https://picsum.photos/200/200?random=7',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 34.6937,
    longitude: 135.5023,
    reactionCount: 42,
    staticScore: 0.88,
    createdAt: new Date('2025-12-21T09:15:00'),
    updatedAt: new Date('2025-12-21T09:15:00'),
  },
  {
    id: '8',
    userId: 'user-2',
    cityName: '大阪',
    mediaUrl: 'https://picsum.photos/400/400?random=8',
    thumbnailUrl: 'https://picsum.photos/200/200?random=8',
    mediaType: 'video',
    timeCategory: 'day',
    latitude: 34.6937,
    longitude: 135.5023,
    reactionCount: 28,
    staticScore: 0.75,
    createdAt: new Date('2025-12-21T13:20:00'),
    updatedAt: new Date('2025-12-21T13:20:00'),
  },
  {
    id: '9',
    userId: 'user-3',
    cityName: '大阪',
    mediaUrl: 'https://picsum.photos/400/400?random=9',
    thumbnailUrl: 'https://picsum.photos/200/200?random=9',
    mediaType: 'image',
    timeCategory: 'night',
    latitude: 34.6937,
    longitude: 135.5023,
    reactionCount: 35,
    staticScore: 0.92,
    createdAt: new Date('2025-12-21T19:45:00'),
    updatedAt: new Date('2025-12-21T19:45:00'),
  },
  {
    id: '10',
    userId: 'user-1',
    cityName: '大阪',
    mediaUrl: 'https://picsum.photos/400/400?random=10',
    thumbnailUrl: 'https://picsum.photos/200/200?random=10',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 34.6937,
    longitude: 135.5023,
    reactionCount: 18,
    staticScore: 0.68,
    createdAt: new Date('2025-12-21T15:10:00'),
    updatedAt: new Date('2025-12-21T15:10:00'),
  },
  // Kyoto moments
  {
    id: '11',
    userId: 'user-2',
    cityName: '京都',
    mediaUrl: 'https://picsum.photos/400/400?random=11',
    thumbnailUrl: 'https://picsum.photos/200/200?random=11',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 35.0116,
    longitude: 135.7681,
    reactionCount: 0,
    staticScore: 0.55,
    createdAt: new Date('2025-12-22T06:30:00'),
    updatedAt: new Date('2025-12-22T06:30:00'),
  },
  {
    id: '12',
    userId: 'user-3',
    cityName: '京都',
    mediaUrl: 'https://picsum.photos/400/400?random=12',
    thumbnailUrl: 'https://picsum.photos/200/200?random=12',
    mediaType: 'video',
    timeCategory: 'day',
    latitude: 35.0116,
    longitude: 135.7681,
    reactionCount: 25,
    staticScore: 0.87,
    createdAt: new Date('2025-12-22T12:00:00'),
    updatedAt: new Date('2025-12-22T12:00:00'),
  },
  {
    id: '13',
    userId: 'user-1',
    cityName: '京都',
    mediaUrl: 'https://picsum.photos/400/400?random=13',
    thumbnailUrl: 'https://picsum.photos/200/200?random=13',
    mediaType: 'image',
    timeCategory: 'night',
    latitude: 35.0116,
    longitude: 135.7681,
    reactionCount: 48,
    staticScore: 0.95,
    createdAt: new Date('2025-12-22T18:30:00'),
    updatedAt: new Date('2025-12-22T18:30:00'),
  },
  {
    id: '14',
    userId: 'user-2',
    cityName: '京都',
    mediaUrl: 'https://picsum.photos/400/400?random=14',
    thumbnailUrl: 'https://picsum.photos/200/200?random=14',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 35.0116,
    longitude: 135.7681,
    reactionCount: 7,
    staticScore: 0.72,
    createdAt: new Date('2025-12-22T08:15:00'),
    updatedAt: new Date('2025-12-22T08:15:00'),
  },
  // Yokohama moments
  {
    id: '15',
    userId: 'user-3',
    cityName: '横浜',
    mediaUrl: 'https://picsum.photos/400/400?random=15',
    thumbnailUrl: 'https://picsum.photos/200/200?random=15',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 35.4437,
    longitude: 139.6380,
    reactionCount: 22,
    staticScore: 0.78,
    createdAt: new Date('2025-12-23T14:45:00'),
    updatedAt: new Date('2025-12-23T14:45:00'),
  },
  {
    id: '16',
    userId: 'user-1',
    cityName: '横浜',
    mediaUrl: 'https://picsum.photos/400/400?random=16',
    thumbnailUrl: 'https://picsum.photos/200/200?random=16',
    mediaType: 'video',
    timeCategory: 'night',
    latitude: 35.4437,
    longitude: 139.6380,
    reactionCount: 38,
    staticScore: 0.91,
    createdAt: new Date('2025-12-23T20:10:00'),
    updatedAt: new Date('2025-12-23T20:10:00'),
  },
  {
    id: '17',
    userId: 'user-2',
    cityName: '横浜',
    mediaUrl: 'https://picsum.photos/400/400?random=17',
    thumbnailUrl: 'https://picsum.photos/200/200?random=17',
    mediaType: 'image',
    timeCategory: 'morning',
    latitude: 35.4437,
    longitude: 139.6380,
    reactionCount: 9,
    staticScore: 0.65,
    createdAt: new Date('2025-12-23T07:00:00'),
    updatedAt: new Date('2025-12-23T07:00:00'),
  },
  // Fukuoka moments
  {
    id: '18',
    userId: 'user-3',
    cityName: '福岡',
    mediaUrl: 'https://picsum.photos/400/400?random=18',
    thumbnailUrl: 'https://picsum.photos/200/200?random=18',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 33.5904,
    longitude: 130.4017,
    reactionCount: 14,
    staticScore: 0.80,
    createdAt: new Date('2025-12-24T13:30:00'),
    updatedAt: new Date('2025-12-24T13:30:00'),
  },
  {
    id: '19',
    userId: 'user-1',
    cityName: '福岡',
    mediaUrl: 'https://picsum.photos/400/400?random=19',
    thumbnailUrl: 'https://picsum.photos/200/200?random=19',
    mediaType: 'image',
    timeCategory: 'night',
    latitude: 33.5904,
    longitude: 130.4017,
    reactionCount: 31,
    staticScore: 0.84,
    createdAt: new Date('2025-12-24T21:00:00'),
    updatedAt: new Date('2025-12-24T21:00:00'),
  },
  {
    id: '20',
    userId: 'user-2',
    cityName: '福岡',
    mediaUrl: 'https://picsum.photos/400/400?random=20',
    thumbnailUrl: 'https://picsum.photos/200/200?random=20',
    mediaType: 'video',
    timeCategory: 'morning',
    latitude: 33.5904,
    longitude: 130.4017,
    reactionCount: 6,
    staticScore: 0.70,
    createdAt: new Date('2025-12-24T09:45:00'),
    updatedAt: new Date('2025-12-24T09:45:00'),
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
