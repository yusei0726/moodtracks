/**
 * API Services Test
 */

import {MomentsAPI, UsersAPI} from '../api';
import type {TimeCategory} from '../../types/database';

describe('MomentsAPI', () => {
  describe('getMoodBoard', () => {
    it('should return moments filtered by city and time category', async () => {
      const moments = await MomentsAPI.getMoodBoard('東京', 'morning');

      expect(moments).toBeDefined();
      expect(Array.isArray(moments)).toBe(true);
      moments.forEach(moment => {
        expect(moment.cityName).toBe('東京');
        expect(moment.timeCategory).toBe('morning');
      });
    });

    it('should sort moments by reaction count and created time', async () => {
      const moments = await MomentsAPI.getMoodBoard('東京', 'morning');

      for (let i = 0; i < moments.length - 1; i++) {
        const current = moments[i];
        const next = moments[i + 1];

        // Higher reaction count should come first
        if (current.reactionCount !== next.reactionCount) {
          expect(current.reactionCount).toBeGreaterThanOrEqual(next.reactionCount);
        } else {
          // If reaction counts are equal, newer should come first
          expect(current.createdAt.getTime()).toBeGreaterThanOrEqual(next.createdAt.getTime());
        }
      }
    });
  });

  describe('getCitiesWithMoments', () => {
    it('should return city pins with moment counts', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();

      expect(cities).toBeDefined();
      expect(Array.isArray(cities)).toBe(true);
      cities.forEach(city => {
        expect(city.cityName).toBeDefined();
        expect(city.momentCount).toBeGreaterThan(0);
        expect(city.latitude).toBeDefined();
        expect(city.longitude).toBeDefined();
      });
    });
  });

  describe('getTopMomentsForCity', () => {
    it('should return top 3 moments by default', async () => {
      const moments = await MomentsAPI.getTopMomentsForCity('東京');

      expect(moments).toBeDefined();
      expect(moments.length).toBeLessThanOrEqual(3);
    });

    it('should sort by reaction count and static score', async () => {
      const moments = await MomentsAPI.getTopMomentsForCity('東京', 5);

      for (let i = 0; i < moments.length - 1; i++) {
        const current = moments[i];
        const next = moments[i + 1];

        if (current.reactionCount !== next.reactionCount) {
          expect(current.reactionCount).toBeGreaterThanOrEqual(next.reactionCount);
        } else {
          expect(current.staticScore).toBeGreaterThanOrEqual(next.staticScore);
        }
      }
    });
  });

  describe('createMoment', () => {
    it('should create a new moment with generated ID', async () => {
      const momentData = {
        userId: 'user-1',
        cityName: '東京',
        mediaUrl: 'https://example.com/image.jpg',
        thumbnailUrl: 'https://example.com/thumb.jpg',
        mediaType: 'image' as const,
        timeCategory: 'morning' as TimeCategory,
        latitude: 35.6812,
        longitude: 139.7671,
        staticScore: 0.7,
      };

      const newMoment = await MomentsAPI.createMoment(momentData);

      expect(newMoment).toBeDefined();
      expect(newMoment.id).toBeDefined();
      expect(newMoment.id).toMatch(/^moment-\d+-[a-z0-9]+$/);
      expect(newMoment.userId).toBe(momentData.userId);
      expect(newMoment.cityName).toBe(momentData.cityName);
      expect(newMoment.mediaUrl).toBe(momentData.mediaUrl);
      expect(newMoment.timeCategory).toBe(momentData.timeCategory);
    });

    it('should initialize reactionCount to 0', async () => {
      const momentData = {
        userId: 'user-2',
        cityName: '大阪',
        mediaUrl: 'https://example.com/video.mp4',
        thumbnailUrl: 'https://example.com/thumb.jpg',
        mediaType: 'video' as const,
        timeCategory: 'night' as TimeCategory,
        latitude: 34.6937,
        longitude: 135.5023,
        staticScore: 0.8,
      };

      const newMoment = await MomentsAPI.createMoment(momentData);

      expect(newMoment.reactionCount).toBe(0);
    });

    it('should set createdAt and updatedAt timestamps', async () => {
      const beforeCreate = Date.now();

      const momentData = {
        userId: 'user-3',
        cityName: '京都',
        mediaUrl: 'https://example.com/image2.jpg',
        thumbnailUrl: 'https://example.com/thumb2.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as TimeCategory,
        latitude: 35.0116,
        longitude: 135.7681,
        staticScore: 0.9,
      };

      const newMoment = await MomentsAPI.createMoment(momentData);
      const afterCreate = Date.now();

      expect(newMoment.createdAt).toBeInstanceOf(Date);
      expect(newMoment.updatedAt).toBeInstanceOf(Date);
      expect(newMoment.createdAt.getTime()).toBeGreaterThanOrEqual(beforeCreate);
      expect(newMoment.createdAt.getTime()).toBeLessThanOrEqual(afterCreate);
      expect(newMoment.updatedAt.getTime()).toEqual(newMoment.createdAt.getTime());
    });

    it('should simulate network delay (200-500ms)', async () => {
      const momentData = {
        userId: 'user-1',
        cityName: '東京',
        mediaUrl: 'https://example.com/image3.jpg',
        thumbnailUrl: 'https://example.com/thumb3.jpg',
        mediaType: 'image' as const,
        timeCategory: 'morning' as TimeCategory,
        latitude: 35.6812,
        longitude: 139.7671,
        staticScore: 0.5,
      };

      const startTime = Date.now();
      await MomentsAPI.createMoment(momentData);
      const endTime = Date.now();
      const duration = endTime - startTime;

      expect(duration).toBeGreaterThanOrEqual(200);
      expect(duration).toBeLessThan(600); // Allow some margin
    });

    it('should add new moment to getMoodBoard results', async () => {
      const momentData = {
        userId: 'user-1',
        cityName: '東京',
        mediaUrl: 'https://example.com/new-image.jpg',
        thumbnailUrl: 'https://example.com/new-thumb.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as TimeCategory,
        latitude: 35.6812,
        longitude: 139.7671,
        staticScore: 0.75,
      };

      const newMoment = await MomentsAPI.createMoment(momentData);
      const moments = await MomentsAPI.getMoodBoard('東京', 'day');

      const foundMoment = moments.find(m => m.id === newMoment.id);
      expect(foundMoment).toBeDefined();
      expect(foundMoment?.userId).toBe(momentData.userId);
    });
  });

  describe('Extended Mock Data', () => {
    it('should have at least 20 moments in mock data', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();
      let totalMoments = 0;

      for (const city of cities) {
        totalMoments += city.momentCount;
      }

      expect(totalMoments).toBeGreaterThanOrEqual(20);
    });

    it('should have moments from multiple cities', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();

      expect(cities.length).toBeGreaterThan(1);
      expect(cities.some(c => c.cityName === '東京')).toBe(true);
      expect(cities.some(c => c.cityName !== '東京')).toBe(true);
    });

    it('should have moments from all time categories', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();
      const allMoments: any[] = [];

      for (const city of cities) {
        const morning = await MomentsAPI.getMoodBoard(city.cityName, 'morning');
        const day = await MomentsAPI.getMoodBoard(city.cityName, 'day');
        const night = await MomentsAPI.getMoodBoard(city.cityName, 'night');
        allMoments.push(...morning, ...day, ...night);
      }

      const hasMorning = allMoments.some(m => m.timeCategory === 'morning');
      const hasDay = allMoments.some(m => m.timeCategory === 'day');
      const hasNight = allMoments.some(m => m.timeCategory === 'night');

      expect(hasMorning).toBe(true);
      expect(hasDay).toBe(true);
      expect(hasNight).toBe(true);
    });

    it('should have moments from multiple users', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();
      const userIds = new Set<string>();

      for (const city of cities) {
        const morning = await MomentsAPI.getMoodBoard(city.cityName, 'morning');
        const day = await MomentsAPI.getMoodBoard(city.cityName, 'day');
        const night = await MomentsAPI.getMoodBoard(city.cityName, 'night');

        [...morning, ...day, ...night].forEach(m => userIds.add(m.userId));
      }

      expect(userIds.size).toBeGreaterThan(1);
    });

    it('should have varied reaction counts (0-50)', async () => {
      const cities = await MomentsAPI.getCitiesWithMoments();
      let hasLow = false;  // 0-10
      let hasMid = false;  // 11-30
      let hasHigh = false; // 31-50

      for (const city of cities) {
        const morning = await MomentsAPI.getMoodBoard(city.cityName, 'morning');
        const day = await MomentsAPI.getMoodBoard(city.cityName, 'day');
        const night = await MomentsAPI.getMoodBoard(city.cityName, 'night');

        [...morning, ...day, ...night].forEach(m => {
          if (m.reactionCount >= 0 && m.reactionCount <= 10) hasLow = true;
          if (m.reactionCount >= 11 && m.reactionCount <= 30) hasMid = true;
          if (m.reactionCount >= 31 && m.reactionCount <= 50) hasHigh = true;
        });
      }

      expect(hasLow).toBe(true);
      expect(hasMid).toBe(true);
      expect(hasHigh).toBe(true);
    });
  });
});

