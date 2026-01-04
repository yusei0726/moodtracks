# 実装タスク

## タスク一覧

### 1. 開発環境セットアップとモノレポ構築

- [x] 1.1 モノレポのディレクトリ構造とワークスペース設定を構築する
  - ルートpackage.jsonでworkspaces設定（mobile/、functions/）
  - mobile/、functions/、shared/ディレクトリ作成
  - 各ディレクトリにpackage.jsonとtsconfig.json配置
  - ルートのスクリプト（mobile:start、functions:dev等）を設定
  - _Requirements: 11.1_

- [x] 1.2 React Nativeプロジェクトを初期化しiOS/Android環境を構築する
  - React Native 0.73+をmobile/配下に初期化
  - TypeScript 5.3+を設定
  - iOS/Androidネイティブビルド環境の確認
  - React Navigation 6.xのインストール
  - _Requirements: 11.1_

- [x] 1.3 Firebase プロジェクトを作成しSDKを統合する
  - Firebase Console でプロジェクト作成（asia-northeast1リージョン）
  - Firebase SDK（Auth、Firestore、Storage、FCM、Functions）をインストール
  - mobile/src/services/firebase.ts で初期化コード実装
  - 環境変数（.env.production）を設定
  - _Requirements: 9.2, 9.3, 10.1_

- [x] 1.4 Cloud Functions for Firebase をセットアップする
  - functions/ディレクトリ初期化（TypeScript）
  - functions/src/index.ts の基本構造作成
  - firebase.json で関数デプロイ設定（asia-northeast1）
  - Mapbox Access Token を環境変数として設定
  - _Requirements: 9.2_

### 2. 認証機能の実装

- [x] 2.1 (P) Firebase Authentication でソーシャルログインを実装する（モック版）
  - Google OAuth、Apple Sign-In の認証フロー実装（モック）
  - SignInScreen コンポーネント作成
  - 認証状態管理（React Context）
  - 認証トークンの安全な保存（AsyncStorage）
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  - _Note: Firebase ビルドエラーのため、一時的にモック実装_

- [ ] 2.1.5 (P) モック認証を Firebase Authentication に置き換える
  - React Native のバージョンアップ（0.73 → 0.76+）または Firebase の互換性問題を解決
  - Firebase Authentication パッケージの再インストール
  - gRPC-Core ビルドエラーの解決
  - AuthContext のモック実装を Firebase 実装に置き換え
  - Google Sign-In と Apple Sign-In の実際の認証フロー実装
  - Firebase Authentication の動作確認とテスト
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  - _Blocked by: React Native 0.73 + Firebase 互換性問題_

- [ ] 2.2 (P) ユーザー登録時に Firestore に users ドキュメントを作成する
  - 初回ログイン時に users コレクションにドキュメント作成
  - username の一意性検証ロジック
  - fcmToken の初期値（null）設定
  - _Requirements: 9.1, 9.2_

### 3. Firestore データモデルとセキュリティルール実装

- [ ] 3.1 Firestore コレクション（users、moments、reactions、cityStats）を定義する
  - TypeScript型定義（mobile/src/types/database.ts）作成
  - User、Moment、Reaction、CityStats インターフェース定義
  - TimeCategory、Location 型定義
  - _Requirements: 10.2_

- [ ] 3.2 Firestore 複合インデックスを作成する
  - moments: cityName + timeCategory + reactionCount
  - moments: cityName + timeCategory + createdAt
  - moments: cityName + reactionCount + createdAt（街の代表投稿取得用）
  - moments: userId + createdAt
  - reactions: momentId + userId
  - Firebase Console でインデックス作成
  - _Requirements: 10.3_

- [ ] 3.3 Firestore Security Rules を実装する
  - users コレクションの読み取り・作成・更新ルール
  - moments コレクションの読み取り・作成・削除ルール
  - reactions コレクションの作成・削除ルール（重複防止）
  - cityStats コレクションの読み取り専用ルール
  - firestore.rules ファイル作成とデプロイ
  - _Requirements: 9.2, 9.4_

- [ ] 3.4 Firebase Storage Security Rules を実装する
  - moments/ ディレクトリへのアップロード制限（認証済み、50MB以下）
  - 画像/動画のみ許可（contentType検証）
  - 誰でも読み取り可能設定
  - storage.rules ファイル作成とデプロイ
  - _Requirements: 10.1_

### 4. Cloud Functions 実装

