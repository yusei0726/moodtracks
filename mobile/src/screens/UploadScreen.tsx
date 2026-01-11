/**
 * UploadScreen
 * Camera/gallery integration with preview, metadata input, and upload flow
 *
 * Requirements: 10, 11, 12, 16, 18
 */

import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {MediaService, MediaAsset} from '../services/media';
import {LocationService} from '../services/location';
import {MomentsAPI} from '../services/api';
import {useAuth} from '../contexts/AuthContext';
import type {TimeCategory} from '../types/database';

// Navigation types
type RootStackParamList = {
  Upload: undefined;
  MoodBoard: {cityName: string};
};

type Props = NativeStackScreenProps<RootStackParamList, 'Upload'>;

// Available cities for manual selection
const AVAILABLE_CITIES = ['東京', '大阪', '京都', '横浜', '名古屋', '福岡', '札幌'];

// Time category labels
const TIME_CATEGORIES: {value: TimeCategory; label: string}[] = [
  {value: 'morning', label: '朝 (5:00-11:00)'},
  {value: 'day', label: '昼 (11:00-17:00)'},
  {value: 'night', label: '夜 (17:00-5:00)'},
];

/**
 * Determine time category from current hour
 * Morning: 5:00-10:59, Day: 11:00-16:59, Night: 17:00-4:59
 */
const getTimeCategoryFromHour = (hour: number): TimeCategory => {
  if (hour >= 5 && hour < 11) {
    return 'morning';
  } else if (hour >= 11 && hour < 17) {
    return 'day';
  } else {
    return 'night';
  }
};

