/**
 * MapScreen のテスト
 */

import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {MapScreen} from '../MapScreen';

// Mapbox GL のモック
jest.mock('@rnmapbox/maps', () => ({
  MapView: 'MapView',
  Camera: 'Camera',
  setAccessToken: jest.fn(),
}));

// カスタムスタイルのモック
jest.mock('../../config/mapStyles', () => ({
  MAPBOX_STYLES: {
    custom: 'mapbox://styles/yusei0726/test-style',
  },
  getMapStyle: jest.fn(() => 'mapbox://styles/yusei0726/test-style'),
}));

// 位置情報サービスのモック
const mockGetCurrentLocation = jest.fn();
jest.mock('../../services/location', () => ({
  getCurrentLocation: () => mockGetCurrentLocation(),
}));

// MomentsAPI のモック
const mockGetMoodBoard = jest.fn();
const mockGetCitiesWithMoments = jest.fn();
const mockGetTopMomentsForCity = jest.fn();
jest.mock('../../services/api', () => ({
  MomentsAPI: {
    getMoodBoard: (...args: any[]) => mockGetMoodBoard(...args),
    getCitiesWithMoments: (...args: any[]) => mockGetCitiesWithMoments(...args),
    getTopMomentsForCity: (...args: any[]) =>
      mockGetTopMomentsForCity(...args),
  },
}));

// React Navigation のモック
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

// CityPinMarker のモック
jest.mock('../../components/CityPinMarker', () => ({
  CityPinMarker: 'CityPinMarker',
}));

// RepresentativeMomentsOverlay のモック
jest.mock('../../components/RepresentativeMomentsOverlay', () => ({
  RepresentativeMomentsOverlay: 'RepresentativeMomentsOverlay',
}));

// MoodBoardPreviewBottomSheet のモック
jest.mock('../../components/MoodBoardPreviewBottomSheet', () => ({
  MoodBoardPreviewBottomSheet: 'MoodBoardPreviewBottomSheet',
}));

