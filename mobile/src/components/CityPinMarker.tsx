/**
 * CityPinMarker - 都市ピンマーカーコンポーネント
 *
 * 投稿数に応じた動的サイズ・色・グロー効果を持つマーカー
 * 世界観を表現するリッチUIデザイン
 */

import React, {memo} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import MapboxGL from '@rnmapbox/maps';

interface Props {
  cityName: string;
  momentCount: number;
  coordinate: [number, number]; // [longitude, latitude]
  onPress: () => void;
}

const CityPinMarkerComponent: React.FC<Props> = ({
  cityName,
  momentCount,
  coordinate,
  onPress,
}) => {
  // 投稿数に応じた動的サイズ計算（最小30px、最大80px）
  const baseSize = 30;
  const maxSize = 80;
  const size = Math.min(baseSize + momentCount * 0.8, maxSize);

  // 投稿数に応じた色調変化（少ない: 青紫、多い: 金色）
  const getMarkerColor = (count: number): string => {
    if (count < 10) return 'rgba(139, 92, 246, 0.9)'; // 紫
    if (count < 50) return 'rgba(236, 72, 153, 0.9)'; // ピンク
    if (count < 100) return 'rgba(251, 146, 60, 0.9)'; // オレンジ
    return 'rgba(251, 191, 36, 0.95)'; // 金色
  };

  // グロー効果の強度（投稿数が多いほど強い）
  const glowIntensity = Math.min(momentCount * 0.1, 20);

  return (
    <MapboxGL.PointAnnotation
      id={`pin-${cityName}`}
      coordinate={coordinate}
      onSelected={onPress}>
      <Pressable onPress={onPress}>
        <View style={styles.markerContainer} testID="city-pin-marker">
          {/* グロー効果（外側） */}
          <View
            testID="pin-glow"
            style={[
              styles.glow,
              {
                width: size + glowIntensity * 2,
                height: size + glowIntensity * 2,
                borderRadius: (size + glowIntensity * 2) / 2,
                backgroundColor: getMarkerColor(momentCount).replace(
                  '0.9',
                  '0.3',
                ),
              },
            ]}
          />

          {/* メインマーカー */}
          <View
            testID="pin-marker"
            style={[
              styles.marker,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: getMarkerColor(momentCount),
              },
            ]}>
            {/* 投稿数表示（視覚的に控えめ） */}
            <Text
              style={[
                styles.count,
                {fontSize: size / 3},
              ]}>
              {momentCount}
            </Text>
          </View>
        </View>
      </Pressable>
    </MapboxGL.PointAnnotation>
  );
};

// Performance optimization: Memoize component to prevent unnecessary re-renders
export const CityPinMarker = memo(CityPinMarkerComponent, (prevProps, nextProps) => {
  // Custom comparison function for better memoization
  return (
    prevProps.cityName === nextProps.cityName &&
    prevProps.momentCount === nextProps.momentCount &&
    prevProps.coordinate[0] === nextProps.coordinate[0] &&
    prevProps.coordinate[1] === nextProps.coordinate[1]
  );
});

const styles = StyleSheet.create({
  markerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    opacity: 0.6,
  },
  marker: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  count: {
    color: 'white',
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
  },
});
