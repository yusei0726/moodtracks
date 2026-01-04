/**
 * CityPinMarker のテスト
 */

import React from 'react';
import {render} from '@testing-library/react-native';
import {CityPinMarker} from '../CityPinMarker';

// Mapbox GL のモック
jest.mock('@rnmapbox/maps', () => ({
  PointAnnotation: 'PointAnnotation',
}));

describe('CityPinMarker', () => {
  const defaultProps = {
    cityName: '渋谷',
    momentCount: 25,
    coordinate: [139.7016, 35.6598] as [number, number],
    onPress: jest.fn(),
  };

  it('正常にレンダリングされる', () => {
    const {getByTestId} = render(<CityPinMarker {...defaultProps} />);
    expect(getByTestId('city-pin-marker')).toBeTruthy();
  });

  it('投稿数が表示される', () => {
    const {getByText} = render(<CityPinMarker {...defaultProps} />);
    expect(getByText('25')).toBeTruthy();
  });

  it('PointAnnotation コンポーネントがレンダリングされる', () => {
    const {UNSAFE_getByType} = render(<CityPinMarker {...defaultProps} />);
    const pointAnnotation = UNSAFE_getByType('PointAnnotation');
    expect(pointAnnotation).toBeTruthy();
  });

  it('PointAnnotation に正しい座標が渡される', () => {
    const {UNSAFE_getByType} = render(<CityPinMarker {...defaultProps} />);
    const pointAnnotation = UNSAFE_getByType('PointAnnotation');
    expect(pointAnnotation.props.coordinate).toEqual([139.7016, 35.6598]);
  });

  it('PointAnnotation に正しい ID が設定される', () => {
    const {UNSAFE_getByType} = render(<CityPinMarker {...defaultProps} />);
    const pointAnnotation = UNSAFE_getByType('PointAnnotation');
    expect(pointAnnotation.props.id).toBe('pin-渋谷');
  });

  describe('動的サイズ計算', () => {
    it('投稿数5件の場合、サイズは34px（baseSize 30 + 5 * 0.8）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={5} />,
      );
      const marker = getByTestId('pin-marker');
      // 5 * 0.8 = 4, 30 + 4 = 34
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: 34,
            height: 34,
            borderRadius: 17,
          }),
        ]),
      );
    });

    it('投稿数50件の場合、サイズは70px（baseSize 30 + 50 * 0.8）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={50} />,
      );
      const marker = getByTestId('pin-marker');
      // 50 * 0.8 = 40, 30 + 40 = 70
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: 70,
            height: 70,
            borderRadius: 35,
          }),
        ]),
      );
    });

    it('投稿数が多すぎる場合、サイズは最大80pxに制限される', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={200} />,
      );
      const marker = getByTestId('pin-marker');
      // 200 * 0.8 = 160, 30 + 160 = 190 だが max 80
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: 80,
            height: 80,
            borderRadius: 40,
          }),
        ]),
      );
    });
  });

  describe('色調変化', () => {
    it('投稿数5件の場合、紫色が適用される（count < 10）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={5} />,
      );
      const marker = getByTestId('pin-marker');
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: 'rgba(139, 92, 246, 0.9)',
          }),
        ]),
      );
    });

    it('投稿数25件の場合、ピンク色が適用される（10 <= count < 50）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={25} />,
      );
      const marker = getByTestId('pin-marker');
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: 'rgba(236, 72, 153, 0.9)',
          }),
        ]),
      );
    });

    it('投稿数75件の場合、オレンジ色が適用される（50 <= count < 100）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={75} />,
      );
      const marker = getByTestId('pin-marker');
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: 'rgba(251, 146, 60, 0.9)',
          }),
        ]),
      );
    });

    it('投稿数150件の場合、金色が適用される（count >= 100）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={150} />,
      );
      const marker = getByTestId('pin-marker');
      expect(marker.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: 'rgba(251, 191, 36, 0.95)',
          }),
        ]),
      );
    });
  });

  describe('グロー効果', () => {
    it('グロー要素がレンダリングされる', () => {
      const {getByTestId} = render(<CityPinMarker {...defaultProps} />);
      expect(getByTestId('pin-glow')).toBeTruthy();
    });

    it('投稿数に応じてグローの強度が変化する（momentCount * 0.1）', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={50} />,
      );
      const glow = getByTestId('pin-glow');
      const marker = getByTestId('pin-marker');

      // marker size: 30 + 50 * 0.8 = 70
      // glow intensity: 50 * 0.1 = 5
      // glow size: 70 + 5 * 2 = 80
      expect(glow.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: 80,
            height: 80,
            borderRadius: 40,
          }),
        ]),
      );
    });

    it('グロー強度は最大20に制限される', () => {
      const {getByTestId} = render(
        <CityPinMarker {...defaultProps} momentCount={300} />,
      );
      const glow = getByTestId('pin-glow');

      // marker size: 80 (max)
      // glow intensity: 300 * 0.1 = 30 だが max 20
      // glow size: 80 + 20 * 2 = 120
      expect(glow.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: 120,
            height: 120,
            borderRadius: 60,
          }),
        ]),
      );
    });
  });
});