- [ ] 4.1 (P) リアクション追加時の通知送信 Cloud Function を実装する
  - reactions 作成トリガーで sendReactionNotification 関数実装
  - moment投稿者のFCMトークン取得
  - Firebase Cloud Messaging で通知送信
  - 自分への通知は送信しない処理
  - _Requirements: 13.2_

- [ ] 4.2 (P) リアクション追加/削除時の reactionCount 更新 Cloud Function を実装する
  - reactions 作成トリガーで updateReactionCount 関数実装
  - reactions 削除トリガーで decrementReactionCount 関数実装
  - Firestore FieldValue.increment() 使用
  - _Requirements: 3.3, 3.5_

- [ ] 4.3 (P) Mapbox Geocoding API のセキュアな呼び出し Cloud Function を実装する
  - reverseGeocode 関数（緯度経度→都市名）実装
  - geocodeCity 関数（都市名→緯度経度）実装
  - 認証チェック（context.auth）
  - Mapbox Access Token を環境変数から取得
  - エラーハンドリング（HttpsError）
  - _Requirements: 1.3_

- [ ] 4.4 (P) moment 作成時に cityStats を更新する Cloud Function を実装する
  - moments 作成トリガーで updateCityStats 関数実装
  - トランザクションで momentCount と latestMomentAt 更新
  - 初回 moment の場合は cityStats ドキュメント新規作成
  - _Requirements: 5.2_

### 5. 位置情報とメディア処理

- [ ] 5.1 位置情報取得と時間帯判定ロジックを実装する
  - getCurrentLocation() 関数（react-native-geolocation 使用）
  - getTimeCategory() 関数（朝5-11時、昼11-17時、夜17-5時）
  - getTimeCategoryLabel() 関数（日本語ラベル）
  - mobile/src/utils/time.ts と mobile/src/services/location.ts 実装
  - _Requirements: 1.3, 1.4_

- [ ] 5.2 位置情報のジオコーディング処理を実装する
  - reverseGeocode() 関数（Cloud Functions 経由）
  - geocodeCity() 関数（Cloud Functions 経由）
  - Firebase Functions の httpsCallable 使用
  - エラーハンドリング
  - _Requirements: 1.3_

- [ ] 5.3 Firebase Storage へのメディアアップロード機能を実装する
  - uploadToFirebaseStorage() 関数実装
  - 画像リサイズ（react-native-image-resizer 使用、最大1920px）
  - サムネイル生成（300px、動画用）
  - ファイル名生成（タイムスタンプ + ランダム文字列）
  - ダウンロードURL取得
  - mobile/src/services/storage.ts 実装
  - _Requirements: 1.2, 10.1, 10.4, 11.3_

- [ ] 5.4 入力検証ロジックを実装する
  - validateMediaFile() 関数（ファイルサイズ、形式検証）
  - validateUsername() 関数（3文字以上、英数字・アンダースコア）
  - mobile/src/utils/validation.ts 実装
  - _Requirements: 1.2, 1.7_

### 6. Moments API サービス実装

- [ ] 6.1 moment 作成 API を実装する
  - MomentsAPI.createMoment() 関数実装
  - 現在ユーザーの userId 取得
  - Firestore moments コレクションに追加（staticScore=0）
  - サーバータイムスタンプ使用
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [ ] 6.2 ムードボード取得 API を実装する
  - MomentsAPI.getMoodBoard() 関数実装
  - cityName と timeCategory でフィルタリング
  - reactionCount と createdAt でソート
  - limit(50) でページネーション対応
  - _Requirements: 2.1, 2.3, 2.4, 2.5, 2.6, 2.7_

- [ ] 6.3 リアクション追加/削除 API を実装する
  - MomentsAPI.addReaction() 関数実装（重複チェック付き）
  - MomentsAPI.removeReaction() 関数実装
  - Cloud Function が自動的に reactionCount を更新
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 6.4 都市一覧取得 API を実装する
  - MomentsAPI.getCitiesWithMoments() 関数実装
  - cityStats コレクションから取得（高速化）
  - latestMomentAt でソート
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 6.4.5 街の代表投稿取得 API を実装する
  - MomentsAPI.getTopMomentsForCity() 関数実装
  - cityName でフィルタリング
  - reactionCount と createdAt でソート
  - limit パラメータで件数指定（デフォルト3件）
  - MapScreen での投稿オーバーレイ表示用
  - _Requirements: 5.1, 5.2_

- [ ] 6.5 ユーザー情報取得 API を実装する
  - MomentsAPI.getUser() 関数実装
  - userId から users ドキュメント取得
  - 個別投稿表示時のみ使用（N+1問題回避）
  - _Requirements: 4.5, 8.1_

