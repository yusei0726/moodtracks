/**
 * CityPinMarker Memoization Tests
 * Tests to verify React.memo optimization
 */

import {CityPinMarker} from '../CityPinMarker';

// Mock Mapbox to avoid import issues in test environment
jest.mock('@rnmapbox/maps', () => ({
  PointAnnotation: 'PointAnnotation',
}));

describe('CityPinMarker - Memoization', () => {
  it('should be a memoized component', () => {
    // CityPinMarker should be wrapped with React.memo
    expect(CityPinMarker).toBeDefined();
    // Check if it has the memo properties
    const hasMemoProp =
      (CityPinMarker as any).$$typeof !== undefined ||
      (CityPinMarker as any).type !== undefined;
    expect(hasMemoProp).toBe(true);
  });
});
