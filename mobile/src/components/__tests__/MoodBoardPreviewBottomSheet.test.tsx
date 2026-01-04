/**
 * MoodBoardPreviewBottomSheet のテスト
 */

import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {MoodBoardPreviewBottomSheet} from '../MoodBoardPreviewBottomSheet';
import type {Moment} from '../../types/database';

describe('MoodBoardPreviewBottomSheet', () => {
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

  const mockOnClose = jest.fn();
  const mockOnNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('正常にレンダリングされる', () => {
    const {getByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    expect(getByTestId('bottom-sheet')).toBeTruthy();
  });

  it('街名が表示される', () => {
    const {getByText} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    expect(getByText('渋谷')).toBeTruthy();
  });

  it('投稿数が表示される', () => {
    const {getByText} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    expect(getByText('42件のmoment')).toBeTruthy();
  });

  it('ハンドルバーが表示される', () => {
    const {getByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    expect(getByTestId('bottom-sheet-handle')).toBeTruthy();
  });

  it('プレビュー画像が表示される', () => {
    const {getAllByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const images = getAllByTestId(/preview-image-/);
    expect(images).toHaveLength(3);
    expect(images[0].props.source.uri).toBe('https://example.com/thumb1.jpg');
  });

  it('重なり合うレイアウトが適用される（最初以外はmarginLeft: -30）', () => {
    const {getAllByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const items = getAllByTestId(/preview-item-/);
    expect(items).toHaveLength(3);

    // 最初のアイテムはmarginLeft: 0
    expect(items[0].props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({marginLeft: 0}),
      ]),
    );

    // 2番目以降はmarginLeft: -30
    expect(items[1].props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({marginLeft: -30}),
      ]),
    );
  });

  it('「ムードボードを見る」ボタンが表示される', () => {
    const {getByText} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    expect(getByText('ムードボードを見る')).toBeTruthy();
  });

  it('「ムードボードを見る」ボタンをタップすると onNavigate が呼ばれる', () => {
    const {getByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const button = getByTestId('navigate-button');
    fireEvent.press(button);

    expect(mockOnNavigate).toHaveBeenCalledTimes(1);
  });

  it('オーバーレイをタップすると onClose が呼ばれる', () => {
    const {getByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const overlay = getByTestId('bottom-sheet-overlay');
    fireEvent.press(overlay);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('シート内をタップしても onClose は呼ばれない', () => {
    const {getByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const sheet = getByTestId('bottom-sheet');
    fireEvent.press(sheet);

    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('5件以上のmomentがある場合、すべて表示される', () => {
    const manyMoments = [
      ...mockMoments,
      {...mockMoments[0], id: 'moment-4'},
      {...mockMoments[0], id: 'moment-5'},
    ];

    const {getAllByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={manyMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const images = getAllByTestId(/preview-image-/);
    expect(images).toHaveLength(5);
  });

  it('グラデーションオーバーレイが各画像に表示される', () => {
    const {getAllByTestId} = render(
      <MoodBoardPreviewBottomSheet
        cityName="渋谷"
        momentCount={42}
        moments={mockMoments}
        onClose={mockOnClose}
        onNavigate={mockOnNavigate}
      />,
    );

    const overlays = getAllByTestId(/image-overlay-/);
    expect(overlays).toHaveLength(3);
  });
});
