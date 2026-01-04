import { MediaService } from '../media';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

// Mock react-native-image-picker
jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(),
  launchImageLibrary: jest.fn(),
}));

describe('MediaService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('launchCamera', () => {
    it('should launch camera and return media asset when user takes a photo', async () => {
      const mockResponse = {
        assets: [
          {
            uri: 'file:///path/to/photo.jpg',
            type: 'image/jpeg',
            fileName: 'photo.jpg',
            fileSize: 1024 * 1024, // 1MB
            width: 1920,
            height: 1080,
          },
        ],
      };

      (launchCamera as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await MediaService.launchCamera({ mediaType: 'photo' });

      expect(result).toEqual({
        uri: 'file:///path/to/photo.jpg',
        type: 'image',
        fileName: 'photo.jpg',
        fileSize: 1024 * 1024,
        width: 1920,
        height: 1080,
      });
      expect(launchCamera).toHaveBeenCalledWith({
        mediaType: 'photo',
        saveToPhotos: false,
      });
    });

    it('should launch camera and return media asset when user takes a video', async () => {
      const mockResponse = {
        assets: [
          {
            uri: 'file:///path/to/video.mp4',
            type: 'video/mp4',
            fileName: 'video.mp4',
            fileSize: 5 * 1024 * 1024, // 5MB
            width: 1920,
            height: 1080,
          },
        ],
      };

      (launchCamera as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await MediaService.launchCamera({ mediaType: 'video' });

      expect(result).toEqual({
        uri: 'file:///path/to/video.mp4',
        type: 'video',
        fileName: 'video.mp4',
        fileSize: 5 * 1024 * 1024,
        width: 1920,
        height: 1080,
      });
    });

    it('should return null when user cancels camera', async () => {
      const mockResponse = {
        didCancel: true,
      };

      (launchCamera as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await MediaService.launchCamera({ mediaType: 'photo' });

      expect(result).toBeNull();
    });

    it('should throw error when camera permission is denied', async () => {
      const mockResponse = {
        errorCode: 'camera_unavailable',
        errorMessage: 'Camera permission denied',
      };

      (launchCamera as jest.Mock).mockResolvedValueOnce(mockResponse);

      await expect(
        MediaService.launchCamera({ mediaType: 'photo' })
      ).rejects.toThrow('Camera permission denied');
    });
  });

  describe('launchImageLibrary', () => {
    it('should launch image library and return media asset', async () => {
      const mockResponse = {
        assets: [
          {
            uri: 'file:///path/to/gallery-photo.jpg',
            type: 'image/jpeg',
            fileName: 'gallery-photo.jpg',
            fileSize: 2 * 1024 * 1024, // 2MB
            width: 3840,
            height: 2160,
          },
        ],
      };

      (launchImageLibrary as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await MediaService.launchImageLibrary({
        mediaType: 'mixed',
      });

      expect(result).toEqual({
        uri: 'file:///path/to/gallery-photo.jpg',
        type: 'image',
        fileName: 'gallery-photo.jpg',
        fileSize: 2 * 1024 * 1024,
        width: 3840,
        height: 2160,
      });
      expect(launchImageLibrary).toHaveBeenCalledWith({
        mediaType: 'mixed',
        selectionLimit: 1,
      });
    });

    it('should return null when user cancels gallery selection', async () => {
      const mockResponse = {
        didCancel: true,
      };

      (launchImageLibrary as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await MediaService.launchImageLibrary({
        mediaType: 'photo',
      });

      expect(result).toBeNull();
    });

    it('should throw error when gallery permission is denied', async () => {
      const mockResponse = {
        errorCode: 'permission_denied',
        errorMessage: 'Photo library permission denied',
      };

      (launchImageLibrary as jest.Mock).mockResolvedValueOnce(mockResponse);

      await expect(
        MediaService.launchImageLibrary({ mediaType: 'photo' })
      ).rejects.toThrow('Photo library permission denied');
    });
  });

  describe('validateFileSize', () => {
    it('should return true for file size within limit', () => {
      const asset = {
        uri: 'file:///path/to/photo.jpg',
        type: 'image' as const,
        fileName: 'photo.jpg',
        fileSize: 30 * 1024 * 1024, // 30MB
        width: 1920,
        height: 1080,
      };

      const result = MediaService.validateFileSize(asset, 50);

      expect(result).toBe(true);
    });

    it('should return false for file size exceeding limit', () => {
      const asset = {
        uri: 'file:///path/to/video.mp4',
        type: 'video' as const,
        fileName: 'video.mp4',
        fileSize: 60 * 1024 * 1024, // 60MB
        width: 1920,
        height: 1080,
      };

      const result = MediaService.validateFileSize(asset, 50);

      expect(result).toBe(false);
    });

    it('should return true for file size exactly at limit', () => {
      const asset = {
        uri: 'file:///path/to/photo.jpg',
        type: 'image' as const,
        fileName: 'photo.jpg',
        fileSize: 50 * 1024 * 1024, // exactly 50MB
        width: 1920,
        height: 1080,
      };

      const result = MediaService.validateFileSize(asset, 50);

      expect(result).toBe(true);
    });
  });
});
