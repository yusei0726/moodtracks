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
