# 研究 & 設計決定

---
**目的**: 発見事項、アーキテクチャ調査、および技術設計に情報を提供する根拠を記録する。

**使用方法**:
- 発見フェーズ中の研究活動と成果をログに記録する
- `design.md` に詳細すぎる設計決定のトレードオフを文書化する
- 将来の監査または再利用のための参考資料と証拠を提供する
---

## サマリー
- **機能**: `moodtracks-ui-mock`
- **発見範囲**: 拡張（Extension） - 既存のモック実装の完成
- **主な発見事項**:
  - 既存のモック認証とAPIレイヤーが実装済み（AuthContext、MomentsAPI）
  - React Native 0.73.0 + React Navigation 6.x + Mapbox Maps 10.2.10 が構成済み
  - Firebase統合は意図的に延期され、完全なモック実装に置き換え
  - 不足している画面：MomentDetailScreen、UploadScreen、ProfileScreen、Bottom TabNavigation

## 研究ログ

### 既存アーキテクチャの分析
- **コンテキスト**: UI実装フェーズ用に既存コードベースのモックレイヤーを理解する必要がある
- **調査したソース**:
  - `mobile/src/services/api.ts` - モックMomentsAPI実装
  - `mobile/src/contexts/AuthContext.tsx` - モック認証ロジック
  - `mobile/src/types/` - 既存の型定義
  - `mobile/package.json` - インストール済み依存関係
- **発見事項**:
  - MomentsAPIは6件のハードコードされたmomentでin-memoryモックとして実装済み
  - AuthContextはAsyncStorageを使用してモックセッション永続化を実装済み
  - データ型（Moment、CityPin、TimeCategory）は既に定義済み
  - MapScreen、MoodBoardScreen、SignInScreenは部分的に実装済み
- **影響**:
  - 新しい画面は既存のモックAPI契約を再利用可能
  - 既存の型定義を拡張してユーザープロフィール、アップロードメタデータをサポート
  - ナビゲーション構造はAuthStackとMainStackパターンに従う

