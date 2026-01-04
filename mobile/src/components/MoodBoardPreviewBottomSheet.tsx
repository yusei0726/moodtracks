/**
 * MoodBoardPreviewBottomSheet - ムードボードプレビュー
 *
 * 街のピンタップ時に表示されるBottomSheet
 * 3〜5件のmomentをコラージュレイアウトで表示
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import type {Moment} from '../types/database';

interface Props {
  cityName: string;
  momentCount: number;
  moments: Moment[]; // 3〜5件のプレビュー用moment
  onClose: () => void;
  onNavigate: () => void;
}

/**
 * MoodBoardPreviewBottomSheet コンポーネント
 */
export const MoodBoardPreviewBottomSheet: React.FC<Props> = ({
  cityName,
  momentCount,
  moments,
  onClose,
  onNavigate,
}) => {
  return (
    <Pressable
      style={styles.overlay}
      onPress={onClose}
      testID="bottom-sheet-overlay">
      <Pressable
        style={styles.sheet}
        onPress={e => e?.stopPropagation?.()} // シート内タップで閉じない
        testID="bottom-sheet">
        {/* ハンドルバー */}
        <View style={styles.handle} testID="bottom-sheet-handle" />

        {/* ヘッダー */}
        <View style={styles.header}>
          <Text style={styles.cityName}>{cityName}</Text>
          <Text style={styles.momentCount}>{momentCount}件のmoment</Text>
        </View>

        {/* ムードボードプレビュー（3〜5枚のコラージュ） */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.previewContainer}>
          {moments.map((moment, index) => (
            <View
              key={moment.id}
              style={[
                styles.previewItem,
                {
                  // 重なり合うレイアウト
                  marginLeft: index === 0 ? 0 : -30,
                  zIndex: moments.length - index,
                },
              ]}
              testID={`preview-item-${moment.id}`}>
              <Image
                source={{uri: moment.thumbnailUrl || moment.mediaUrl}}
                style={styles.previewImage}
                resizeMode="cover"
                testID={`preview-image-${moment.id}`}
              />
              {/* グラデーションオーバーレイ（世界観醸成） */}
              <View style={styles.imageOverlay} testID={`image-overlay-${moment.id}`} />
            </View>
          ))}
        </ScrollView>

        {/* アクションボタン */}
        <Pressable
          style={styles.navigateButton}
          onPress={onNavigate}
          testID="navigate-button">
          <Text style={styles.navigateButtonText}>ムードボードを見る</Text>
        </Pressable>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#1F1F23',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 16,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    marginBottom: 16,
  },
  cityName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  momentCount: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  previewContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  previewItem: {
    width: 140,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  navigateButton: {
    marginTop: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.95)',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  navigateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