export const UploadScreen: React.FC<Props> = ({navigation}) => {
  const {user} = useAuth();

  // Media state
  const [selectedMedia, setSelectedMedia] = useState<MediaAsset | null>(null);
  const [isLoadingMedia, setIsLoadingMedia] = useState(false);

  // Location state
  const [cityName, setCityName] = useState<string>('');
  const [showCitySelector, setShowCitySelector] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Time category state
  const [timeCategory, setTimeCategory] = useState<TimeCategory>(
    getTimeCategoryFromHour(new Date().getHours()),
  );

  // Upload state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Permission/validation errors
  const [mediaError, setMediaError] = useState<string | null>(null);

  /**
   * Handle media selection after camera/gallery
   */
  const handleMediaSelected = useCallback(async (asset: MediaAsset) => {
    // Validate file size (max 50MB)
    if (!MediaService.validateFileSize(asset, 50)) {
      setMediaError('ファイルサイズは50MB以下にしてください');
      return;
    }

    setSelectedMedia(asset);
    setMediaError(null);

    // Try to get location
    setIsLoadingLocation(true);
    try {
      const coords = await LocationService.getCurrentLocation();
      const city = await LocationService.getCityName(coords);
      setCityName(city);
      setShowCitySelector(false);
    } catch (error) {
      console.error('Location error:', error);
      // Show manual city selector on location error
      setShowCitySelector(true);
      setCityName('');
    } finally {
      setIsLoadingLocation(false);
    }
  }, []);

  /**
   * Launch camera to capture photo/video
   */
  const handleCameraPress = useCallback(async () => {
    setIsLoadingMedia(true);
    setMediaError(null);

    try {
      const asset = await MediaService.launchCamera({
        mediaType: 'mixed',
        quality: 0.8,
        videoQuality: 'high',
      });

      if (asset) {
        await handleMediaSelected(asset);
      }
    } catch (error) {
      console.error('Camera error:', error);
      setMediaError('カメラの許可が必要です\n設定 > プライバシー > カメラ から許可してください');
    } finally {
      setIsLoadingMedia(false);
    }
  }, [handleMediaSelected]);

  /**
   * Launch gallery to select existing media
   */
  const handleGalleryPress = useCallback(async () => {
    setIsLoadingMedia(true);
    setMediaError(null);

    try {
      const asset = await MediaService.launchImageLibrary({
        mediaType: 'mixed',
        quality: 0.8,
        videoQuality: 'high',
      });

      if (asset) {
        await handleMediaSelected(asset);
      }
    } catch (error) {
      console.error('Gallery error:', error);
      setMediaError('写真の許可が必要です\n設定 > プライバシー > 写真 から許可してください');
    } finally {
      setIsLoadingMedia(false);
    }
  }, [handleMediaSelected]);

  /**
   * Handle city selection from manual selector
   */
  const handleCitySelect = useCallback((city: string) => {
    setCityName(city);
  }, []);

  /**
   * Handle time category selection
   */
  const handleTimeCategorySelect = useCallback((category: TimeCategory) => {
    setTimeCategory(category);
  }, []);

  /**
   * Handle upload
   */
  const handleUpload = useCallback(async () => {
    if (!selectedMedia || !cityName || !user) {
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const moment = await MomentsAPI.createMoment({
        userId: user.id,
        cityName,
        mediaUrl: selectedMedia.uri,
        thumbnailUrl: selectedMedia.uri,
        mediaType: selectedMedia.type,
        timeCategory,
        latitude: 35.6812, // Default to Tokyo coords for mock
        longitude: 139.7671,
        staticScore: 0,
      });

      // Navigate to MoodBoard on success
      navigation.navigate('MoodBoard', {cityName: moment.cityName});
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('アップロードに失敗しました。もう一度お試しください。');
    } finally {
      setIsUploading(false);
    }
  }, [selectedMedia, cityName, timeCategory, user, navigation]);

  /**
   * Handle retry after upload error
   */
  const handleRetry = useCallback(() => {
    setUploadError(null);
    handleUpload();
  }, [handleUpload]);

  /**
   * Clear selection and start over
   */
  const handleClearSelection = useCallback(() => {
    setSelectedMedia(null);
    setCityName('');
    setShowCitySelector(false);
    setUploadError(null);
    setMediaError(null);
  }, []);

  // Loading state for initial media selection
  if (isLoadingMedia) {
    return (
      <View style={styles.container}>
        <ActivityIndicator
          testID="loading-indicator"
          size="large"
          color="#9B59B6"
        />
        <Text style={styles.loadingText}>メディアを読み込み中...</Text>
      </View>
    );
  }

  // Show selection UI if no media selected
  if (!selectedMedia) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Momentを投稿</Text>
        <Text style={styles.subtitle}>
          写真や動画で街のムードを共有しよう
        </Text>

        {/* Media selection buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            testID="camera-button"
            style={[styles.selectionButton, styles.buttonSpacing]}
            onPress={handleCameraPress}>
            <Text style={styles.buttonIcon}>📷</Text>
            <Text style={styles.buttonText}>カメラ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            testID="gallery-button"
            style={styles.selectionButton}
            onPress={handleGalleryPress}>
            <Text style={styles.buttonIcon}>🖼️</Text>
            <Text style={styles.buttonText}>ギャラリー</Text>
          </TouchableOpacity>
        </View>

        {/* Error message */}
        {mediaError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{mediaError}</Text>
          </View>
        )}
      </View>
    );
  }

  // Preview and metadata input UI
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.previewContainer}>
        {/* Media preview */}
        <Image
          testID="media-preview"
          source={{uri: selectedMedia.uri}}
          style={styles.previewImage}
          resizeMode="cover"
        />

        {/* Clear button */}
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearSelection}>
          <Text style={styles.clearButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Metadata section */}
      <View style={styles.metadataContainer}>
        {/* City */}
        <View style={styles.metadataRow}>
          <Text style={styles.metadataLabel}>場所</Text>
          {isLoadingLocation ? (
            <ActivityIndicator size="small" color="#9B59B6" />
          ) : showCitySelector ? (
            <View testID="city-selector" style={styles.selectorContainer}>
              {AVAILABLE_CITIES.map(city => (
                <TouchableOpacity
                  key={city}
                  style={[
                    styles.selectorItem,
                    cityName === city && styles.selectorItemSelected,
                  ]}
                  onPress={() => handleCitySelect(city)}>
                  <Text
                    style={[
                      styles.selectorItemText,
                      cityName === city && styles.selectorItemTextSelected,
                    ]}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <TouchableOpacity onPress={() => setShowCitySelector(true)}>
              <Text style={styles.metadataValue}>{cityName || '選択してください'}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Time category */}
        <View style={styles.metadataRow}>
          <Text style={styles.metadataLabel}>時間帯</Text>
          <View testID="time-category-selector" style={styles.selectorContainer}>
            {TIME_CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.selectorItem,
                  timeCategory === cat.value && styles.selectorItemSelected,
                ]}
                onPress={() => handleTimeCategorySelect(cat.value)}>
                <Text
                  style={[
                    styles.selectorItemText,
                    timeCategory === cat.value && styles.selectorItemTextSelected,
                  ]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Error message */}
        {(uploadError || mediaError) && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{uploadError || mediaError}</Text>
            {uploadError && (
              <TouchableOpacity testID="retry-button" onPress={handleRetry}>
                <Text style={styles.retryText}>再試行</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Upload button */}
        <TouchableOpacity
          testID="upload-button"
          style={[
            styles.uploadButton,
            (!cityName || isUploading) && styles.uploadButtonDisabled,
          ]}
          onPress={handleUpload}
          disabled={!cityName || isUploading}>
          {isUploading ? (
            <ActivityIndicator
              testID="upload-loading-indicator"
              size="small"
              color="#FFFFFF"
            />
          ) : (
            <Text style={styles.uploadButtonText}>アップロード</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
    padding: 20,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: '#1A1A1D',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#999999',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  selectionButton: {
    width: 140,
    height: 140,
    backgroundColor: '#2A2A2D',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3A3A3D',
  },
  buttonSpacing: {
    marginRight: 20,
  },
  buttonIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#999999',
  },
  previewContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#2A2A2D',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  clearButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  metadataContainer: {
    padding: 20,
  },
  metadataRow: {
    marginBottom: 24,
  },
  metadataLabel: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 8,
  },
  metadataValue: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectorItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#2A2A2D',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3A3A3D',
  },
  selectorItemSelected: {
    backgroundColor: '#9B59B6',
    borderColor: '#9B59B6',
  },
  selectorItemText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  selectorItemTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 14,
    textAlign: 'center',
  },
  retryText: {
    color: '#9B59B6',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 12,
  },
  uploadButton: {
    backgroundColor: '#9B59B6',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  uploadButtonDisabled: {
    backgroundColor: '#4A4A4D',
  },
  uploadButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