### 7. Mapbox カスタムマップスタイル設定

- [x] 7.1 Mapbox Studio でカスタムスタイルを作成する
  - dark-v11 ベースのダークテーマ作成
  - MoodTracks 専用カラーパレット適用（背景#1A1A1D、道路#2D2D35等）
  - アンビエントライト調整（0.3〜0.4）
  - スタイルURLを取得
  - _Requirements: 5.6, 12.3_

- [x] 7.2 カスタムマップスタイル設定を実装する
  - mobile/src/config/mapStyles.ts 作成
  - MAPBOX_STYLES.custom にスタイルURL設定
  - getMapStyle() 関数実装
  - _Requirements: 5.6, 12.3_

### 8. マップベースホーム画面（MapScreen）実装

- [x] 8.1 MapScreen の基本構造を実装する
  - Mapbox GL Native (@rnmapbox/maps) 統合
  - MapboxGL.MapView コンポーネント設定
  - カスタムスタイル適用
  - 初期カメラ位置（東京: 139.7671, 35.6812）設定
  - _Requirements: 5.1, 5.6, 5.8_

- [x] 8.2 都市ピンマーカー（CityPinMarker）コンポーネントを実装する
  - 投稿数に応じた動的サイズ計算（30px〜80px）
  - 投稿数に応じた色調変化（紫→ピンク→オレンジ→金色）
  - グロー効果の実装（投稿数に応じた強度）
  - MapboxGL.PointAnnotation 使用
  - _Requirements: 5.2, 12.4_

- [x] 8.2.5 街の代表的な投稿をマップ上にオーバーレイする
  - 各都市のreactionCount上位3件の投稿を取得
  - MarkerViewで町のピン周辺に画像を配置（ピンの周囲に3枚を扇状に配置）
  - サムネイル画像（小サイズ、円形で48px）
  - タップで個別投稿詳細に遷移
  - 軽量化のため、表示エリア内の都市のみ取得
  - _Requirements: 5.1, 5.2, 12.4_

- [x] 8.3 現在地ボタン機能を実装する
  - 現在地取得ボタンUI
  - getCurrentLocation() 呼び出し
  - カメラを現在地に移動（MapboxGL.Camera）
  - _Requirements: 5.7_

- [x] 8.4 ムードボードプレビュー（MoodBoardPreviewBottomSheet）を実装する
  - BottomSheet コンポーネント作成
  - 3〜5件の moment をコラージュレイアウトで表示
  - 重なり合うレイアウト（marginLeft: -30）
  - グラデーションオーバーレイ効果
  - 「ムードボードを見る」ボタン
  - _Requirements: 5.3, 5.4, 5.5_

- [x] 8.5 MapScreen の都市ピンタップ処理を実装する
  - ピンタップ時にプレビュー用 moment 取得（最新5件）
  - MoodBoardPreviewBottomSheet 表示
  - 「ムードボードを見る」ボタンで街ページ遷移
  - _Requirements: 5.3, 5.4, 5.5_

- [x] 8.6 MapScreen に都市データ取得とピン配置を実装する
  - cityPins state の管理
  - loadCities() 関数実装（useEffect で初回読み込み）
  - CityPinMarker コンポーネントを cityPins.map() で配置
  - RepresentativeMomentsOverlay コンポーネントを cityPins.map() で配置
  - モックデータでの動作確認（API実装前）
  - _Requirements: 5.1, 5.2_

### 9. ムードボード画面（MoodBoardScreen）実装

- [x] 9.1 MoodBoardScreen の基本構造を実装する
  - 街名をヘッダーに表示
  - TimeCategorySelector コンポーネント（朝/昼/夜タブ）
  - タブ切り替え時のムードボード更新
  - _Requirements: 6.1, 6.2, 6.3_
  - _Note: モック API で実装、テスト完了_

- [x] 9.2 ムードボードグリッド表示を実装する
  - FlatList で moment を2カラムグリッド表示
  - リアクション数に応じた動的サイズ計算
  - 無限スクロール対応（遅延読み込み）
  - Pull-to-refresh 実装
  - _Requirements: 2.1, 2.3, 2.4, 2.5, 6.4_
  - _Note: モック API で実装、テスト完了_

