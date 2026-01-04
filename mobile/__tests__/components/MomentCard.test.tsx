import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {MomentCard} from '../../src/components/MomentCard';
import {MomentsAPI} from '../../src/services/api';
import type {Moment} from '../../src/types/database';

jest.mock('../../src/services/api');

describe('MomentCard', () => {
  const mockMoment: Moment = {
    id: 'test-moment-1',
    userId: 'user-1',
    cityName: '東京',
    mediaUrl: 'https://example.com/image.jpg',
    thumbnailUrl: 'https://example.com/thumb.jpg',
    mediaType: 'image',
    timeCategory: 'day',
    latitude: 35.6812,
    longitude: 139.7671,
    reactionCount: 10,
    staticScore: 0.8,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockOnReaction = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render moment image', () => {
    const {getByTestId} = render(
      <MomentCard moment={mockMoment} size={150} onReaction={mockOnReaction} />,
    );

    const image = getByTestId('moment-image');
    expect(image.props.source.uri).toBe(mockMoment.thumbnailUrl);
  });

  it('should display reaction count', () => {
    const {getByText} = render(
      <MomentCard moment={mockMoment} size={150} onReaction={mockOnReaction} />,
    );

    expect(getByText('10')).toBeTruthy();
  });

  it('should add reaction when reaction button is pressed', async () => {
    (MomentsAPI.addReaction as jest.Mock).mockResolvedValue(undefined);

    const {getByTestId} = render(
      <MomentCard moment={mockMoment} size={150} onReaction={mockOnReaction} />,
    );

    const reactionButton = getByTestId('reaction-button');
    fireEvent.press(reactionButton);

    await waitFor(() => {
      expect(MomentsAPI.addReaction).toHaveBeenCalledWith(mockMoment.id);
      expect(mockOnReaction).toHaveBeenCalled();
    });
  });

  it('should remove reaction when already reacted', async () => {
    (MomentsAPI.hasReacted as jest.Mock).mockReturnValue(true);
    (MomentsAPI.removeReaction as jest.Mock).mockResolvedValue(undefined);

    const {getByTestId} = render(
      <MomentCard moment={mockMoment} size={150} onReaction={mockOnReaction} />,
    );

    const reactionButton = getByTestId('reaction-button');
    fireEvent.press(reactionButton);

    await waitFor(() => {
      expect(MomentsAPI.removeReaction).toHaveBeenCalledWith(mockMoment.id);
      expect(mockOnReaction).toHaveBeenCalled();
    });
  });

  it('should apply correct size style', () => {
    const {getByTestId} = render(
      <MomentCard moment={mockMoment} size={200} onReaction={mockOnReaction} />,
    );

    const container = getByTestId('moment-card');
    const containerStyle = Array.isArray(container.props.style)
      ? container.props.style.find((s: any) => s && s.width)
      : container.props.style;

    expect(containerStyle.width).toBe(200);
    expect(containerStyle.height).toBe(200);
  });
});
