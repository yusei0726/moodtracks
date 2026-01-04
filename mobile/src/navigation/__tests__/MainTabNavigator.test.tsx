/**
 * MainTabNavigator Tests
 * Testing the bottom tab navigation structure
 */

// Mock screens to avoid Mapbox and other native dependencies
jest.mock('../../screens/MapScreen', () => ({
  MapScreen: () => null,
}));
jest.mock('../../screens/UploadScreen', () => ({
  UploadScreen: () => null,
}));
jest.mock('../../screens/ProfileScreen', () => ({
  ProfileScreen: () => null,
}));

import {MainTabNavigator} from '../MainTabNavigator';

describe('MainTabNavigator', () => {
  it('should be defined', () => {
    expect(MainTabNavigator).toBeDefined();
  });

  it('should be a function component', () => {
    expect(typeof MainTabNavigator).toBe('function');
  });
});
