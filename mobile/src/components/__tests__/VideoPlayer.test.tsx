import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { VideoPlayer } from '../VideoPlayer';

// Mock react-native-video
jest.mock('react-native-video', () => {
  const React = require('react');
  return React.forwardRef((props: any, ref: any) => {
    const MockVideo = require('react-native').View;
    return <MockVideo testID="video-component" {...props} />;
  });
});

// Mock @react-native-community/slider
jest.mock('@react-native-community/slider', () => {
  const React = require('react');
  const { View } = require('react-native');
  return (props: any) => <View testID="seek-slider" {...props} />;
});

describe('VideoPlayer', () => {
  const defaultProps = {
    videoUrl: 'https://example.com/video.mp4',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render video component with correct source', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');
      expect(video).toBeTruthy();
      expect(video.props.source).toEqual({ uri: defaultProps.videoUrl });
    });

    it('should render play button when video is paused', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const playButton = getByTestId('play-button');
      expect(playButton).toBeTruthy();
    });

    it('should render pause button when video is playing', () => {
      const { getByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      const pauseButton = getByTestId('pause-button');
      expect(pauseButton).toBeTruthy();
    });

    it('should render current time display', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const currentTime = getByTestId('current-time');
      expect(currentTime).toBeTruthy();
      expect(currentTime.props.children).toBe('0:00');
    });

    it('should render duration display', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const duration = getByTestId('duration');
      expect(duration).toBeTruthy();
      expect(duration.props.children).toBe('0:00');
    });

    it('should render seek slider', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const slider = getByTestId('seek-slider');
      expect(slider).toBeTruthy();
    });

    it('should render thumbnail when provided', () => {
      const props = {
        ...defaultProps,
        thumbnailUrl: 'https://example.com/thumbnail.jpg',
      };

      const { getByTestId } = render(<VideoPlayer {...props} />);

      const thumbnail = getByTestId('video-thumbnail');
      expect(thumbnail).toBeTruthy();
      expect(thumbnail.props.source).toEqual({ uri: props.thumbnailUrl });
    });
  });

  describe('Play/Pause Control', () => {
    it('should toggle playing state when play button is pressed', () => {
      const { getByTestId, queryByTestId } = render(
        <VideoPlayer {...defaultProps} />
      );

      // Initially paused
      expect(getByTestId('play-button')).toBeTruthy();

      // Press play
      fireEvent.press(getByTestId('play-button'));

      // Should show pause button
      expect(queryByTestId('play-button')).toBeNull();
      expect(getByTestId('pause-button')).toBeTruthy();
    });

    it('should toggle playing state when pause button is pressed', () => {
      const { getByTestId, queryByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      // Initially playing
      expect(getByTestId('pause-button')).toBeTruthy();

      // Press pause
      fireEvent.press(getByTestId('pause-button'));

      // Should show play button
      expect(queryByTestId('pause-button')).toBeNull();
      expect(getByTestId('play-button')).toBeTruthy();
    });

    it('should auto play when autoPlay prop is true', () => {
      const { getByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      const video = getByTestId('video-component');
      expect(video.props.paused).toBe(false);
    });

    it('should not auto play when autoPlay prop is false', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');
      expect(video.props.paused).toBe(true);
    });
  });

  describe('Progress Tracking', () => {
    it('should update current time display on progress', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      // Simulate progress update
      fireEvent(video, 'progress', {
        currentTime: 65.5, // 1:05.5
        playableDuration: 120,
        seekableDuration: 120,
      });

      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('1:05');
    });

    it('should update slider value on progress', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      // Simulate video load with duration
      fireEvent(video, 'load', {
        duration: 120,
        naturalSize: { width: 1920, height: 1080 },
      });

      // Simulate progress update
      fireEvent(video, 'progress', {
        currentTime: 60,
        playableDuration: 120,
        seekableDuration: 120,
      });

      const slider = getByTestId('seek-slider');
      expect(slider.props.value).toBe(60);
    });

    it('should update duration display on load', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      // Simulate video load with duration
      fireEvent(video, 'load', {
        duration: 185, // 3:05
        naturalSize: { width: 1920, height: 1080 },
      });

      const duration = getByTestId('duration');
      expect(duration.props.children).toBe('3:05');
    });
  });

  describe('Seeking', () => {
    it('should seek to new position when slider value changes', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');
      const slider = getByTestId('seek-slider');

      // Load video first
      fireEvent(video, 'load', {
        duration: 120,
        naturalSize: { width: 1920, height: 1080 },
      });

      // Seek to 30 seconds
      fireEvent(slider, 'slidingComplete', 30);

      // Current time should be updated to seek position
      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('0:30');
    });

    it('should pause video while seeking', () => {
      const { getByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      const slider = getByTestId('seek-slider');

      // Start seeking
      fireEvent(slider, 'slidingStart');

      const video = getByTestId('video-component');
      expect(video.props.paused).toBe(true);
    });

    it('should resume video after seeking if it was playing', () => {
      const { getByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      const slider = getByTestId('seek-slider');

      // Start seeking
      fireEvent(slider, 'slidingStart');

      // Complete seeking
      fireEvent(slider, 'slidingComplete', 30);

      const video = getByTestId('video-component');
      expect(video.props.paused).toBe(false);
    });
  });

  describe('Video End', () => {
    it('should reset to beginning when video ends', () => {
      const { getByTestId } = render(
        <VideoPlayer {...defaultProps} autoPlay />
      );

      const video = getByTestId('video-component');

      // Simulate video end
      fireEvent(video, 'end');

      // Should show play button (paused state)
      expect(getByTestId('play-button')).toBeTruthy();

      // Current time should be reset
      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('0:00');
    });
  });

  describe('Error Handling', () => {
    it('should handle video load error', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      // Simulate error
      const consoleError = jest.spyOn(console, 'error').mockImplementation();
      fireEvent(video, 'error', { error: { code: 'MEDIA_ERR_SRC_NOT_SUPPORTED' } });

      expect(consoleError).toHaveBeenCalledWith(
        'Video error:',
        expect.any(Object)
      );

      consoleError.mockRestore();
    });
  });

  describe('Time Formatting', () => {
    it('should format time correctly for seconds only', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      fireEvent(video, 'progress', {
        currentTime: 45,
        playableDuration: 120,
        seekableDuration: 120,
      });

      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('0:45');
    });

    it('should format time correctly for minutes and seconds', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      fireEvent(video, 'progress', {
        currentTime: 125,
        playableDuration: 180,
        seekableDuration: 180,
      });

      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('2:05');
    });

    it('should format time correctly for hours', () => {
      const { getByTestId } = render(<VideoPlayer {...defaultProps} />);

      const video = getByTestId('video-component');

      fireEvent(video, 'progress', {
        currentTime: 3665, // 1:01:05
        playableDuration: 7200,
        seekableDuration: 7200,
      });

      const currentTime = getByTestId('current-time');
      expect(currentTime.props.children).toBe('1:01:05');
    });
  });
});
