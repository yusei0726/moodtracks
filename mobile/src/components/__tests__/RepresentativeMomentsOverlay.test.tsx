/**
 * RepresentativeMomentsOverlay のテスト
 */

import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {RepresentativeMomentsOverlay} from '../RepresentativeMomentsOverlay';
import type {Moment} from '../../types/database';

// Mapbox GL のモック
jest.mock('@rnmapbox/maps', () => ({
  MarkerView: 'MarkerView',
}));

// React Navigation のモック
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

describe('RepresentativeMomentsOverlay', () => {
  const mockMoments: Moment[] = [
    {
      id: 'moment-1',
      userId: 'user-1',
      cityName: '渋谷',
      mediaUrl: 'https://example.com/image1.jpg',
      thumbnailUrl: 'https://example.com/thumb1.jpg',
      mediaType: 'image',
      timeCategory: 'night',
      latitude: 35.6586,
      longitude: 139.7454,
      reactionCount: 50,
      staticScore: 0.9,
      createdAt: new Date('2025-12-20T20:00:00'),
      updatedAt: new Date('2025-12-20T20:00:00'),
    },
    {
      id: 'moment-2',
      userId: 'user-2',
      cityName: '渋谷',
      mediaUrl: 'https://example.com/image2.jpg',
      thumbnailUrl: 'https://example.com/thumb2.jpg',
      mediaType: 'image',
      timeCategory: 'night',
      latitude: 35.6586,
      longitude: 139.7454,
      reactionCount: 30,
      staticScore: 0.8,
      createdAt: new Date('2025-12-20T19:00:00'),
      updatedAt: new Date('2025-12-20T19:00:00'),
    },
    {
      id: 'moment-3',
      userId: 'user-3',
      cityName: '渋谷',
      mediaUrl: 'https://example.com/image3.jpg',
      thumbnailUrl: 'https://example.com/thumb3.jpg',
      mediaType: 'image',
      timeCategory: 'night',
      latitude: 35.6586,
      longitude: 139.7454,
      reactionCount: 20,
      staticScore: 0.7,
      createdAt: new Date('2025-12-20T18:00:00'),
      updatedAt: new Date('2025-12-20T18:00:00'),
    },
  ];

  const coordinate: [number, number] = [139.7454, 35.6586];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('3件の投稿がある場合、正常にレンダリングされる', () => {
    const {UNSAFE_getAllByType} = render(
      <RepresentativeMomentsOverlay moments={mockMoments} coordinate={coordinate} />,
    );

    const markers = UNSAFE_getAllByType('MarkerView');
    expect(markers).toHaveLength(3);
  });

  it('投稿が3件未満の場合、何も表示しない', () => {
    const {UNSAFE_queryAllByType} = render(
      <RepresentativeMomentsOverlay
        moments={mockMoments.slice(0, 2)}
        coordinate={coordinate}
      />,
    );

    const markers = UNSAFE_queryAllByType('MarkerView');
    expect(markers).toHaveLength(0);
  });

  it('投稿が空配列の場合、何も表示しない', () => {
    const {UNSAFE_queryAllByType} = render(
      <RepresentativeMomentsOverlay moments={[]} coordinate={coordinate} />,
    );

    const markers = UNSAFE_queryAllByType('MarkerView');
    expect(markers).toHaveLength(0);
  });

  it('各マーカーが扇状の位置に配置される', () => {
    const {UNSAFE_getAllByType} = render(
      <RepresentativeMomentsOverlay moments={mockMoments} coordinate={coordinate} />,
    );

    const markers = UNSAFE_getAllByType('MarkerView');
    const offsetDistance = 0.002;

    // 左上の位置
    expect(markers[0].props.coordinate[0]).toBeCloseTo(
      coordinate[0] - offsetDistance * 0.8,
      5,
    );
    expect(markers[0].props.coordinate[1]).toBeCloseTo(
      coordinate[1] + offsetDistance * 0.6,
      5,
    );

    // 右上の位置
    expect(markers[1].props.coordinate[0]).toBeCloseTo(
      coordinate[0] + offsetDistance * 0.8,
      5,
    );
    expect(markers[1].props.coordinate[1]).toBeCloseTo(
      coordinate[1] + offsetDistance * 0.6,
      5,
    );

    // 下の位置
    expect(markers[2].props.coordinate[0]).toBeCloseTo(coordinate[0], 5);
    expect(markers[2].props.coordinate[1]).toBeCloseTo(
      coordinate[1] - offsetDistance * 0.8,
      5,
    );
  });

  it('サムネイル画像が表示される', () => {
    const {getAllByTestId} = render(
      <RepresentativeMomentsOverlay moments={mockMoments} coordinate={coordinate} />,
    );

    const images = getAllByTestId(/moment-image-/);
    expect(images).toHaveLength(3);
    expect(images[0].props.source.uri).toBe('https://example.com/thumb1.jpg');
  });

  it('サムネイルがない場合、mediaUrlが使用される', () => {
    const momentsWithoutThumbnail = mockMoments.map(m => ({
      ...m,
      thumbnailUrl: undefined,
    }));

    const {getAllByTestId} = render(
      <RepresentativeMomentsOverlay
        moments={momentsWithoutThumbnail}
        coordinate={coordinate}
      />,
    );

    const images = getAllByTestId(/moment-image-/);
    expect(images[0].props.source.uri).toBe('https://example.com/image1.jpg');
  });

  it('投稿をタップすると個別投稿詳細画面に遷移する', () => {
    const {getAllByTestId} = render(
      <RepresentativeMomentsOverlay moments={mockMoments} coordinate={coordinate} />,
    );

    const firstMoment = getAllByTestId(/moment-touchable-/)[0];
    fireEvent.press(firstMoment);

    expect(mockNavigate).toHaveBeenCalledWith('MomentDetail', {
      momentId: 'moment-1',
    });
  });

  it('投稿が4件以上ある場合、最初の3件のみ表示される', () => {
    const manyMoments = [
      ...mockMoments,
      {
        ...mockMoments[0],
        id: 'moment-4',
      },
    ];

    const {UNSAFE_getAllByType} = render(
      <RepresentativeMomentsOverlay moments={manyMoments} coordinate={coordinate} />,
    );

    const markers = UNSAFE_getAllByType('MarkerView');
    expect(markers).toHaveLength(3);
  });
});
