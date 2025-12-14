# Architecture Decision Records (ADR)

本ドキュメントは、MoodTracks MVP開発における重要なアーキテクチャ上の設計判断を記録します。

---

## ADR-001: Mapbox Geocoding APIのセキュアな実装

### 決定日
2025-12-13

### 状態
承認済み

### コンテキスト
Mapbox Access Tokenをクライアント側で使用すると、トークンが露出しGeocoding APIが悪用されるリスクがある。無料枠（50,000リクエスト/月）を超えると課金が発生し、トークン漏洩による不正利用のリスクが高い。

### 決定内容
Geocoding API呼び出しをCloud Functionsに移動し、クライアント側ではMapbox Access Tokenをマップ表示のみに使用する。

**実装内容**:
- `reverseGeocode` (緯度経度→都市名) Cloud Function
- `geocodeCity` (都市名→緯度経度) Cloud Function
- クライアント側: マップ表示のみにトークン使用

**実装例**:
```typescript
// Cloud Functions (functions/src/index.ts)
export const reverseGeocode = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Authentication required')
  }
  // Mapbox Geocoding API呼び出し
  const MAPBOX_ACCESS_TOKEN = functions.config().mapbox.access_token
  // ...
})

// クライアント側 (src/services/location.ts)
const reverseGeocodeFunc = httpsCallable(functions, 'reverseGeocode')
const result = await reverseGeocodeFunc({ latitude, longitude })
```

### 結果
- ✅ トークン漏洩リスクの軽減
- ✅ Geocoding APIの不正利用防止
- ✅ 認証済みユーザーのみAPI利用可能
- ❌ Cloud Functionsの実行コスト増加（軽微）

### 代替案
1. **クライアント側で直接Geocoding API使用**: セキュリティリスクが高いため却下
2. **自前のジオコーディングDB**: 初期コストが高く、MVP段階では不要

---

## ADR-002: 都市一覧取得のスケーラビリティ向上（cityStatsコレクション）

### 決定日
2025-12-13

### 状態
承認済み

### コンテキスト
`getCitiesWithMoments()`で全momentをスキャンしてクライアント側で集計すると、moment数が増えるとパフォーマンスが劣化し、Firestore読み取り課金も増加する。

### 決定内容
`cityStats`コレクションを新設し、moment作成時にCloud Functionで都市統計を自動更新する。クライアントは`cityStats`から直接取得する。

**データモデル**:
```typescript
interface CityStats {
  cityName: string  // document ID = cityName
  momentCount: number
  latestMomentAt: Timestamp
  updatedAt: Timestamp
}
```

**実装内容**:
```typescript
// Cloud Functions: moment作成時にcityStatsを更新
export const updateCityStats = functions.firestore
  .document('moments/{momentId}')
  .onCreate(async (snap, context) => {
    const moment = snap.data()
    const cityName = moment.cityName
    // cityStatsを更新（トランザクション）
  })

// クライアント側: cityStatsから取得
static async getCitiesWithMoments(): Promise<CityStats[]> {
  const cityStatsRef = collection(db, 'cityStats')
  const q = query(cityStatsRef, orderBy('latestMomentAt', 'desc'))
  return await getDocs(q)
}
```

### 結果
- ✅ 都市一覧取得が高速化（O(N) → O(都市数)）
- ✅ Firestore読み取り課金の削減
- ✅ スケーラビリティ向上
- ❌ データモデルの複雑化（軽微）
- ❌ cityStatsの整合性管理が必要

### 代替案
1. **全momentスキャン**: スケールしないため却下
2. **クライアント側キャッシュのみ**: データ鮮度が低いため却下
3. **定期バッチ集計**: リアルタイム性が失われるため却下

---

## ADR-003: ユーザー情報の非正規化を行わない（シンプル設計）

### 決定日
2025-12-13

### 状態
承認済み

### コンテキスト
当初、N+1問題を防ぐため、momentsコレクションにusernameを非正規化する設計を検討した。しかし、要件を確認すると：
- ムードボード初期表示時: ユーザー名は不要（画像のみ）
- 個別投稿表示時: ユーザー名が必要（タップ時のみ）

### 決定内容
momentsコレクションにusernameを保存せず、個別投稿表示時のみuserIdからユーザー情報を取得する。

**データモデル**:
```typescript
interface Moment {
  userId: string  // userへの参照のみ
  mediaUrl: string
  // usernameは含めない
}
```

**実装内容**:
```typescript
// ムードボード取得（初期表示）: ユーザー情報なし、高速
const moments = await getMoodBoard('渋谷', 'night', { limit: 20 })

// 個別投稿表示（タップ時）: ユーザー情報取得
const user = await MomentsAPI.getUser(moment.userId)
```

### 結果
- ✅ データモデルのシンプル化
- ✅ Cloud Functionsの削減（syncUserDataToMoments不要）
- ✅ username変更時の処理が不要
- ✅ ストレージ使用量削減
- ⚠️ 個別表示時+1クエリ（問題なし、頻度低い）

### 代替案
1. **usernameを非正規化**: 過剰最適化のため却下
2. **キャッシュのみで対応**: データ鮮度が問題になるため却下

---

## 更新履歴

| 日付 | ADR番号 | 変更内容 | 変更者 |
|------|---------|----------|--------|
| 2025-12-13 | ADR-001 | 初版作成 | - |
| 2025-12-13 | ADR-002 | 初版作成 | - |
| 2025-12-13 | ADR-003 | 初版作成 | - |
