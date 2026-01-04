/**
 * Mapbox カスタムマップスタイル設定
 *
 * MoodTracks専用のダークトーンスタイルを定義
 * 美的で静かな世界観を表現するカスタムスタイル
 */

export const MAPBOX_STYLES = {
  /**
   * MoodTracks専用カスタムスタイル（Mapbox Studioで作成）
   * ダークトーン、美的で静かな世界観を表現
   */
  custom: 'mapbox://styles/yusei0726/cmjybidse002e01st593k76l7',

  /**
   * フォールバック用（開発中やカスタムスタイル未作成時）
   * Mapboxのデフォルトダークスタイル
   */
  dark: 'mapbox://styles/mapbox/dark-v11',
};

/**
 * 現在のマップスタイルを取得
 *
 * MVP段階ではカスタムスタイル固定
 * Phase 2で時間帯別スタイル切り替えを実装予定
 *
 * @returns {string} Mapbox Style URL
 */
export function getMapStyle(): string {
  return MAPBOX_STYLES.custom;
}