describe('UsersAPI', () => {
  describe('getUserById', () => {
    it('should return user by id', async () => {
      const user = await UsersAPI.getUserById('user-1');

      expect(user).toBeDefined();
      expect(user?.id).toBe('user-1');
      expect(user?.username).toBeDefined();
      expect(user?.email).toBeDefined();
      expect(user?.momentCount).toBeGreaterThanOrEqual(0);
      expect(user?.totalReactions).toBeGreaterThanOrEqual(0);
    });

    it('should return null for non-existent user', async () => {
      const user = await UsersAPI.getUserById('non-existent-user');

      expect(user).toBeNull();
    });

    it('should simulate network delay (200-500ms)', async () => {
      const startTime = Date.now();
      await UsersAPI.getUserById('user-1');
      const endTime = Date.now();
      const duration = endTime - startTime;

      expect(duration).toBeGreaterThanOrEqual(200);
      expect(duration).toBeLessThan(600); // Allow some margin
    });
  });

  describe('getMomentsByUserId', () => {
    it('should return moments by user id', async () => {
      const moments = await UsersAPI.getMomentsByUserId('user-1');

      expect(moments).toBeDefined();
      expect(Array.isArray(moments)).toBe(true);
      moments.forEach(moment => {
        expect(moment.userId).toBe('user-1');
      });
    });

    it('should return empty array for user with no moments', async () => {
      const moments = await UsersAPI.getMomentsByUserId('user-with-no-moments');

      expect(moments).toBeDefined();
      expect(Array.isArray(moments)).toBe(true);
      expect(moments.length).toBe(0);
    });

    it('should sort moments by created time (newest first)', async () => {
      const moments = await UsersAPI.getMomentsByUserId('user-1');

      for (let i = 0; i < moments.length - 1; i++) {
        const current = moments[i];
        const next = moments[i + 1];
        expect(current.createdAt.getTime()).toBeGreaterThanOrEqual(next.createdAt.getTime());
      }
    });
  });

  describe('updateProfile', () => {
    it('should update user profile', async () => {
      const updatedUser = await UsersAPI.updateProfile('user-1', {
        username: 'updated-username',
        instagramUrl: 'https://instagram.com/updated',
      });

      expect(updatedUser).toBeDefined();
      expect(updatedUser.id).toBe('user-1');
      expect(updatedUser.username).toBe('updated-username');
      expect(updatedUser.instagramUrl).toBe('https://instagram.com/updated');
    });

    it('should throw error for non-existent user', async () => {
      await expect(
        UsersAPI.updateProfile('non-existent-user', {username: 'test'})
      ).rejects.toThrow('User not found');
    });

    it('should preserve unchanged fields', async () => {
      const originalUser = await UsersAPI.getUserById('user-1');
      const originalEmail = originalUser?.email;

      const updatedUser = await UsersAPI.updateProfile('user-1', {
        username: 'new-username',
      });

      expect(updatedUser.email).toBe(originalEmail);
      expect(updatedUser.username).toBe('new-username');
    });
  });
});
