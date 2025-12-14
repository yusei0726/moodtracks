# 技術調査レポート

## 調査日
2025-12-13

## 調査対象
MVPに必要な技術スタック選定のための調査

---

## 1. クロスプラットフォームフレームワーク

### 調査項目: React Native vs Flutter (2025年版)

**React Native**
- 利点:
  - JavaScript/TypeScriptエコシステムの活用
  - 豊富なサードパーティライブラリ
  - ホットリロードによる高速開発
  - 大規模アプリ実績（Instagram, Shopify等）
  - react-native-mapsの成熟度（マップが中心のアプリに有利）
- 欠点:
  - ネイティブブリッジのパフォーマンスオーバーヘッド
  - プラットフォーム固有の問題が発生しやすい

**Flutter**
- 利点:
  - Dart言語による高いパフォーマンス
  - 一貫したUIレンダリング（Skia Engine）
  - 豊富な公式ウィジェット
- 欠点:
  - Dartの学習コスト
  - マップライブラリがReact Nativeほど成熟していない

**結論**: React Native採用
- 理由: react-native-mapsの成熟度、マップ中心アプリに最適、Firebaseとの統合実績

---

## 2. Backend-as-a-Service (BaaS)

### 調査項目: Firebase vs Supabase

**Firebase**
- 利点:
  - ★★★ 統合されたエコシステム（Auth, Firestore, Storage, FCM, Analytics全部込み）
  - ★★★ 学習コストが圧倒的に低い（ドキュメント・チュートリアル豊富）
  - ★★★ React Nativeとの統合が超成熟
  - ★★★ 1人開発に最適（トラブル時の情報量が多い）
  - 無料枠が寛大（Firestore: 50,000 reads/日、Storage: 5GB）
  - Stack Overflowに情報が山ほどある
- 欠点:
  - NoSQLの学習が必要（ただしシンプル）
  - ベンダーロックインのリスク（MVP段階では無視可能）

**Supabase**
- 利点:
  - PostgreSQL（標準SQL）
  - オープンソース
- 欠点:
  - Firebaseほど成熟していない
  - エコシステムがバラバラ
  - 1人開発での学習コストが高い

**結論**: Firebase採用
- 理由:
  - 統合エコシステムで設定が楽
  - 学習コスト最小
  - トラブル時の情報量が圧倒的
  - MVPに最適

---

## 3. マップライブラリ

### 調査項目: Google Maps vs Mapbox

**Mapbox GL Native + @rnmapbox/maps**
- 利点:
  - ★★★ 高度なカスタマイズ性（アプリのCore機能に最適）
  - ★★★ リッチなデザイン・アニメーション表現
  - ★★★ ベクタータイルで美しい描画
  - カスタムスタイル（JSON）で世界観を表現可能
  - 3Dマップ、カメラアニメーション対応
  - オフラインマップ対応
  - @rnmapbox/mapsの成熟度が高い
- 欠点:
  - 無料枠: 月50,000リクエスト（MVP段階では十分）
  - Google Mapsより設定がやや複雑

**Google Maps SDK for Mobile + react-native-maps**
- 利点:
  - モバイルSDKは無料（制限なし）
  - react-native-mapsによる統合が容易
  - 最も成熟したライブラリ（週100万DL超）
  - 高品質なマップデータ
- 欠点:
  - ★ カスタマイズ性がMapboxより低い
  - ★ ムードボード的な世界観の表現が難しい
  - ★ デザイン面でのリッチさに欠ける

**結論**: Mapbox GL Native + @rnmapbox/maps 採用
- 理由:
  - マップはアプリのCore機能であり、リッチな表現が必要
  - カスタムスタイルで「街のムード」を視覚的に表現
  - 無料枠50,000リクエスト/月はMVP段階（1000ユーザー想定）で十分
  - ベクタータイルの美しさが世界観にマッチ
  - 将来的な拡張（3D、アニメーション）を見据えた選択

---

## 4. クラウドストレージ

### 調査項目: Firebase Storage vs Cloudinary

**Firebase Storage**
- 利点:
  - Firebaseエコシステムに完全統合
  - 設定が超簡単
  - 無料枠: 5GB、1GB/日ダウンロード
  - Firebase Security Rulesで細かい制御
- 欠点:
  - 画像最適化は手動実装が必要

**Cloudinary**
- 利点:
  - 自動画像最適化（フォーマット変換、リサイズ）
  - CDN統合済み
  - 動画処理も対応
- 欠点:
  - Firebaseとの統合が別途必要
  - 設定が複雑

**結論**: Firebase Storage採用
- 理由:
  - Firebaseエコシステム統合でシンプル
  - MVPでは手動リサイズでも十分
  - 1人開発での設定コスト最小

---

## 5. プッシュ通知

### 調査項目: Firebase Cloud Messaging (FCM)

**Firebase Cloud Messaging**
- 利点:
  - ★★★ Firebaseに完全統合
  - ★★★ 完全無料
  - iOS/Android両対応
  - 信頼性が高い
  - React Nativeライブラリ成熟

**結論**: Firebase Cloud Messaging採用
- 理由: Firebaseエコシステムの一部、追加設定不要、完全無料

---

## 最終技術スタック推奨

| カテゴリ | 採用技術 | 理由 |
|---------|---------|------|
| モバイルフレームワーク | React Native | TypeScript型安全性、豊富なライブラリ |
| バックエンド | Firebase | 統合エコシステム、学習コスト最小、1人開発に最適 |
| データベース | Cloud Firestore | NoSQL、リアルタイム、Firebase統合 |
| 認証 | Firebase Authentication | Firebase統合、Google OAuth簡単 |
| ストレージ | Firebase Storage | Firebase統合、設定簡単 |
| マップ | Mapbox GL Native + @rnmapbox/maps | リッチな表現、カスタマイズ性、Core機能に最適 |
| プッシュ通知 | FCM | Firebase統合、完全無料 |

---

## Firebase採用の決定的理由

1. **統合エコシステム**: Auth、Firestore、Storage、FCM、Analytics全てFirebaseで完結
2. **1人開発に最適**: 設定が簡単、ドキュメント豊富、トラブル時の情報多い
3. **学習コスト最小**: React Native + Firebaseのチュートリアルが豊富
4. **MVPに十分**: 無料枠で初期ユーザー1000人は問題なし
5. **実績**: 大規模アプリでの採用実績多数

---

## 補足調査が必要な項目

なし。MVPに必要な技術スタックは確定。
