import { LocationService } from '../location';
import Geolocation from '@react-native-community/geolocation';
import { Platform } from 'react-native';

// Mock @react-native-community/geolocation
jest.mock('@react-native-community/geolocation', () => ({
  getCurrentPosition: jest.fn(),
  requestAuthorization: jest.fn(),
}));

// Mock Platform
jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'ios',
}));

describe('LocationService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCurrentLocation', () => {
    it('should return current coordinates when permission is granted', async () => {
      const mockPosition = {
        coords: {
          latitude: 35.6812,
          longitude: 139.7671,
        },
      };

      (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
        (success) => {
          success(mockPosition);
        }
      );

      const result = await LocationService.getCurrentLocation();

      expect(result).toEqual({
        latitude: 35.6812,
        longitude: 139.7671,
      });
      expect(Geolocation.getCurrentPosition).toHaveBeenCalled();
    });

    it('should throw error when location service is unavailable', async () => {
      const mockError = {
        code: 1,
        message: 'Location service unavailable',
      };

      (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
        (_, error) => {
          error(mockError);
        }
      );

      await expect(LocationService.getCurrentLocation()).rejects.toThrow(
        'Location service unavailable'
      );
    });

    it('should throw error when permission is denied', async () => {
      const mockError = {
        code: 1,
        message: 'User denied Geolocation',
      };

      (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
        (_, error) => {
          error(mockError);
        }
      );

      await expect(LocationService.getCurrentLocation()).rejects.toThrow(
        'User denied Geolocation'
      );
    });

    it('should throw error when position is unavailable', async () => {
      const mockError = {
        code: 2,
        message: 'Position unavailable',
      };

      (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
        (_, error) => {
          error(mockError);
        }
      );

      await expect(LocationService.getCurrentLocation()).rejects.toThrow(
        'Position unavailable'
      );
    });

    it('should throw error when request times out', async () => {
      const mockError = {
        code: 3,
        message: 'Timeout',
      };

      (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
        (_, error) => {
          error(mockError);
        }
      );

      await expect(LocationService.getCurrentLocation()).rejects.toThrow(
        'Timeout'
      );
    });
  });

  describe('getCityName', () => {
    it('should return Tokyo for coordinates in Tokyo area', async () => {
      const coords = {
        latitude: 35.6812,
        longitude: 139.7671,
      };

      const result = await LocationService.getCityName(coords);

      expect(result).toBe('東京');
    });

    it('should return Tokyo for any coordinates (mock implementation)', async () => {
      const coords = {
        latitude: 40.7128,
        longitude: -74.006, // New York coordinates
      };

      const result = await LocationService.getCityName(coords);

      // Mock implementation always returns Tokyo
      expect(result).toBe('東京');
    });

    it('should handle coordinates at boundaries', async () => {
      const coords = {
        latitude: 90,
        longitude: 180,
      };

      const result = await LocationService.getCityName(coords);

      expect(result).toBe('東京');
    });

    it('should handle negative coordinates', async () => {
      const coords = {
        latitude: -33.8688,
        longitude: 151.2093, // Sydney coordinates
      };

      const result = await LocationService.getCityName(coords);

      expect(result).toBe('東京');
    });
  });

  describe('requestPermission', () => {
    it('should return true when permission is granted on iOS', async () => {
      (Geolocation.requestAuthorization as jest.Mock).mockResolvedValue(
        'granted'
      );

      const result = await LocationService.requestPermission();

      expect(result).toBe(true);
      expect(Geolocation.requestAuthorization).toHaveBeenCalled();
    });

    it('should return false when permission is denied on iOS', async () => {
      (Geolocation.requestAuthorization as jest.Mock).mockResolvedValue(
        'denied'
      );

      const result = await LocationService.requestPermission();

      expect(result).toBe(false);
    });

    it('should return false when permission is restricted on iOS', async () => {
      (Geolocation.requestAuthorization as jest.Mock).mockResolvedValue(
        'restricted'
      );

      const result = await LocationService.requestPermission();

      expect(result).toBe(false);
    });

    it('should return true when permission request is granted on Android', async () => {
      // Mock Platform.OS to return 'android'
      (Platform as any).OS = 'android';

      const result = await LocationService.requestPermission();

      // On Android, permission is handled at the manifest level
      // For mock phase, we assume it's granted
      expect(result).toBe(true);
    });
  });
});