- [x] 9.3 MomentCard コンポーネントを実装する
  - 画像/動画サムネイル表示
  - リアクションボタン（ハートアイコン）
  - リアクション数表示
  - タップ時のアニメーション効果
  - _Requirements: 3.1, 3.2, 3.3, 3.5_
  - _Note: モック API で実装、テスト完了_

- [ ] 9.4 リアルタイム更新（useRealtimeMoments フック）を実装する
  - Firestore onSnapshot リスナー実装
  - cityName と timeCategory でリアルタイム購読
  - リアクション数変更時の自動更新
  - _Requirements: 2.8_

### 10. 個別投稿詳細画面（MomentDetailScreen）実装

- [ ] 10.1 MomentDetailScreen の基本構造を実装する
  - フルスクリーン画像/動画表示
  - 投稿日時、街名、時間帯、リアクション数表示
  - スワイプで前後の投稿に移動
  - _Requirements: 4.1, 4.2, 4.4_

- [ ] 10.2 個別投稿表示時のユーザー情報取得を実装する
  - MomentsAPI.getUser() 呼び出し（on-demand）
  - ユーザー名表示
  - ユーザー名タップでプロフィール遷移
  - N+1問題回避（初期表示時は取得しない）
  - _Requirements: 4.5, 8.1_

- [ ] 10.3 動画再生コントロールを実装する
  - 再生/一時停止ボタン
  - シークバー
  - react-native-video 使用
  - _Requirements: 4.3_

### 11. 投稿機能（UploadModal）実装

- [ ] 11.1 UploadModal の基本構造を実装する
  - モーダルUI（カメラ起動、ギャラリー選択ボタン）
  - react-native-image-picker 統合
  - プレビュー画面
  - _Requirements: 7.1, 7.2_

- [ ] 11.2 投稿プレビューと位置情報表示を実装する
  - 選択/撮影した写真・動画のプレビュー
  - 位置情報と時間帯の自動表示
  - 手動で街名と時間帯を変更するオプション
  - _Requirements: 7.2, 7.3, 7.4_

- [ ] 11.3 投稿処理とローディング表示を実装する
  - 投稿ボタンタップ時の処理
  - uploadToFirebaseStorage() 呼び出し
  - MomentsAPI.createMoment() 呼び出し
  - ローディングインジケーター表示
  - 成功メッセージ表示と街ページ遷移
  - _Requirements: 7.5, 7.6, 1.7_

### 12. プロフィール画面（ProfileScreen）実装

- [ ] 12.1 ProfileScreen の基本構造を実装する
  - ユーザー名、アイコン、投稿数表示
  - 自分の投稿一覧をグリッド形式で表示
  - 投稿タップで個別表示に遷移
  - _Requirements: 8.1, 8.4, 8.5_

- [ ] 12.2 SNSリンク設定エリアを実装する
  - Instagram、X、その他URL の設定UI
  - 各SNSアイコンボタン表示
  - タップで外部リンクを開く
  - Linking API 使用
  - _Requirements: 8.2, 8.3, 8.6_

### 13. ナビゲーション設定

- [ ] 13.1 認証ナビゲーター（AuthNavigator）を実装する
  - WelcomeScreen と SignInScreen の定義
  - 未認証時のナビゲーションフロー
  - _Requirements: 9.1_

- [ ] 13.2 メインナビゲーター（MainNavigator）を実装する
  - TabNavigator（HomeTab、MoodBoardTab、ProfileTab）
  - 各タブの画面遷移設定
  - UploadModal のモーダル遷移
  - _Requirements: 5.1, 6.1, 8.1_

- [ ] 13.3 認証状態に基づくナビゲーション切り替えを実装する
  - App.tsx でのナビゲーター切り替え
  - 認証状態監視（React Context）
  - ログアウト機能
  - _Requirements: 9.1, 9.5_

### 14. プッシュ通知機能実装

- [ ] 14.1 Firebase Cloud Messaging を統合する
  - FCM SDK 初期化
  - デバイストークン取得と users コレクションに保存
  - フォアグラウンド通知ハンドリング
  - バックグラウンド通知ハンドリング
  - _Requirements: 13.2_

- [ ] 14.2 通知タップ時のディープリンク処理を実装する
  - 通知データから momentId 取得
  - MomentDetailScreen へ遷移
  - _Requirements: 13.2_

### 15. エラーハンドリングとユーザーフィードバック

- [ ] 15.1 (P) エラーハンドリングとエラー分類を実装する
  - AppError クラス定義
  - ErrorCodes 定義（NETWORK_ERROR、AUTH_REQUIRED等）
  - handleError() 関数実装
  - mobile/src/utils/errors.ts と mobile/src/utils/errorHandler.ts 実装
  - _Requirements: 1.7_

