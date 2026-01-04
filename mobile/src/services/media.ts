import {
  launchCamera as rnLaunchCamera,
  launchImageLibrary as rnLaunchImageLibrary,
  ImagePickerResponse,
  CameraOptions,
  ImageLibraryOptions,
} from 'react-native-image-picker';

export interface MediaAsset {
  uri: string;
  type: 'image' | 'video';
  fileName: string;
  fileSize: number;
  width: number;
  height: number;
}

export interface MediaOptions {
  mediaType: 'photo' | 'video' | 'mixed';
  quality?: number; // 0-1
  videoQuality?: 'low' | 'medium' | 'high';
}

export class MediaService {
  /**
   * Launch device camera to capture photo or video
   * @param options Media capture options
   * @returns MediaAsset if successful, null if cancelled
   * @throws Error if permission is denied or camera unavailable
   */
  static async launchCamera(
    options: MediaOptions
  ): Promise<MediaAsset | null> {
    const cameraOptions: CameraOptions = {
      mediaType: options.mediaType,
      saveToPhotos: false,
      quality: options.quality,
      videoQuality: options.videoQuality,
    };

    const response: ImagePickerResponse = await rnLaunchCamera(cameraOptions);

    return this.processImagePickerResponse(response);
  }

  /**
   * Launch image library picker to select existing media
   * @param options Media selection options
   * @returns MediaAsset if successful, null if cancelled
   * @throws Error if permission is denied
   */
  static async launchImageLibrary(
    options: MediaOptions
  ): Promise<MediaAsset | null> {
    const libraryOptions: ImageLibraryOptions = {
      mediaType: options.mediaType,
      selectionLimit: 1,
      quality: options.quality,
      videoQuality: options.videoQuality,
    };

    const response: ImagePickerResponse = await rnLaunchImageLibrary(
      libraryOptions
    );

    return this.processImagePickerResponse(response);
  }

  /**
   * Validate that file size is within the specified limit
   * @param asset Media asset to validate
   * @param maxSizeMB Maximum file size in megabytes
   * @returns true if file size is valid, false otherwise
   */
  static validateFileSize(asset: MediaAsset, maxSizeMB: number): boolean {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    return asset.fileSize <= maxSizeBytes;
  }

  /**
   * Process ImagePickerResponse and convert to MediaAsset
   * @param response Response from react-native-image-picker
   * @returns MediaAsset if successful, null if cancelled
   * @throws Error if there's an error in the response
   */
  private static processImagePickerResponse(
    response: ImagePickerResponse
  ): MediaAsset | null {
    // Handle cancellation
    if (response.didCancel) {
      return null;
    }

    // Handle errors
    if (response.errorCode || response.errorMessage) {
      throw new Error(
        response.errorMessage || `Error code: ${response.errorCode}`
      );
    }

    // Extract asset
    const asset = response.assets?.[0];
    if (!asset || !asset.uri) {
      throw new Error('No media selected');
    }

    // Determine media type from MIME type
    const isVideo = asset.type?.startsWith('video/') ?? false;

    return {
      uri: asset.uri,
      type: isVideo ? 'video' : 'image',
      fileName: asset.fileName || 'unknown',
      fileSize: asset.fileSize || 0,
      width: asset.width || 0,
      height: asset.height || 0,
    };
  }
}
