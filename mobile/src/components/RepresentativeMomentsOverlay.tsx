/**
 * RepresentativeMomentsOverlay - 街の代表的な投稿オーバーレイ
 *
 * 各都市のreactionCount上位3件の投稿をマップ上に扇状に配置
 * 街の「今のムード」を視覚的に表現
 */

import React, {memo, useCallback} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import {useNavigation} from '@react-navigation/native';
import type {Moment} from '../types/database';

interface Props {
  moments: Moment[]; // reactionCount上位3件
  coordinate: [number, number]; // 都市の中心座標 [longitude, latitude]
}

interface Position {
  lng: number;
  lat: number;
}

/**
 * ピンの周囲に3枚の画像を扇状に配置するための座標を計算
 */
const calculateFanPositions = (
  centerCoordinate: [number, number],
): Position[] => {
  const offsetDistance = 0.002; // 約220m（ズームレベル11での適切な距離）
  const [lng, lat] = centerCoordinate;

  return [
    {
      // 左上
      lng: lng - offsetDistance * 0.8,
      lat: lat + offsetDistance * 0.6,
    },
    {
      // 右上
      lng: lng + offsetDistance * 0.8,
      lat: lat + offsetDistance * 0.6,
    },
    {
      // 下
      lng: lng,
      lat: lat - offsetDistance * 0.8,
    },
  ];
};

/**
 * RepresentativeMomentsOverlay コンポーネント
 */
const RepresentativeMomentsOverlayComponent: React.FC<Props> = ({
  moments,
  coordinate,
}) => {
  const navigation = useNavigation();

  // 投稿が3件未満の場合は表示しない（ムードが十分に形成されていない）
  if (moments.length < 3) {
    return null;
  }

  /**
   * 投稿タップ時のハンドラー
   */
  const handleMomentPress = useCallback(
    (momentId: string) => {
      navigation.navigate('MomentDetail' as never, {momentId} as never);
    },
    [navigation],
  );

  const positions = calculateFanPositions(coordinate);

  return (
    <>
      {moments.slice(0, 3).map((moment, index) => (
        <MapboxGL.MarkerView
          key={`moment-${moment.id}`}
          id={`moment-marker-${moment.id}`}
          coordinate={[positions[index].lng, positions[index].lat]}>
          <TouchableOpacity
            onPress={() => handleMomentPress(moment.id)}
            activeOpacity={0.8}
            testID={`moment-touchable-${moment.id}`}>
            <View style={styles.imageContainer}>
              <Image
                source={{uri: moment.thumbnailUrl || moment.mediaUrl}}
                style={styles.image}
                resizeMode="cover"
                testID={`moment-image-${moment.id}`}
              />
              {/* 微細なグロー効果（街の代表であることを示す） */}
              <View style={styles.glow} />
            </View>
          </TouchableOpacity>
        </MapboxGL.MarkerView>
      ))}
    </>
  );
};

// Performance optimization: Memoize component to prevent unnecessary re-renders
export const RepresentativeMomentsOverlay = memo(
  RepresentativeMomentsOverlayComponent,
  (prevProps, nextProps) => {
    // Custom comparison function for better memoization
    if (prevProps.moments.length !== nextProps.moments.length) {
      return false;
    }
    if (
      prevProps.coordinate[0] !== nextProps.coordinate[0] ||
      prevProps.coordinate[1] !== nextProps.coordinate[1]
    ) {
      return false;
    }
    // Check if moment IDs have changed
    for (let i = 0; i < prevProps.moments.length; i++) {
      if (prevProps.moments[i].id !== nextProps.moments[i].id) {
        return false;
      }
    }
    return true;
  },
);

const styles = StyleSheet.create({
  imageContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    backgroundColor: '#1A1A1D',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  glow: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 28,
    backgroundColor: 'rgba(251, 191, 36, 0.2)', // 金色の微細なグロー
    zIndex: -1,
  },
});