### React Navigation 構成の検証
- **コンテキスト**: ボトムタブナビゲーション要件とフルスクリーンmoment詳細を確認
- **調査したソース**:
  - [React Navigation 6.x ドキュメント](https://reactnavigation.org/docs/6.x/getting-started)
  - 既存の `mobile/App.tsx` ナビゲーション設定
- **発見事項**:
  - `@react-navigation/bottom-tabs` 6.5.0 が既にインストール済み
  - 現在のスタック構造：AuthStack (SignIn) → MainStack (Home, MoodBoard)
  - ボトムタブはMainStack内にネストする必要がある
  - MomentDetailとMoodBoardは没入体験のためタブバーを非表示にすべき
- **影響**:
  - MainStackを改訂：MainTabs (Map, Upload, Profile) + モーダルスタック (MomentDetail, MoodBoard)
  - `screenOptions: { tabBarStyle: { display: 'none' } }` を使用してタブバーを条件付きで非表示

### Mapbox Maps 統合の確認
- **コンテキスト**: 都市ピンと代表moment表示機能の実装
- **調査したソース**:
  - `@rnmapbox/maps` 10.2.10 ドキュメント
  - 既存の `MapScreen.tsx` 実装
- **発見事項**:
  - MapboxGLは既に初期化済み（アクセストークン設定済み）
  - `PointAnnotation` と `MarkerView` コンポーネントが利用可能
  - 動的スタイリングはJavaScriptで計算し、スタイルpropsを介して適用
  - moment画像オーバーレイは `MarkerView` を使用して扇状パターンで配置可能
- **影響**:
  - CityPinMarkerコンポーネントは `PointAnnotation` を使用
  - RepresentativeMomentsOverlayコンポーネントは `MarkerView` を使用して画像サムネイルを表示
  - 座標計算関数（`calculateFanPositions`）がオーバーレイジオメトリを処理

### カメラ/ギャラリー統合のオプション
- **コンテキスト**: 写真/動画選択のネイティブ機能が必要
- **調査したソース**:
  - react-native-image-picker ドキュメント
  - react-native-camera ドキュメント
  - Expo ImagePicker ドキュメント
- **発見事項**:
  - `react-native-image-picker` はカメラとギャラリーの両方をサポート、軽量
  - `react-native-camera` はより多くのコントロールを提供するが、より複雑
  - Expoソリューションは利用不可（ベアReact Nativeプロジェクト）
- **影響**:
  - `react-native-image-picker` を採用（シンプルさ、実績のあるライブラリ）
  - package.jsonに追加する新しい依存関係
  - iOSの `Info.plist` でカメラとフォトライブラリのパーミッション設定が必要

### 動画再生ライブラリの評価
- **コンテキスト**: MomentDetail画面での動画再生（要件8）
- **調査したソース**:
  - react-native-video ドキュメント
  - Expo AV ドキュメント
- **発見事項**:
  - `react-native-video` は標準的で広く採用されている
  - 再生/一時停止、シーク、時間表示のコントロールを提供
  - React Native 0.73と互換性あり
- **影響**:
  - `react-native-video` を採用
  - VideoPlayerコンポーネントがコントロールUIをラップ
  - iOS/Android用のネイティブモジュールのリンクが必要（pod install）

## アーキテクチャパターンの評価

| オプション | 説明 | 強み | リスク / 制限 | 備考 |
|--------|-------------|-----------|---------------------|-------|
| レイヤードアーキテクチャ + モックレイヤー | Presentation → Services (Mock) → Types | 既存パターンとの整合性、明確な関心事の分離 | モックレイヤーが将来Firebaseと入れ替わる必要 | 現在の実装と一致、段階的な移行が可能 |
| Feature-Based フォルダー | 画面ごとにすべてのコンポーネント、ロジック、型を整理 | 凝集性が高い、機能の発見が容易 | 横断的関心事が分散する可能性 | 既存の `src/screens/` と `src/components/` 構造には不適合 |
| Atomic Design | Atoms → Molecules → Organisms → Templates | 再利用性が高い、デザインシステムと整合 | このフェーズでは過剰エンジニアリング | 将来のフェーズで検討可能 |

**選択**: レイヤードアーキテクチャ + モックレイヤー（既存パターンとの整合性のため）

## 設計決定

### 決定: ナビゲーション構造
- **コンテキスト**: MainStack内にボトムタブを統合し、没入型画面のタブバー非表示をサポート
- **検討した代替案**:
  1. **フラットなタブナビゲーター** - すべての画面がタブとして（Map、Upload、Profile、MoodBoard、MomentDetail）
  2. **ネストされたナビゲーター** - MainTabs (Map, Upload, Profile) + モーダルスタック (MomentDetail, MoodBoard)
  3. **スプリットナビゲーター** - 認証済みユーザー用とゲストユーザー用に別々のナビゲーター
- **選択したアプローチ**: ネストされたナビゲーター
- **根拠**:
  - MoodBoardとMomentDetailは没入体験が必要（タブバーなし）
  - タブバーは主要な3つのセクション（Map、Upload、Profile）に焦点を当てるべき
  - React Navigationのベストプラクティスと一致
- **トレードオフ**:
  - **利点**: 没入型画面の明確な分離、タブナビゲーションに対するユーザーの期待と一致
  - **妥協点**: わずかに複雑なナビゲーション構造、追加のナビゲーター設定が必要
- **フォローアップ**: ナビゲーション遷移がスムーズであることを確認（画面間のアニメーションタイプをテスト）

### 決定: モックデータストレージ戦略
- **コンテキスト**: 新しいmomentアップロードとリアクション変更をアプリセッション中に保持
- **検討した代替案**:
  1. **完全にインメモリ** - 再起動時にデータをリセット
  2. **AsyncStorageの永続化** - moment、リアクション、ユーザーを永続化
  3. **ハイブリッド** - セッションのみをAsyncStorageに、momentはインメモリに
- **選択したアプローチ**: ハイブリッド（セッション永続化、momentはインメモリ）
- **根拠**:
  - モックフェーズは既知のデータセットによるUI検証に重点を置く
  - 永続化されたmomentはFirebase統合時に再設計が必要になる
  - セッション永続化により認証フローが現実的になる
- **トレードオフ**:
  - **利点**: シンプルなモック実装、再起動時の明確な状態、AsyncStorage複雑性の回避
  - **妥協点**: アップロードされたmomentはアプリ再起動後に失われる
- **フォローアップ**: ユーザードキュメントで動作を明確にする（アップロードは一時的）

### 決定: コンポーネント粒度
- **コンテキスト**: 再利用可能なUIコンポーネントの詳細レベルを決定
- **検討した代替案**:
  1. **粗粒度** - 最小限の共有コンポーネント、画面ごとのロジック
  2. **細粒度** - 高度に再利用可能なアトミックコンポーネント
  3. **中粒度** - ドメイン指向コンポーネント（MomentCard、CityPin、TimeCategorySelector）
- **選択したアプローチ**: 中粒度
- **根拠**:
  - ドメインコンポーネントはビジネスロジックをカプセル化
  - 複数の画面で再利用（MomentCardはMoodBoardとProfileで使用）
  - 過度の抽象化を避ける（現時点でAtomicデザインは不要）
- **トレードオフ**:
  - **利点**: バランスの取れた再利用性、明確なドメイン境界、保守性
  - **妥協点**: いくつかの重複は許容（例：類似だが同一でないボタンスタイル）
- **フォローアップ**: デザインシステムが出現した場合、将来のフェーズでAtomic Designにリファクタリング可能

## リスクと軽減策
- **リスク1: React Native 0.73のMapbox Maps互換性** — 軽減策: バージョン10.2.10はReact Native 0.73でテスト済み、既存のMapScreenが動作確認済み
- **リスク2: react-native-image-pickerのネイティブモジュールリンク失敗** — 軽減策: pod installとビルドキャッシュクリアの詳細な手順を提供
- **リスク3: 複雑なナビゲーションによるパフォーマンスオーバーヘッド** — 軽減策: React Navigation 6.xは最適化済み、`react-native-screens`が有効
- **リスク4: モックデータがFirebase統合時に完全に置き換わる** — 軽減策: モック契約をFirestoreスキーマと一致させることで移行を容易に

## 参考資料
- [React Navigation 6.x ドキュメント](https://reactnavigation.org/docs/6.x/) — ナビゲーションパターンとベストプラクティス
- [Mapbox Maps SDK for React Native](https://github.com/rnmapbox/maps/wiki) — コンポーネントAPI、スタイリング、パフォーマンス
- [react-native-image-picker](https://github.com/react-native-image-picker/react-native-image-picker) — カメラ/ギャラリー統合
- [react-native-video](https://github.com/react-native-video/react-native-video) — 動画再生コンポーネント
