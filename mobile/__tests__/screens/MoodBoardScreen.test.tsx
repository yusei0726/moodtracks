import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {MoodBoardScreen} from '../../src/screens/MoodBoardScreen';
import {MomentsAPI} from '../../src/services/api';

// Mock the API
jest.mock('../../src/services/api');

describe('MoodBoardScreen', () => {
  const mockRoute = {
    params: {
      cityName: '東京',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with city name in header', () => {
    (MomentsAPI.getMoodBoard as jest.Mock).mockResolvedValue([]);

    const {getByText} = render(
      <MoodBoardScreen route={mockRoute} />,
    );

    expect(getByText('東京')).toBeTruthy();
  });

  it('should render time category selector', () => {
    (MomentsAPI.getMoodBoard as jest.Mock).mockResolvedValue([]);

    const {getByText} = render(
      <MoodBoardScreen route={mockRoute} />,
    );

    expect(getByText('朝')).toBeTruthy();
    expect(getByText('昼')).toBeTruthy();
    expect(getByText('夜')).toBeTruthy();
  });

  it('should load moments on mount', async () => {
    const mockMoments = [
      {
        id: '1',
        cityName: '東京',
        timeCategory: 'day',
        reactionCount: 5,
      },
    ];

    (MomentsAPI.getMoodBoard as jest.Mock).mockResolvedValue(mockMoments);

    render(<MoodBoardScreen route={mockRoute} />);

    await waitFor(() => {
      expect(MomentsAPI.getMoodBoard).toHaveBeenCalledWith('東京', 'day');
    });
  });
});
