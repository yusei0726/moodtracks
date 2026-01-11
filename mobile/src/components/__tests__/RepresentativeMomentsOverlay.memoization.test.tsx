/**
 * RepresentativeMomentsOverlay Memoization Tests
 * Tests to verify React.memo optimization
 */

import {RepresentativeMomentsOverlay} from '../RepresentativeMomentsOverlay';

// Mock Mapbox and navigation to avoid import issues in test environment
jest.mock('@rnmapbox/maps', () => ({
  MarkerView: 'MarkerView',
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({navigate: jest.fn()}),
}));

describe('RepresentativeMomentsOverlay - Memoization', () => {
  it('should be a memoized component', () => {
    // RepresentativeMomentsOverlay should be wrapped with React.memo
    expect(RepresentativeMomentsOverlay).toBeDefined();
    // Check if it has the memo properties
    const hasMemoProp =
      (RepresentativeMomentsOverlay as any).$$typeof !== undefined ||
      (RepresentativeMomentsOverlay as any).type !== undefined;
    expect(hasMemoProp).toBe(true);
  });
});
