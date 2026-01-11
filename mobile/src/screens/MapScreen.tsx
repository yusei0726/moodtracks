/**
 * MapScreen - マップベースホーム画面
 *
 * 世界観を表現するカスタムデザインのマップ画面
 * 都市ピンマーカーと代表投稿オーバーレイを表示
 */

import React, {useRef, useState, useEffect, useCallback} from 'react';
import {StyleSheet, View, Pressable, Text, Alert} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import {useNavigation} from '@react-navigation/native';
import {getMapStyle} from '../config/mapStyles';
import {MAPBOX_ACCESS_TOKEN} from '@env';
import {getCurrentLocation} from '../services/location';
import {MomentsAPI} from '../services/api';
import {MoodBoardPreviewBottomSheet} from '../components/MoodBoardPreviewBottomSheet';
import {CityPinMarker} from '../components/CityPinMarker';
import {RepresentativeMomentsOverlay} from '../components/RepresentativeMomentsOverlay';
import type {Moment, CityPin} from '../types/database';

// Mapbox初期化
MapboxGL.setAccessToken(MAPBOX_ACCESS_TOKEN);

/**
 * Extended CityPin with top moments for overlay
 */
interface CityPinWithMoments extends CityPin {
  topMoments: Moment[];
}

/**
 * MapScreen コンポーネント
 */
export const MapScreen: React.FC = () => {
  const navigation = useNavigation();
  const cameraRef = useRef<MapboxGL.Camera>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityPin | null>(null);
  const [previewMoments, setPreviewMoments] = useState<Moment[]>([]);
  const [cityPins, setCityPins] = useState<CityPinWithMoments[]>([]);

  /**
   * 都市データ読み込み
   */
  const loadCities = useCallback(async () => {
    try {
      const cities = await MomentsAPI.getCitiesWithMoments();

      // 各都市の代表的な投稿（reactionCount上位3件）を取得
      const pinsWithMoments = await Promise.all(
        cities.map(async city => {
          const topMoments = await MomentsAPI.getTopMomentsForCity(
            city.cityName,
            3,
          );
          return {
            ...city,
            topMoments,
          };
        }),
      );

      setCityPins(pinsWithMoments);
    } catch (err) {
      console.error('Failed to load cities:', err);
    }
  }, []);

  /**
   * 都市データ取得（初回レンダリング時）
   */
  useEffect(() => {
    loadCities();
  }, [loadCities]);

  /**
   * 現在地ボタンのハンドラー
   */
  const handleCurrentLocation = async () => {
    try {
      setError(null);
      const location = await getCurrentLocation();

      // カメラを現在地に移動
      cameraRef.current?.setCamera({
        centerCoordinate: [location.longitude, location.latitude],
        zoomLevel: 14,
        animationDuration: 1000,
      });
    } catch (err) {
      const errorMessage = '位置情報の取得に失敗しました';
      setError(errorMessage);
      Alert.alert('エラー', errorMessage);
    }
  };

  /**
   * 都市ピンタップ時のハンドラー
   */
  const handlePinPress = async (pin: CityPin) => {
    setSelectedCity(pin);
    try {
      // プレビュー用に最新5件のmomentを取得（time categoryは'day'固定）
      const moments = await MomentsAPI.getMoodBoard(pin.cityName, 'day');
      setPreviewMoments(moments.slice(0, 5));
    } catch (err) {
      console.error('Failed to load preview moments:', err);
      setPreviewMoments([]);
    }
  };

  /**
   * プレビュークローズ時のハンドラー
   */
  const handleClosePreview = () => {
    setSelectedCity(null);
    setPreviewMoments([]);
  };

  /**
   * ムードボード画面への遷移ハンドラー
   */
  const handleNavigateToMoodBoard = (cityName: string) => {
    navigation.navigate('MoodBoard' as never, {cityName} as never);
    setSelectedCity(null);
  };

  return (
    <View style={styles.container} testID="map-screen">
      <MapboxGL.MapView
        style={styles.map}
        styleURL={getMapStyle()}
        zoomEnabled={true}
        pitchEnabled={false} // 3D回転は無効化（シンプルさ重視）
        rotateEnabled={false}
        compassEnabled={false}
        logoEnabled={false}>
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={11}
          centerCoordinate={[139.7671, 35.6812]} // Tokyo [lng, lat]
          animationMode="flyTo"
          animationDuration={1500}
        />

        {/* 都市ピンマーカー（投稿数に応じて動的サイズ・色・グロー効果） */}
        {cityPins.map(pin => (
          <CityPinMarker
            key={pin.cityName}
            cityName={pin.cityName}
            momentCount={pin.momentCount}
            coordinate={[pin.longitude, pin.latitude]}
            onPress={() => handlePinPress(pin)}
          />
        ))}

        {/* 街の代表的な投稿オーバーレイ（reactionCount上位3件） */}
        {cityPins.map(pin => (
          <RepresentativeMomentsOverlay
            key={`overlay-${pin.cityName}`}
            moments={pin.topMoments}
            coordinate={[pin.longitude, pin.latitude]}
          />
        ))}
      </MapboxGL.MapView>

      {/* 現在地ボタン */}
      <Pressable
        style={styles.currentLocationButton}
        onPress={handleCurrentLocation}
        testID="current-location-button">
        <Text style={styles.currentLocationIcon}>📍</Text>
      </Pressable>

      {/* エラー表示（テスト用） */}
      {error && <Text testID="error-message">{error}</Text>}

      {/* ムードボードプレビュー（BottomSheet） */}
      {selectedCity && previewMoments.length > 0 && (
        <MoodBoardPreviewBottomSheet
          cityName={selectedCity.cityName}
          momentCount={selectedCity.momentCount}
          moments={previewMoments}
          onClose={handleClosePreview}
          onNavigate={() => handleNavigateToMoodBoard(selectedCity.cityName)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D', // 深い背景色（世界観維持）
  },
  map: {
    flex: 1,
  },
  currentLocationButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(42, 42, 45, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(155, 89, 182, 0.5)',
    shadowColor: '#9B59B6',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  currentLocationIcon: {
    fontSize: 24,
    color: '#9B59B6',
  },
});
