/**
 * mapStyles.ts のテスト
 */

import {MAPBOX_STYLES, getMapStyle} from '../mapStyles';

describe('mapStyles', () => {
  describe('MAPBOX_STYLES', () => {
    it('カスタムスタイルURLが定義されている', () => {
      expect(MAPBOX_STYLES.custom).toBeDefined();
      expect(MAPBOX_STYLES.custom).toMatch(/^mapbox:\/\/styles\//);
    });

    it('ダークスタイル（フォールバック）が定義されている', () => {
      expect(MAPBOX_STYLES.dark).toBe('mapbox://styles/mapbox/dark-v11');
    });

    it('カスタムスタイルURLが正しい形式である', () => {
      expect(MAPBOX_STYLES.custom).toBe(
        'mapbox://styles/yusei0726/cmjybidse002e01st593k76l7',
      );
    });
  });

  describe('getMapStyle', () => {
    it('カスタムスタイルURLを返す', () => {
      const styleURL = getMapStyle();
      expect(styleURL).toBe(MAPBOX_STYLES.custom);
    });

    it('返り値がMapbox Style URL形式である', () => {
      const styleURL = getMapStyle();
      expect(styleURL).toMatch(/^mapbox:\/\/styles\//);
    });
  });
});
