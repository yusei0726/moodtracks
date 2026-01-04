/**
 * UploadScreen Tests
 * Testing camera/gallery selection, preview, metadata input, and upload flow
 */

// Mock dependencies before imports
jest.mock('../../services/media', () => ({
  MediaService: {
    launchCamera: jest.fn(),
    launchImageLibrary: jest.fn(),
    validateFileSize: jest.fn(),
  },
}));

jest.mock('../../services/location', () => ({
  LocationService: {
    getCurrentLocation: jest.fn(),
    getCityName: jest.fn(),
    requestPermission: jest.fn(),
  },
}));

jest.mock('../../services/api', () => ({
  MomentsAPI: {
    createMoment: jest.fn(),
  },
}));

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: jest.fn(() => ({
    user: {id: 'mock-user-id', username: 'TestUser'},
    isAuthenticated: true,
  })),
}));

import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {UploadScreen} from '../UploadScreen';
import {MediaService} from '../../services/media';
import {LocationService} from '../../services/location';
import {MomentsAPI} from '../../services/api';

describe('UploadScreen', () => {
  const mockNavigation = {
    navigate: jest.fn(),
    goBack: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    reset: jest.fn(),
    setParams: jest.fn(),
    dispatch: jest.fn(),
    isFocused: jest.fn(),
    canGoBack: jest.fn(),
    getParent: jest.fn(),
    getState: jest.fn(),
    setOptions: jest.fn(),
  } as any;

  const mockRoute = {
    params: {},
    key: 'test-key',
    name: 'Upload' as const,
  };

  const mockMediaAsset = {
    uri: 'file:///path/to/image.jpg',
    type: 'image' as const,
    fileName: 'image.jpg',
    fileSize: 1024 * 1024, // 1MB
    width: 1080,
    height: 1920,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (MediaService.validateFileSize as jest.Mock).mockReturnValue(true);
    (LocationService.requestPermission as jest.Mock).mockResolvedValue(true);
    (LocationService.getCurrentLocation as jest.Mock).mockResolvedValue({
      latitude: 35.6812,
      longitude: 139.7671,
    });
    (LocationService.getCityName as jest.Mock).mockResolvedValue('東京');
  });

  describe('Task 7.1: Basic Structure', () => {
    it('should be defined', () => {
      expect(UploadScreen).toBeDefined();
    });

    it('should render camera button', () => {
      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      expect(getByTestId('camera-button')).toBeTruthy();
    });

    it('should render gallery button', () => {
      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      expect(getByTestId('gallery-button')).toBeTruthy();
    });

    it('should call MediaService.launchCamera when camera button is pressed', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(MediaService.launchCamera).toHaveBeenCalledWith({
          mediaType: 'mixed',
          quality: 0.8,
          videoQuality: 'high',
        });
      });
    });

    it('should call MediaService.launchImageLibrary when gallery button is pressed', async () => {
      (MediaService.launchImageLibrary as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('gallery-button'));

      await waitFor(() => {
        expect(MediaService.launchImageLibrary).toHaveBeenCalledWith({
          mediaType: 'mixed',
          quality: 0.8,
          videoQuality: 'high',
        });
      });
    });

    it('should display preview after media selection', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId, queryByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      // Initially no preview
      expect(queryByTestId('media-preview')).toBeNull();

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('media-preview')).toBeTruthy();
      });
    });
  });

  describe('Task 7.2: Location and Time Category Auto-detection', () => {
    it('should detect current location after media selection', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(LocationService.getCurrentLocation).toHaveBeenCalled();
        expect(LocationService.getCityName).toHaveBeenCalled();
      });
    });

    it('should display detected city name', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId, getByText} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByText('東京')).toBeTruthy();
      });
    });

    it('should auto-detect time category based on current time', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        // Time category selector should be visible
        expect(getByTestId('time-category-selector')).toBeTruthy();
      });
    });

    it('should allow manual city selection when location permission denied', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (LocationService.getCurrentLocation as jest.Mock).mockRejectedValue(
        new Error('Location permission denied'),
      );

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('city-selector')).toBeTruthy();
      });
    });

    it('should allow manual time category override', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('time-category-selector')).toBeTruthy();
      });
    });
  });

  describe('Task 7.3: Upload Process', () => {
    it('should display upload button after preview', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('upload-button')).toBeTruthy();
      });
    });

    it('should call MomentsAPI.createMoment when upload button is pressed', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (MomentsAPI.createMoment as jest.Mock).mockResolvedValue({
        id: 'new-moment-id',
        cityName: '東京',
      });

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('upload-button')).toBeTruthy();
      });

      fireEvent.press(getByTestId('upload-button'));

      await waitFor(() => {
        expect(MomentsAPI.createMoment).toHaveBeenCalled();
      });
    });

    it('should display loading indicator during upload', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (MomentsAPI.createMoment as jest.Mock).mockImplementation(
        () => new Promise(resolve => setTimeout(resolve, 1000)),
      );

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('upload-button')).toBeTruthy();
      });

      fireEvent.press(getByTestId('upload-button'));

      await waitFor(() => {
        expect(getByTestId('upload-loading-indicator')).toBeTruthy();
      });
    });

    it('should navigate to MoodBoard after successful upload', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (MomentsAPI.createMoment as jest.Mock).mockResolvedValue({
        id: 'new-moment-id',
        cityName: '東京',
      });

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('upload-button')).toBeTruthy();
      });

      fireEvent.press(getByTestId('upload-button'));

      await waitFor(() => {
        expect(mockNavigation.navigate).toHaveBeenCalledWith('MoodBoard', {
          cityName: '東京',
        });
      });
    });
  });

  describe('Task 7.4: Error Handling', () => {
    it('should display error when file size exceeds 50MB', async () => {
      const largeMediaAsset = {
        ...mockMediaAsset,
        fileSize: 60 * 1024 * 1024, // 60MB
      };
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(largeMediaAsset);
      (MediaService.validateFileSize as jest.Mock).mockReturnValue(false);

      const {getByTestId, getByText} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByText(/50MB/)).toBeTruthy();
      });
    });

    it('should display error when camera permission denied', async () => {
      (MediaService.launchCamera as jest.Mock).mockRejectedValue(
        new Error('Camera permission denied'),
      );

      const {getByTestId, getByText} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        // Japanese error message contains "拒否" (denied)
        expect(getByText(/拒否/)).toBeTruthy();
      });
    });

    it('should display fallback manual city selector when location denied', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (LocationService.getCurrentLocation as jest.Mock).mockRejectedValue(
        new Error('Location permission denied'),
      );

      const {getByTestId} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('city-selector')).toBeTruthy();
      });
    });

    it('should display error and retry option when upload fails', async () => {
      (MediaService.launchCamera as jest.Mock).mockResolvedValue(mockMediaAsset);
      (MomentsAPI.createMoment as jest.Mock).mockRejectedValue(
        new Error('Upload failed'),
      );

      const {getByTestId, getByText} = render(
        <UploadScreen route={mockRoute} navigation={mockNavigation} />,
      );

      fireEvent.press(getByTestId('camera-button'));

      await waitFor(() => {
        expect(getByTestId('upload-button')).toBeTruthy();
      });

      fireEvent.press(getByTestId('upload-button'));

      await waitFor(() => {
        // Japanese error message contains "失敗" (failed)
        expect(getByText(/失敗/)).toBeTruthy();
        expect(getByTestId('retry-button')).toBeTruthy();
      });
    });
  });
});
