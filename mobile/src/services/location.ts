import Geolocation from '@react-native-community/geolocation';
import { Platform } from 'react-native';

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

// Legacy alias for backwards compatibility
export type Coordinates = LocationCoords;

export class LocationService {
  /**
   * Get current location using device GPS
   * @returns Promise with current coordinates
   * @throws Error if permission is denied or location service is unavailable
   */
  static async getCurrentLocation(): Promise<LocationCoords> {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(new Error(error.message));
        },
        {
          enableHighAccuracy: false, // Use coarse location (city level)
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  }

  /**
   * Convert coordinates to city name
   * Mock implementation: Always returns Tokyo
   * In production, this would use a reverse geocoding API (e.g., Google Maps Geocoding API)
   * @param coords Location coordinates
   * @returns Promise with city name
   */
  static async getCityName(coords: LocationCoords): Promise<string> {
    // Mock implementation for UI phase
    // TODO: Integrate with reverse geocoding API in Firebase integration phase

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Always return Tokyo for mock implementation
    return '東京';
  }

  /**
   * Request location permission from user
   * @returns Promise with true if granted, false if denied
   */
  static async requestPermission(): Promise<boolean> {
    if (Platform.OS === 'ios') {
      try {
        const status = await Geolocation.requestAuthorization();
        return status === 'granted';
      } catch (error) {
        console.error('Failed to request location permission:', error);
        return false;
      }
    } else {
      // On Android, permissions are handled at the manifest level
      // For mock phase, we assume permission is granted
      // In production, use PermissionsAndroid API
      return true;
    }
  }
}

// Export legacy function for backwards compatibility
export async function getCurrentLocation(): Promise<Coordinates> {
  return LocationService.getCurrentLocation();
}
