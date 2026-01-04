import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import Video, { OnLoadData, OnProgressData } from 'react-native-video';
import Slider from '@react-native-community/slider';

export interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  autoPlay?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  thumbnailUrl,
  autoPlay = false,
}) => {
  const videoRef = useRef<Video>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [wasPlayingBeforeSeek, setWasPlayingBeforeSeek] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(!!thumbnailUrl);

  // Handle video load
  const handleLoad = (data: OnLoadData) => {
    setDuration(data.duration);
  };

  // Handle video progress
  const handleProgress = (data: OnProgressData) => {
    if (!isSeeking) {
      setCurrentTime(data.currentTime);
    }
  };

  // Handle video end
  const handleEnd = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.seek(0);
    }
  };

  // Handle video error
  const handleError = (error: any) => {
    console.error('Video error:', error);
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (showThumbnail) {
      setShowThumbnail(false);
    }
  };

  // Handle seeking start
  const handleSeekStart = () => {
    setIsSeeking(true);
    setWasPlayingBeforeSeek(isPlaying);
    setIsPlaying(false);
  };

  // Handle seeking complete
  const handleSeekComplete = (value: number) => {
    setIsSeeking(false);
    if (videoRef.current) {
      videoRef.current.seek(value);
    }
    setCurrentTime(value);
    if (wasPlayingBeforeSeek) {
      setIsPlaying(true);
    }
  };

  // Handle slider value change
  const handleSliderValueChange = (value: number) => {
    setCurrentTime(value);
  };

  // Format time as MM:SS or HH:MM:SS
  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`;
    } else {
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
  };

  return (
    <View style={styles.container}>
      {/* Video Component */}
      <Video
        ref={videoRef}
        source={{ uri: videoUrl }}
        style={styles.video}
        paused={!isPlaying}
        onLoad={handleLoad}
        onProgress={handleProgress}
        onEnd={handleEnd}
        onError={handleError}
        resizeMode="contain"
        testID="video-component"
      />

      {/* Thumbnail Overlay */}
      {showThumbnail && thumbnailUrl && (
        <Image
          source={{ uri: thumbnailUrl }}
          style={styles.thumbnail}
          testID="video-thumbnail"
        />
      )}

      {/* Controls Overlay */}
      <View style={styles.controlsContainer}>
        {/* Play/Pause Button */}
        <TouchableOpacity
          style={styles.playPauseButton}
          onPress={togglePlayPause}
          testID={isPlaying ? 'pause-button' : 'play-button'}
        >
          <Text style={styles.playPauseText}>{isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Slider
            style={styles.slider}
            value={currentTime}
            minimumValue={0}
            maximumValue={duration || 1}
            minimumTrackTintColor="#A855F7"
            maximumTrackTintColor="#4B5563"
            thumbTintColor="#A855F7"
            onSlidingStart={handleSeekStart}
            onSlidingComplete={handleSeekComplete}
            onValueChange={handleSliderValueChange}
            testID="seek-slider"
          />

          {/* Time Display */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeText} testID="current-time">
              {formatTime(currentTime)}
            </Text>
            <Text style={styles.timeText}>/</Text>
            <Text style={styles.timeText} testID="duration">
              {formatTime(duration)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  thumbnail: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    resizeMode: 'cover',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  playPauseButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(168, 85, 247, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  playPauseText: {
    fontSize: 24,
    color: '#FFF',
  },
  progressContainer: {
    width: '100%',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  timeText: {
    color: '#FFF',
    fontSize: 12,
    marginHorizontal: 4,
  },
});
