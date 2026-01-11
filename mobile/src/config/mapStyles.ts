/**
 * Mapbox カスタムマップスタイル設定
 *
 * MoodTracks専用のダークトーンスタイルを定義
 * 美的で静かな世界観を表現するカスタムスタイル
 */

export const MAPBOX_STYLES = {
  /**
   * 日の出～昼頃のスタイル（6:00～15:00）
   */
  day: 'mapbox://styles/yusei0726/cmk9glgna00dp01sv7ixr87fv',

  /**
   * 夕方～夜のスタイル（15:00～21:00）
   */
  evening: 'mapbox://styles/yusei0726/cmk9ia1fd001401sseyavat9e',

  /**
   * 夜中～日の出のスタイル（21:00～6:00）
   */
  night: 'mapbox://styles/yusei0726/cmk9ic28r00au01sshfdh17cg',

  /**
   * フォールバック用（開発中やカスタムスタイル未作成時）
   * Mapboxのデフォルトダークスタイル
   */
  dark: 'mapbox://styles/mapbox/dark-v11',
};

/**
 * 現在のマップスタイルを取得
 *
 * 時刻に応じて適切なスタイルを返す
 * - 6:00～15:00: 日中スタイル
 * - 15:00～21:00: 夕方スタイル
 * - 21:00～6:00: 夜スタイル
 *
 * @returns {string} Mapbox Style URL
 */
export function getMapStyle(): string {
  const hour = new Date().getHours();

  if (hour >= 6 && hour < 15) {
    return MAPBOX_STYLES.day;
  } else if (hour >= 15 && hour < 21) {
    return MAPBOX_STYLES.evening;
  } else {
    return MAPBOX_STYLES.night;
  }
}