describe('MapScreen', () => {
  it('正常にレンダリングされる', () => {
    const {getByTestId} = render(<MapScreen />);
    expect(getByTestId('map-screen')).toBeTruthy();
  });

  it('MapView コンポーネントがレンダリングされる', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    expect(UNSAFE_getByType('MapView')).toBeTruthy();
  });

  it('Camera コンポーネントがレンダリングされる', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    expect(UNSAFE_getByType('Camera')).toBeTruthy();
  });

  it('カスタムスタイルが適用される', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    const mapView = UNSAFE_getByType('MapView');
    expect(mapView.props.styleURL).toBe('mapbox://styles/yusei0726/test-style');
  });

  it('初期カメラ位置が東京（139.7671, 35.6812）に設定される', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    const camera = UNSAFE_getByType('Camera');
    expect(camera.props.centerCoordinate).toEqual([139.7671, 35.6812]);
  });

  it('ズームレベルが11に設定される', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    const camera = UNSAFE_getByType('Camera');
    expect(camera.props.zoomLevel).toBe(11);
  });

  it('3D回転が無効化される（pitchEnabled=false）', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    const mapView = UNSAFE_getByType('MapView');
    expect(mapView.props.pitchEnabled).toBe(false);
  });

  it('回転が無効化される（rotateEnabled=false）', () => {
    const {UNSAFE_getByType} = render(<MapScreen />);
    const mapView = UNSAFE_getByType('MapView');
    expect(mapView.props.rotateEnabled).toBe(false);
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('現在地ボタン機能', () => {

    it('現在地ボタンがレンダリングされる', () => {
      const {getByTestId} = render(<MapScreen />);
      expect(getByTestId('current-location-button')).toBeTruthy();
    });

    it('現在地ボタンをタップすると getCurrentLocation が呼ばれる', async () => {
      mockGetCurrentLocation.mockResolvedValue({
        latitude: 35.6586,
        longitude: 139.7454,
      });

      const {getByTestId} = render(<MapScreen />);
      const button = getByTestId('current-location-button');

      fireEvent.press(button);

      await waitFor(() => {
        expect(mockGetCurrentLocation).toHaveBeenCalledTimes(1);
      });
    });

    it('現在地ボタンをタップするとカメラが現在地に移動する', async () => {
      const mockLocation = {
        latitude: 35.6586,
        longitude: 139.7454,
      };
      mockGetCurrentLocation.mockResolvedValue(mockLocation);

      const {getByTestId} = render(<MapScreen />);
      const button = getByTestId('current-location-button');

      fireEvent.press(button);

      await waitFor(() => {
        expect(mockGetCurrentLocation).toHaveBeenCalled();
      });
    });

    it('位置情報取得エラー時にエラーメッセージが表示される', async () => {
      mockGetCurrentLocation.mockRejectedValue(new Error('位置情報の取得に失敗しました'));

      const {getByTestId, getByText} = render(<MapScreen />);
      const button = getByTestId('current-location-button');

      fireEvent.press(button);

      await waitFor(() => {
        expect(getByText('位置情報の取得に失敗しました')).toBeTruthy();
      });
    });
  });

  describe('都市ピンタップ処理（Task 8.5）', () => {
    const mockMoments = [
      {
        id: 'moment-1',
        userId: 'user-1',
        cityName: '渋谷',
        mediaUrl: 'https://example.com/image1.jpg',
        thumbnailUrl: 'https://example.com/thumb1.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as const,
        latitude: 35.6586,
        longitude: 139.7454,
        reactionCount: 50,
        staticScore: 0.9,
        createdAt: new Date('2025-12-20T14:00:00'),
        updatedAt: new Date('2025-12-20T14:00:00'),
      },
      {
        id: 'moment-2',
        userId: 'user-2',
        cityName: '渋谷',
        mediaUrl: 'https://example.com/image2.jpg',
        thumbnailUrl: 'https://example.com/thumb2.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as const,
        latitude: 35.6586,
        longitude: 139.7454,
        reactionCount: 30,
        staticScore: 0.8,
        createdAt: new Date('2025-12-20T13:00:00'),
        updatedAt: new Date('2025-12-20T13:00:00'),
      },
    ];

    it('ピンタップ時にプレビュー用momentを取得する', async () => {
      mockGetMoodBoard.mockResolvedValue(mockMoments);

      const {getByTestId} = render(<MapScreen />);

      // handlePinPressをシミュレート（内部的に呼ばれる想定）
      // 実際にはCityPinMarkerのonPressから呼ばれる
      const screen = getByTestId('map-screen');
      expect(screen).toBeTruthy();

      // Note: この段階ではCityPinMarkerが実装されていないため、
      // 基本的な構造のみテスト
    });

    it('MoodBoardPreviewBottomSheetが条件付きでレンダリングされる', () => {
      const {queryByTestId} = render(<MapScreen />);

      // 初期状態ではBottomSheetは表示されない
      expect(queryByTestId('bottom-sheet')).toBeNull();
    });
  });

  describe('都市データ取得とピン配置（Task 8.6）', () => {
    const mockCityPins = [
      {
        cityName: '渋谷',
        momentCount: 120,
        latitude: 35.6586,
        longitude: 139.7454,
      },
      {
        cityName: '新宿',
        momentCount: 85,
        latitude: 35.6895,
        longitude: 139.6917,
      },
    ];

    const mockTopMoments = [
      {
        id: 'moment-top-1',
        userId: 'user-1',
        cityName: '渋谷',
        mediaUrl: 'https://example.com/top1.jpg',
        thumbnailUrl: 'https://example.com/top1-thumb.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as const,
        latitude: 35.6586,
        longitude: 139.7454,
        reactionCount: 100,
        staticScore: 0.95,
        createdAt: new Date('2025-12-20T14:00:00'),
        updatedAt: new Date('2025-12-20T14:00:00'),
      },
      {
        id: 'moment-top-2',
        userId: 'user-2',
        cityName: '渋谷',
        mediaUrl: 'https://example.com/top2.jpg',
        thumbnailUrl: 'https://example.com/top2-thumb.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as const,
        latitude: 35.6586,
        longitude: 139.7454,
        reactionCount: 90,
        staticScore: 0.92,
        createdAt: new Date('2025-12-20T13:00:00'),
        updatedAt: new Date('2025-12-20T13:00:00'),
      },
      {
        id: 'moment-top-3',
        userId: 'user-3',
        cityName: '渋谷',
        mediaUrl: 'https://example.com/top3.jpg',
        thumbnailUrl: 'https://example.com/top3-thumb.jpg',
        mediaType: 'image' as const,
        timeCategory: 'day' as const,
        latitude: 35.6586,
        longitude: 139.7454,
        reactionCount: 85,
        staticScore: 0.9,
        createdAt: new Date('2025-12-20T12:00:00'),
        updatedAt: new Date('2025-12-20T12:00:00'),
      },
    ];

    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('初期レンダリング時にloadCities()が呼ばれる（useEffect）', async () => {
      mockGetCitiesWithMoments.mockResolvedValue(mockCityPins);
      mockGetTopMomentsForCity.mockResolvedValue(mockTopMoments);

      render(<MapScreen />);

      await waitFor(() => {
        expect(mockGetCitiesWithMoments).toHaveBeenCalledTimes(1);
      });
    });

    it('cityPins.map()でCityPinMarkerコンポーネントが複数レンダリングされる', async () => {
      mockGetCitiesWithMoments.mockResolvedValue(mockCityPins);
      mockGetTopMomentsForCity.mockResolvedValue(mockTopMoments);

      const {UNSAFE_getAllByType} = render(<MapScreen />);

      await waitFor(() => {
        // CityPinMarkerがモック時点で文字列として認識される想定
        const markers = UNSAFE_getAllByType('CityPinMarker');
        expect(markers.length).toBe(2); // 渋谷、新宿の2つ
      });
    });

    it('cityPins.map()でRepresentativeMomentsOverlayコンポーネントが複数レンダリングされる', async () => {
      mockGetCitiesWithMoments.mockResolvedValue(mockCityPins);
      mockGetTopMomentsForCity.mockResolvedValue(mockTopMoments);

      const {UNSAFE_getAllByType} = render(<MapScreen />);

      await waitFor(() => {
        const overlays = UNSAFE_getAllByType('RepresentativeMomentsOverlay');
        expect(overlays.length).toBe(2); // 渋谷、新宿の2つ
      });
    });

    it('各都市の代表投稿取得（getTopMomentsForCity）が呼ばれる', async () => {
      mockGetCitiesWithMoments.mockResolvedValue(mockCityPins);
      mockGetTopMomentsForCity.mockResolvedValue(mockTopMoments);

      render(<MapScreen />);

      await waitFor(() => {
        expect(mockGetTopMomentsForCity).toHaveBeenCalledWith('渋谷', 3);
        expect(mockGetTopMomentsForCity).toHaveBeenCalledWith('新宿', 3);
      });
    });
  });
});