- [ ] 15.2 (P) オフライン時のキャッシュ機能を実装する
  - AsyncStorage によるキャッシュ実装
  - Cache.get() と Cache.set() 関数（TTL: 5分）
  - オフライン時のムードボード表示
  - _Requirements: 11.4_

### 16. パフォーマンス最適化

- [ ] 16.1 (P) 画像最適化とサムネイル生成を実装する
  - resizeImage() 関数（最大1920px、品質80%）
  - createThumbnail() 関数（300px、品質70%）
  - react-native-image-resizer 使用
  - _Requirements: 10.4, 11.3_

- [ ] 16.2 (P) メモリ使用量の最適化を実装する
  - FlatList の windowSize と maxToRenderPerBatch 調整
  - 画像の lazy loading
  - 低スペック端末対応
  - _Requirements: 11.5_

### 17. テスト実装

- [ ]* 17.1 (P) ユニットテストを実装する
  - getTimeCategory() のテスト
  - validateMediaFile() のテスト
  - validateUsername() のテスト
  - Jest 使用
  - _Requirements: 1.3, 1.4, 1.7_

- [ ]* 17.2 (P) 統合テストを実装する
  - MomentsAPI.createMoment() のテスト
  - MomentsAPI.getMoodBoard() のテスト
  - MomentsAPI.addReaction() のテスト
  - Firebase Emulator 使用
  - _Requirements: 1.6, 2.1, 3.2_

### 18. 最終統合とデプロイ準備

- [ ] 18.1 Firebase App Check を設定する
  - reCAPTCHA v3 統合
  - 本番環境のみ有効化
  - _Requirements: 9.2_

- [ ] 18.2 環境変数とシークレット管理を設定する
  - .env.production 作成
  - Cloud Functions の環境変数設定（mapbox.access_token）
  - .gitignore 設定
  - _Requirements: 9.2_

- [ ] 18.3 iOS/Android ビルド設定を確認する
  - iOS App Store 用ビルド設定
  - Android Google Play Store 用ビルド設定
  - アプリアイコンとスプラッシュスクリーン設定
  - _Requirements: 11.1_

- [ ] 18.4 Firebase プロジェクトのセキュリティ設定を最終確認する
  - Firestore Security Rules のデプロイ確認
  - Storage Security Rules のデプロイ確認
  - Cloud Functions のデプロイ確認
  - Firestore インデックスの作成確認
  - _Requirements: 9.2, 10.2, 10.3_

## 要件カバレッジ検証

全13要件（要件1〜要件13）をカバー済み：

- 要件1（写真・動画の投稿）: タスク 1.1-1.6, 5.1-5.4, 6.1, 11.1-11.3, 15.1, 17.1
- 要件2（ムードボード生成と表示）: タスク 6.2, 9.1-9.4, 17.2
- 要件3（リアクション機能）: タスク 4.1-4.2, 6.3, 9.3, 17.2
- 要件4（個別投稿の拡大表示）: タスク 10.1-10.3
- 要件5（ホーム画面（マップベース街一覧））: タスク 6.4, 7.1-7.2, 8.1-8.5, 13.2
- 要件6（街ページ）: タスク 9.1-9.2, 13.2
- 要件7（投稿ページ）: タスク 11.1-11.3
- 要件8（プロフィールページ）: タスク 10.2, 12.1-12.2, 13.2
- 要件9（ユーザー認証）: タスク 2.1-2.2, 3.3, 13.1, 13.3, 18.1
- 要件10（データの永続化）: タスク 1.3, 3.1-3.4, 5.3, 16.1
- 要件11（モバイル最適化）: タスク 1.2, 15.2, 16.1-16.2, 18.3
- 要件12（世界観の維持）: タスク 7.1, 8.2, 8.4
- 要件13（投稿インセンティブと通知機能）: タスク 4.1, 14.1-14.2

## 実装順序の推奨

1. **Phase 1: 基盤構築**（タスク 1-4）
   - 開発環境、認証、データモデル、Cloud Functions

2. **Phase 2: コア機能実装**（タスク 5-12）
   - 位置情報、API、マップ、ムードボード、投稿、プロフィール

3. **Phase 3: 拡張機能**（タスク 13-16）
   - ナビゲーション、通知、エラーハンドリング、最適化

4. **Phase 4: テストと統合**（タスク 17-18）
   - テスト、デプロイ準備
