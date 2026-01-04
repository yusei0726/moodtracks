/**
 * Database-related type definitions for Firestore
 */

/**
 * Time category for moments
 */
export type TimeCategory = 'morning' | 'day' | 'night';

/**
 * User profile data (extended for UI-mock phase)
 */
export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  momentCount: number;
  totalReactions: number;
}

/**
 * Moment document stored in Firestore
 */
export interface Moment {
  id: string;
  userId: string;
  cityName: string;
  mediaUrl: string;
  thumbnailUrl?: string;
  mediaType: 'image' | 'video';
  timeCategory: TimeCategory;
  latitude: number;
  longitude: number;
  reactionCount: number;
  staticScore: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * City statistics
 */
export interface CityStats {
  cityName: string;
  momentCount: number;
  latestMomentAt: Date;
}

/**
 * City pin data for map display
 */
export interface CityPin {
  cityName: string;
  momentCount: number;
  latitude: number;
  longitude: number;
}
