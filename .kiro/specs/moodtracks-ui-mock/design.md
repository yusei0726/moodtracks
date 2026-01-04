# 技術設計書

## 概要
このフェーズは、MoodTracks MVPのUI実装をモックバックエンドAPIで完成させます。既存のモック認証、APIレイヤー、部分的な画面実装を基盤として、すべてのユーザー向け画面（Map、MoodBoard、MomentDetail、Upload、Profile）、ナビゲーションフロー、再利用可能なコンポーネントライブラリを提供します。Firebase/Firestore統合は後のフェーズに延期し、すべてのバックエンド機能（認証、データ保存、リアクション）はインメモリのモック実装を使用します。

**目的**: このフェーズは、Firebaseバックエンド統合なしでUI/UXを検証し、デザインを反復するための完全に機能するフロントエンドアプリケーションを提供します。

**ユーザー**: 開発者とデザイナーがこの実装を使用して、街のムードボード体験の画面フロー、ビジュアルデザイン、ユーザーインタラクションを検証します。

**影響**: 既存のモック実装を拡張し、不足しているコア画面（MomentDetail、Upload、Profile）とBottomTabNavigationを追加します。

### ゴール
- すべてのコア画面を完成させる：MapScreen、MoodBoardScreen、MomentDetailScreen、UploadScreen、ProfileScreen
- 主要な3セクション（Map、Upload、Profile）とモーダル画面（MomentDetail、MoodBoard）間のBottomTabNavigationを実装
- 再利用可能なコンポーネントライブラリを構築：MomentCard、CityPinMarker、TimeCategorySelector、VideoPlayerなど
- 既存のモックAPIサービス（AuthContext、MomentsAPI）を拡張してアップロードとプロフィールデータをサポート
- カメラ/ギャラリー統合、動画再生、位置情報サービスのネイティブ機能を統合
- スムーズなスクロール（60fps）、画像遅延ロード、メモリ最適化のパフォーマンス最適化を実装
- 暗いテーマ、ミュートされた色、微細なアニメーションのビジュアルデザインの一貫性を確保

### 非ゴール
- Firebase AuthenticationまたはFirestore統合（後のフェーズに延期）
- リアルタイムデータ同期またはマルチユーザーコラボレーション
- プッシュ通知（FCM）統合
- 本番対応のエラー処理またはロギング（開発用のconsole.logで十分）
- 包括的なテストカバレッジ（基本的なスモークテストのみ）
- アプリストアデプロイまたはプロダクション最適化

## アーキテクチャ

### 既存アーキテクチャの分析
現在のコードベースは以下を実装しています：
- **認証レイヤー**: AuthContext (React Context) がAsyncStorageでモックセッション管理を提供
- **データレイヤー**: MomentsAPIクラスがin-memoryモックストレージ（ハードコードされた6件のmoment）を提供
- **型定義**: Moment、CityPin、TimeCategory、User型が定義済み
- **ナビゲーション**: AuthStack (SignIn) と MainStack (Home, MoodBoard) の基本的な構造
- **部分的な画面**: SignInScreen、MainScreen (placeholder)、MoodBoardScreen、MapScreen
- **依存関係**: React Navigation 6.x、Mapbox Maps 10.2.10、AsyncStorage 1.21

**尊重すべきパターン**:
- モックAPIはサービスクラス（静的メソッド）としてカプセル化
- 認証状態はReact Contextを介してグローバルに管理
- 型定義は `src/types/` に一元化
- 画面コンポーネントは `src/screens/` に配置、再利用可能なコンポーネントは `src/components/` に配置

### アーキテクチャパターン & 境界マップ

```mermaid
graph TB
    subgraph Presentation Layer
        SignInScreen[SignInScreen]
        MapScreen[MapScreen]
        MoodBoardScreen[MoodBoardScreen]
        MomentDetailScreen[MomentDetailScreen]
        UploadScreen[UploadScreen]
        ProfileScreen[ProfileScreen]
    end

    subgraph Component Library
        MomentCard[MomentCard]
        CityPinMarker[CityPinMarker]
        TimeCategorySelector[TimeCategorySelector]
        VideoPlayer[VideoPlayer]
        BottomSheet[BottomSheet]
    end

    subgraph Navigation Layer
        AuthStack[AuthStack]
        MainTabs[MainTabs: Map, Upload, Profile]
        ModalStack[ModalStack: MomentDetail, MoodBoard]
    end

    subgraph State Management
        AuthContext[AuthContext: Mock Auth]
        LocationContext[LocationContext: Geolocation]
    end

    subgraph Service Layer Mock
        MomentsAPI[MomentsAPI: Mock CRUD]
        UsersAPI[UsersAPI: Mock Profiles]
        LocationService[LocationService: Geolocation]
        MediaService[MediaService: Image Picker]
    end

    subgraph Data Layer
        AsyncStorage[AsyncStorage: Session Only]
        InMemoryStore[In-Memory: Moments & Reactions]
    end

    subgraph External Dependencies
        ReactNavigation[React Navigation]
        MapboxMaps[Mapbox Maps SDK]
        ImagePicker[react-native-image-picker]
        Video[react-native-video]
        Geolocation[react-native-geolocation]
    end

    SignInScreen --> AuthContext
    MapScreen --> MomentsAPI
    MapScreen --> CityPinMarker
    MapScreen --> BottomSheet
    MoodBoardScreen --> MomentsAPI
    MoodBoardScreen --> MomentCard
    MomentDetailScreen --> MomentsAPI
    MomentDetailScreen --> VideoPlayer
    UploadScreen --> MediaService
    UploadScreen --> LocationService
    UploadScreen --> MomentsAPI
    ProfileScreen --> UsersAPI

    AuthStack --> SignInScreen
    MainTabs --> MapScreen
    MainTabs --> UploadScreen
    MainTabs --> ProfileScreen
    ModalStack --> MomentDetailScreen
    ModalStack --> MoodBoardScreen

    AuthContext --> AsyncStorage
    MomentsAPI --> InMemoryStore
    UsersAPI --> InMemoryStore
    LocationService --> Geolocation
    MediaService --> ImagePicker

    MapScreen --> MapboxMaps
    MomentDetailScreen --> Video
```

**アーキテクチャ統合**:
- **選択されたパターン**: レイヤードアーキテクチャ（Presentation → Services → Data）+ モックレイヤー分離
- **ドメイン/機能境界**:
  - **認証ドメイン**: AuthContext、SignInScreen
  - **発見ドメイン**: MapScreen、CityPinMarker、BottomSheet
  - **閲覧ドメイン**: MoodBoardScreen、MomentDetailScreen、MomentCard、TimeCategorySelector、VideoPlayer
  - **投稿ドメイン**: UploadScreen、MediaService、LocationService
  - **プロフィールドメイン**: ProfileScreen、UsersAPI
- **保持された既存パターン**: モックAPIサービスクラス、React Context状態管理、型中心設計
- **新しいコンポーネントの根拠**:
  - **BottomTabNavigator**: 主要な3セクション（Map、Upload、Profile）へのユーザーアクセスを提供
  - **MomentDetailScreen**: フルスクリーンmoment表示、動画再生、スワイプナビゲーション
  - **UploadScreen**: カメラ/ギャラリー統合、メタデータ入力、プレビュー
  - **ProfileScreen**: ユーザーmoment、SNSリンク、貢献度メトリクス
  - **UsersAPI**: プロフィールデータのモック（name、avatar、SNSリンク）
- **Steering準拠**: 街主体の世界観維持（コメントなし、ランキングなし）、美的で静かなデザイン

### 技術スタック

| レイヤー | 選択 / バージョン | 機能での役割 | 備考 |
|-------|------------------|-----------------|-------|
| Frontend / UI | React Native 0.73.0 | クロスプラットフォームモバイルアプリフレームワーク | 既存の依存関係 |
| ナビゲーション | React Navigation 6.x | 画面ルーティング、タブ/スタックナビゲーター | 既存の依存関係 |
| 地図 | Mapbox Maps SDK 10.2.10 | インタラクティブマップ、カスタムマーカー、ジオロケーション | 既存の依存関係 |
| 状態管理 | React Context API | グローバル認証状態、ロケーション状態 | ビルトイン、外部ライブラリ不要 |
| 永続化 | AsyncStorage 1.21.0 | モックセッションストレージ（認証のみ） | 既存の依存関係、momentには使用しない |
| メディア選択 | react-native-image-picker 5.x | カメラ起動、ギャラリー選択 | **新しい依存関係** - シンプルさと実績で選択 |
| 動画再生 | react-native-video 6.x | MomentDetail画面での動画再生コントロール | **新しい依存関係** - 標準ライブラリ、広く採用されている |
| ジオロケーション | @react-native-community/geolocation 3.x | 現在地検出、街名解決 | **新しい依存関係** - 公式コミュニティパッケージ |
| 型システム | TypeScript 5.3+ | コンパイル時の型安全性、インテリセンス | 既存の依存関係 |

**技術選択の根拠**（詳細は `research.md` を参照）:
- **react-native-image-picker**: 軽量、カメラとギャラリーの両方をサポート、活発にメンテナンス。react-native-cameraより複雑性が低い。
- **react-native-video**: React Native動画再生の事実上の標準、コントロール付きUI、React Native 0.73と互換性あり。
- **@react-native-community/geolocation**: 公式コミュニティパッケージ、iOS/Android位置情報サービスの信頼性の高い抽象化。

## システムフロー

### ユーザー認証フロー

```mermaid
sequenceDiagram
    participant User
    participant SignInScreen
    participant AuthContext
    participant AsyncStorage
    participant MainTabs

    User->>SignInScreen: メール/パスワード入力
    SignInScreen->>AuthContext: signIn(email, password)
    AuthContext->>AuthContext: モックユーザーセッション作成
    AuthContext->>AsyncStorage: セッション保存
    AuthContext->>MainTabs: 認証済み状態に遷移
    MainTabs->>User: Map画面表示
```

**主要な決定事項**:
- 任意の認証情報がモック認証を通過（バリデーションなし）
- セッションはAsyncStorageに永続化され、アプリ再起動時に復元
- 認証状態の変更により、AuthStackとMainTabsNavigator間で自動的に切り替え

### Moment閲覧フロー (Map → MoodBoard → Detail)

```mermaid
sequenceDiagram
    participant User
    participant MapScreen
    participant MoodBoardScreen
    participant MomentDetailScreen
    participant MomentsAPI

    User->>MapScreen: 都市ピンをタップ
    MapScreen->>MomentsAPI: getTopMomentsForCity(cityName, 3)
    MomentsAPI-->>MapScreen: top 3 moments
    MapScreen->>User: プレビューBottomSheet表示
    User->>MapScreen: "ムードボードを見る"をタップ
    MapScreen->>MoodBoardScreen: navigate(cityName)
    MoodBoardScreen->>MomentsAPI: getMoodBoard(cityName, timeCategory)
    MomentsAPI-->>MoodBoardScreen: filtered moments
    MoodBoardScreen->>User: グリッド表示
    User->>MoodBoardScreen: momentカードをタップ
    MoodBoardScreen->>MomentDetailScreen: navigate(momentId)
    MomentDetailScreen->>User: フルスクリーン表示
```

**主要な決定事項**:
- MapScreenはプレビュー用に上位3件のmomentのみを読み込む（パフォーマンス最適化）
- MoodBoardScreenは選択された時間帯のすべてのmomentをフェッチ
- MomentDetailScreenはスワイプナビゲーション用に隣接momentをプリフェッチ

### Momentアップロードフロー

```mermaid
sequenceDiagram
    participant User
    participant UploadScreen
    participant MediaService
    participant LocationService
    participant MomentsAPI
    participant MoodBoardScreen

    User->>UploadScreen: "カメラ"または"ギャラリー"をタップ
    UploadScreen->>MediaService: launchCamera() / launchImageLibrary()
    MediaService-->>UploadScreen: 選択された画像/動画
    UploadScreen->>LocationService: getCurrentLocation()
    LocationService-->>UploadScreen: 緯度/経度
    UploadScreen->>UploadScreen: 時間帯を判定 (morning/day/night)
    UploadScreen->>User: プレビュー + メタデータ表示
    User->>UploadScreen: "アップロード"をタップ
    UploadScreen->>MomentsAPI: createMoment(momentData)
    MomentsAPI->>MomentsAPI: 一意のIDを生成、in-memoryに追加
    MomentsAPI-->>UploadScreen: 成功
    UploadScreen->>MoodBoardScreen: navigate(cityName)
    MoodBoardScreen->>User: 新しいmomentを含むグリッド表示
```

**主要な決定事項**:
- 位置情報が利用できない場合、ユーザーは手動で街名を選択
- 時間帯は現在時刻から自動判定（朝: 5-11、昼: 11-17、夜: 17-5）、手動上書き可能
- アップロードされたmomentはin-memoryストアに追加され、アプリ再起動時にリセット
- アップロード成功後、ユーザーは該当する街のMoodBoardに遷移してmomentを確認

## 要件トレーサビリティ

| 要件 | 概要 | コンポーネント | インターフェース | フロー |
|-------------|---------|------------|------------|-------|
| 1 | モック認証とセッション管理 | AuthContext, SignInScreen | AuthContextValue, signIn, signOut | ユーザー認証フロー |
| 2 | マップベースのホーム画面 | MapScreen, CityPinMarker | MapScreenProps, CityPinMarkerProps | Map → MoodBoard |
| 3 | 代表momentオーバーレイ | RepresentativeMomentsOverlay | RepresentativeMomentsOverlayProps | Map → MomentDetail |
| 4 | 時間帯タブ付きMoodBoard | MoodBoardScreen, TimeCategorySelector | MoodBoardScreenProps, TimeCategorySelectorProps | MoodBoard表示 |
| 5 | MoodBoardグリッド表示 | MoodBoardScreen, MomentCard | MomentCardProps | MoodBoard表示 |
| 6 | Momentカードコンポーネント | MomentCard, ReactionButton | MomentCardProps, onReactionToggle | リアクション追加 |
| 7 | Moment詳細画面 | MomentDetailScreen | MomentDetailScreenProps | MomentDetail表示 |
| 8 | 動画再生 | VideoPlayer | VideoPlayerProps | MomentDetail表示 |
| 9 | ユーザープロフィール表示 | ProfileScreen, UsersAPI | ProfileScreenProps, User | プロフィール表示 |
| 10 | カメラ/ギャラリー統合 | UploadScreen, MediaService | MediaServiceInterface, launchCamera, launchImageLibrary | Momentアップロード |
| 11 | アップロードプレビュー | UploadScreen, LocationService | UploadScreenProps, getCurrentLocation | Momentアップロード |
| 12 | モックアップロード | MomentsAPI | createMoment | Momentアップロード |
| 13 | ボトムタブナビゲーション | MainTabNavigator | BottomTabNavigatorProps | 画面間遷移 |
| 14 | モックAPI | MomentsAPI, UsersAPI | MomentsAPIInterface, UsersAPIInterface | すべてのデータフェッチフロー |
| 15 | ビジュアルデザイン | 共通スタイル、テーマ定義 | theme.ts, colors.ts | すべての画面 |
| 16 | エラーハンドリング | ErrorBoundary, EmptyState | ErrorBoundaryProps, EmptyStateProps | すべてのフロー |
| 17 | パフォーマンス最適化 | FlatList最適化、画像遅延ロード、メモ化 | - | MoodBoard、MomentDetailスクロール |
| 18 | 位置情報アクセシビリティ | LocationService, LocationPermissionModal | LocationServiceInterface, requestPermission | Momentアップロード |

## コンポーネントとインターフェース

### コンポーネントサマリー

| コンポーネント | ドメイン/レイヤー | 意図 | 要件カバレッジ | 主要な依存関係 (P0/P1) | 契約 |
|-----------|--------------|--------|--------------|--------------------------|-----------|
| AuthContext | 状態管理 | モック認証セッション管理 | 1 | AsyncStorage (P0) | State |
| SignInScreen | 認証 | メール/パスワードモックログイン | 1 | AuthContext (P0) | - |
| MapScreen | 発見 | 都市ピン付きMapbox地図 | 2, 3 | MomentsAPI (P0), Mapbox (P0) | - |
| CityPinMarker | 発見 | 動的スタイリングの都市マーカー | 2 | Mapbox (P0) | Props |
| RepresentativeMomentsOverlay | 発見 | 地図上の上位momentサムネイル | 3 | Mapbox (P0), MomentsAPI (P1) | Props |
| BottomSheet | 共通 | 都市プレビューモーダル | 2 | - | Props |
| MoodBoardScreen | 閲覧 | 時間帯タブ付きmomentグリッド | 4, 5 | MomentsAPI (P0), MomentCard (P0) | - |
| TimeCategorySelector | 閲覧 | 朝/昼/夜タブセレクター | 4 | - | Props |
| MomentCard | 閲覧 | リアクション付きmomentサムネイル | 5, 6 | - | Props |
| MomentDetailScreen | 閲覧 | フルスクリーンmoment + メタデータ | 7, 8 | MomentsAPI (P0), VideoPlayer (P1) | - |
| VideoPlayer | 閲覧 | 動画再生コントロール | 8 | react-native-video (P0) | Props |
| UploadScreen | 投稿 | カメラ/ギャラリー + プレビュー | 10, 11, 12 | MediaService (P0), LocationService (P1) | - |
| ProfileScreen | プロフィール | ユーザーmoment + SNSリンク | 9 | UsersAPI (P0) | - |
| MainTabNavigator | ナビゲーション | Map/Upload/Profileタブ | 13 | React Navigation (P0) | - |
| MomentsAPI | サービス | モックmoment CRUD | 2-8, 12, 14 | In-Memory Store (P0) | Service |
| UsersAPI | サービス | モックユーザープロフィール | 9, 14 | In-Memory Store (P0) | Service |
| MediaService | サービス | カメラ/ギャラリー起動 | 10 | react-native-image-picker (P0) | Service |
| LocationService | サービス | ジオロケーション | 11, 18 | @react-native-community/geolocation (P0) | Service |

### 状態管理

#### AuthContext

| フィールド | 詳細 |
|-------|--------|
| 意図 | モックユーザー認証状態をグローバルに管理し、AsyncStorageで永続化 |
| 要件 | 1 |

**責務と制約**
- モックユーザーセッションの作成、保存、削除
- AsyncStorageから認証状態を復元
- 認証状態の変更時にUIの再レンダリングをトリガー
- 制約: 実際のバリデーションなし（任意の認証情報が通過）

**依存関係**
- Outbound: AsyncStorage — セッション永続化 (P0)

**契約**: State [x]

##### State Management
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  momentCount: number;
  totalReactions: number;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}
```

- **状態モデル**: ユーザーオブジェクト、認証済みフラグ、読み込み状態
- **永続化と一貫性**: セッションはAsyncStorageに永続化、アプリ起動時に復元
- **並行性戦略**: シングルスレッド（React状態更新）、競合状態なし

**実装ノート**
- 統合: `useAuth()` フックがAuthContextValueを公開、すべての画面で使用可能
- バリデーション: モック認証のためバリデーションなし、実稼働時にはFirebase Authで置き換え
- リスク: AsyncStorageの失敗は静かに処理（フォールバックはゲスト状態）

### サービスレイヤー

#### MomentsAPI

| フィールド | 詳細 |
|-------|--------|
| 意図 | モックmoment CRUD操作とリアクション管理を提供 |
| 要件 | 2, 3, 4, 5, 6, 7, 12, 14 |

**責務と制約**
- ハードコードされた6件のmomentでin-memoryストアを初期化
- 街名と時間帯によるmomentのフィルタリング
- リアクション数の追加/削除（in-memoryのみ）
- 新しいmomentの作成（in-memoryに追加、再起動時にリセット）
- 制約: データ永続化なし、最大50件のmoment（パフォーマンス制限）

**依存関係**
- Inbound: MapScreen, MoodBoardScreen, MomentDetailScreen, UploadScreen — データフェッチ (P0)
- Outbound: In-Memory Store (JavaScript Map) — データストレージ (P0)

**契約**: Service [x]

##### Service Interface
```typescript
interface MomentsAPI {
  getMoodBoard(cityName: string, timeCategory: TimeCategory): Promise<Moment[]>;
  getCitiesWithMoments(): Promise<CityPin[]>;
  getTopMomentsForCity(cityName: string, limit: number): Promise<Moment[]>;
  getMomentById(momentId: string): Promise<Moment | null>;
  createMoment(momentData: Omit<Moment, 'id' | 'reactionCount' | 'createdAt' | 'updatedAt'>): Promise<Moment>;
  addReaction(momentId: string): Promise<void>;
  removeReaction(momentId: string): Promise<void>;
  hasReacted(momentId: string): boolean;
}
```

- **前提条件**: なし（モックAPIは常に成功）
- **後提条件**: データ変更はin-memoryストアに反映、リアクション変更は即座に表示
- **不変条件**: moment IDは一意、reactionCountは非負

**実装ノート**
- 統合: 静的メソッド、すべてのメソッドは200-500msの遅延をシミュレート（`setTimeout`）
- バリデーション: 基本的なnullチェック、無効なIDの場合はnullを返す
- リスク: アプリ再起動時にアップロードされたmomentが失われる（ユーザードキュメントで明確化）

#### UsersAPI

| フィールド | 詳細 |
|-------|--------|
| 意図 | モックユーザープロフィールデータとユーザーmomentを提供 |
| 要件 | 9, 14 |

**責務と制約**
- ユーザーIDでユーザープロフィールをフェッチ
- ユーザーIDでmomentをフェッチ
- プロフィールフィールド（名前、アバター、SNSリンク）を更新
- 制約: 3件のハードコードされたユーザー、実際のプロフィール画像なし（プレースホルダーURL）

**依存関係**
- Inbound: ProfileScreen, MomentDetailScreen — ユーザーデータ (P0)
- Outbound: In-Memory Store (JavaScript Map) — ユーザーストレージ (P0)

**契約**: Service [x]

##### Service Interface
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  momentCount: number;
  totalReactions: number;
}

interface UsersAPI {
  getUserById(userId: string): Promise<User | null>;
  getMomentsByUserId(userId: string): Promise<Moment[]>;
  updateProfile(userId: string, profileData: Partial<User>): Promise<User>;
}
```

- **前提条件**: なし
- **後提条件**: プロフィール更新はin-memoryストアに反映
- **不変条件**: ユーザーIDは一意、momentCountとtotalReactionsは非負

**実装ノート**
- 統合: AuthContextから現在のユーザーIDを取得、ProfileScreenがUsersAPIを呼び出してデータを表示
- バリデーション: 無効なIDの場合はnullを返す
- リスク: プロフィール更新は一時的（再起動時にリセット）

#### MediaService

| フィールド | 詳細 |
|-------|--------|
| 意図 | カメラ起動とギャラリー選択のネイティブメディアピッカーを提供 |
| 要件 | 10 |

**責務と制約**
- デバイスカメラを起動して写真/動画を撮影
- ギャラリーから既存のメディアを選択
- ファイルサイズを検証（50MB以下）
- ファイルタイプを検証（JPEG、PNG、MP4、MOV）
- 制約: iOSのカメラとフォトライブラリのパーミッションが必要

**依存関係**
- Inbound: UploadScreen — メディア選択 (P0)
- External: react-native-image-picker — ネイティブメディアピッカー (P0)

**契約**: Service [x]

##### Service Interface
```typescript
interface MediaAsset {
  uri: string;
  type: 'image' | 'video';
  fileName: string;
  fileSize: number;
  width: number;
  height: number;
}

interface MediaService {
  launchCamera(options?: MediaOptions): Promise<MediaAsset | null>;
  launchImageLibrary(options?: MediaOptions): Promise<MediaAsset | null>;
  validateFileSize(asset: MediaAsset, maxSizeMB: number): boolean;
}

interface MediaOptions {
  mediaType: 'photo' | 'video' | 'mixed';
  quality?: number; // 0-1
  videoQuality?: 'low' | 'medium' | 'high';
}
```

- **前提条件**: カメラ/ギャラリーパーミッションが付与されている
- **後提条件**: 選択されたメディアアセットまたはnull（キャンセル時）を返す
- **不変条件**: 返されたアセットは検証されたファイルタイプとサイズ

**実装ノート**
- 統合: iOSの`Info.plist`にカメラとフォトライブラリの使用説明を追加
- バリデーション: ファイルサイズが50MBを超える場合、UploadScreenにエラーを返す
- リスク: パーミッション拒否はエラーとして処理、パーミッション設定へのナビゲーションを促す

#### LocationService

| フィールド | 詳細 |
|-------|--------|
| 意図 | 現在地の検出と街名への変換を提供 |
| 要件 | 11, 18 |

**責務と制約**
- デバイスGPSから現在の緯度/経度を取得
- 座標を街名にリバースジオコード（モック実装：東京にハードコード）
- 位置情報パーミッションをリクエスト
- 制約: 実際のリバースジオコーディングなし（モック版では東京にハードコード）

**依存関係**
- Inbound: UploadScreen — 現在地検出 (P1)
- External: @react-native-community/geolocation — ネイティブ位置情報 (P0)

**契約**: Service [x]

##### Service Interface
```typescript
interface LocationCoords {
  latitude: number;
  longitude: number;
}

interface LocationService {
  getCurrentLocation(): Promise<LocationCoords>;
  getCityName(coords: LocationCoords): Promise<string>;
  requestPermission(): Promise<boolean>;
}
```

- **前提条件**: なし（パーミッション拒否の場合はエラーをスロー）
- **後提条件**: 現在の座標または街名を返す
- **不変条件**: 緯度は -90 ~ 90、経度は -180 ~ 180

**実装ノート**
- 統合: UploadScreenがLocationServiceを呼び出して街名を自動入力
- バリデーション: パーミッション拒否時にUploadScreenにエラーを返す、手動フォールバックを表示
- リスク: リバースジオコーディングAPIなし（モック版では「東京」にハードコード）、将来のフェーズでGoogle Maps APIを統合

### プレゼンテーションレイヤー

#### MapScreen

| フィールド | 詳細 |
|-------|--------|
| 意図 | 都市ピンと代表moment表示のMapbox地図を表示 |
| 要件 | 2, 3 |

**責務と制約**
- Mapbox地図を東京中心で表示
- CityPinMarkerコンポーネントを使用して都市ピンを描画
- RepresentativeMomentsOverlayコンポーネントを使用して上位momentを表示
- ピンタップ時にプレビューBottomSheetを表示
- 現在地ボタンをサポート
- 制約: 初期ビューは東京にハードコード、地図タイルはMapbox APIキーが必要

**依存関係**
- Inbound: MainTabNavigator — ナビゲーション (P0)
- Outbound: MomentsAPI — 都市とmomentデータ (P0), CityPinMarker, RepresentativeMomentsOverlay, BottomSheet (P0), Mapbox (P0)

**実装ノート**
- 統合: MapboxGL.MapViewをレンダリング、useEffect内でMomentsAPI.getCitiesWithMoments()を呼び出してピンデータを読み込む
- バリデーション: Mapboxアクセストークンが環境変数（`MAPBOX_ACCESS_TOKEN`）に設定されているか確認
- リスク: Mapbox APIキーなしでは地図が読み込まれない

#### MoodBoardScreen

| フィールド | 詳細 |
|-------|--------|
| 意図 | 時間帯タブでフィルタリングされた2カラムのmomentグリッドを表示 |
| 要件 | 4, 5 |

**責務と制約**
- 街名をヘッダーに表示
- TimeCategorySelectorを使用して朝/昼/夜タブを提供
- FlatListを使用して2カラムグリッドでmomentを表示
- MomentCardコンポーネントを使用して各momentをレンダリング
- プルトゥリフレッシュと無限スクロール（ページネーションが実装されている場合）をサポート
- 制約: パフォーマンスのため一度に最大50件のmoment

**依存関係**
- Inbound: MapScreen, MainTabNavigator — ナビゲーション (P0)
- Outbound: MomentsAPI — momentデータ (P0), TimeCategorySelector, MomentCard (P0)

**実装ノート**
- 統合: route.paramsから街名を受け取り、MomentsAPI.getMoodBoard(cityName, timeCategory)を呼び出してmomentを読み込む
- バリデーション: momentが空の場合、EmptyStateコンポーネントを表示
- リスク: 多数のmoment（50件以上）でパフォーマンスが低下する可能性、FlatListの最適化が必要（windowSize、removeClippedSubviews）

#### MomentDetailScreen

| フィールド | 詳細 |
|-------|--------|
| 意図 | momentをフルスクリーンで表示、メタデータ、リアクションボタン、動画再生をサポート |
| 要件 | 7, 8 |

**責務と制約**
- momentを全画面サイズで表示（画像または動画）
- メタデータを表示（投稿日時、街名、時間帯、リアクション数）
- リアクションボタンを提供（ハートアイコン）
- 動画momentの場合、VideoPlayerコンポーネントをレンダリング
- 左右スワイプで前後のmomentに遷移
- スワイプダウンまたは戻るボタンでMoodBoardに戻る
- 制約: スワイプナビゲーションはMoodBoardのmomentリスト内のみ

**依存関係**
- Inbound: MoodBoardScreen, MapScreen (RepresentativeMomentsOverlay経由) — ナビゲーション (P0)
- Outbound: MomentsAPI — moment詳細とリアクション (P0), VideoPlayer (P1 - 動画momentの場合のみ)

**実装ノート**
- 統合: route.paramsからmomentIdを受け取り、MomentsAPI.getMomentById(momentId)を呼び出してmoment詳細を読み込む
- バリデーション: momentIdが無効な場合、エラー画面またはMoodBoardに戻る
- リスク: 大きな動画ファイル（>50MB）はメモリ不足エラーを引き起こす可能性、MediaServiceでファイルサイズ検証を強制

#### UploadScreen

| フィールド | 詳細 |
|-------|--------|
| 意図 | カメラ/ギャラリー選択、プレビュー、メタデータ入力、momentアップロードを提供 |
| 要件 | 10, 11, 12 |

**責務と制約**
- "カメラ"と"ギャラリー"ボタンを表示
- MediaServiceを呼び出してカメラ/ギャラリーを起動
- 選択されたメディアをプレビュー
- LocationServiceを使用して街名を自動検出
- 現在時刻から時間帯を自動判定
- 街名と時間帯の手動上書きを許可
- MomentsAPIを呼び出してmomentを作成
- 制約: ファイルサイズ50MB以下、JPEG/PNG/MP4/MOV形式のみ

**依存関係**
- Inbound: MainTabNavigator — ナビゲーション (P0)
- Outbound: MediaService — メディア選択 (P0), LocationService — 街名検出 (P1), MomentsAPI — momentアップロード (P0)

**実装ノート**
- 統合: "カメラ"ボタンタップでMediaService.launchCamera()を呼び出し、"ギャラリー"ボタンタップでMediaService.launchImageLibrary()を呼び出す
- バリデーション: ファイルサイズ>50MBの場合、エラーメッセージを表示してプレビューを防止
- リスク: カメラ/ギャラリーパーミッション拒否はエラーとして処理、パーミッション設定へのナビゲーションを促す

#### ProfileScreen

| フィールド | 詳細 |
|-------|--------|
| 意図 | ユーザープロフィール、moment、SNSリンク、貢献度メトリクスを表示 |
| 要件 | 9 |

**責務と制約**
- ユーザー名、アバター、moment数を表示
- SNSリンクボタンを表示（Instagram、X/Twitter）
- グリッドレイアウトでユーザーのmomentを表示
- 貢献度メトリクス（合計投稿数、合計リアクション数）を表示
- 自分のプロフィールを表示する場合、設定/編集ボタンを提供
- 制約: SNSリンクはブラウザで外部リンクとして開く

**依存関係**
- Inbound: MainTabNavigator, MomentDetailScreen (ユーザー名タップ経由) — ナビゲーション (P0)
- Outbound: UsersAPI — ユーザーデータとmoment (P0), MomentCard (P0)

**実装ノート**
- 統合: route.paramsからuserIdを受け取る（デフォルトは現在のユーザー）、UsersAPI.getUserById()を呼び出してプロフィールを読み込む
- バリデーション: userIdが無効な場合、エラー画面を表示
- リスク: 外部SNSリンクはアプリ内ブラウザを開く可能性、ユーザーエクスペリエンスを中断

### コンポーネントライブラリ

#### MomentCard

```typescript
interface MomentCardProps {
  moment: Moment;
  size?: 'small' | 'medium' | 'large'; // reactionCountに基づく動的サイズ
  onPress: () => void;
  onReactionToggle: (momentId: string) => void;
}
```

**実装ノート**: サムネイルを表示、リアクションボタンをオーバーレイ、リアクション数を表示。MoodBoardScreenとProfileScreenで使用。

#### CityPinMarker

```typescript
interface CityPinMarkerProps {
  cityName: string;
  momentCount: number;
  coordinate: [number, number]; // [longitude, latitude]
  onPress: () => void;
}
```

**実装ノート**: Mapbox `PointAnnotation` を使用してカスタムマーカーを描画。サイズと色はmomentCountに基づいて動的に計算（少ない: 紫、多い: 金色）。

#### TimeCategorySelector

```typescript
interface TimeCategorySelectorProps {
  selectedCategory: TimeCategory;
  onCategoryChange: (category: TimeCategory) => void;
}
```

**実装ノート**: 朝/昼/夜の3つのタブボタン。選択されたタブをハイライト、スムーズなアニメーション遷移。MoodBoardScreenで使用。

#### VideoPlayer

```typescript
interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  autoPlay?: boolean;
}
```

**実装ノート**: react-native-videoを使用して再生/一時停止、シーク、時間表示のコントロールを提供。MomentDetailScreenで使用。

#### BottomSheet

```typescript
interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}
```

**実装ノート**: 都市プレビュー用のモーダルボトムシート。スワイプダウンまたは背景タップで閉じる。MapScreenで使用。

## データモデル

### ドメインモデル

**エンティティ**:
- **Moment**: ユーザーが投稿した写真/動画、位置情報、時間帯、リアクション数を持つ
- **User**: プロフィール情報、SNSリンク、貢献度メトリクスを持つ
- **CityPin**: 地図表示用の集約データ（街名、momentCount、座標）

**値オブジェクト**:
- **TimeCategory**: 'morning' | 'day' | 'night'（時間帯の列挙型）
- **LocationCoords**: { latitude: number, longitude: number }（位置座標）

**ビジネスルールと不変条件**:
- Momentは特定のユーザー、街、時間帯に属する
- リアクション数は非負
- 時間帯は投稿時刻から自動判定（朝: 5-11、昼: 11-17、夜: 17-5）
- ユーザーは1つのmomentに1回のみリアクション可能（重複防止）

### 論理データモデル

**構造定義**:
```typescript
interface Moment {
  id: string; // UUID
  userId: string; // User.idへの外部キー
  cityName: string; // 街の識別子
  mediaUrl: string; // 画像/動画のURL
  thumbnailUrl?: string; // オプションのサムネイル
  mediaType: 'image' | 'video';
  timeCategory: TimeCategory;
  latitude: number;
  longitude: number;
  reactionCount: number;
  staticScore: number; // 将来のAIスコアリング用（現在は未使用）
  createdAt: Date;
  updatedAt: Date;
}

interface User {
  id: string; // UUID
  email: string;
  username: string;
  avatar?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  momentCount: number; // 計算フィールド
  totalReactions: number; // 計算フィールド
}

interface CityPin {
  cityName: string; // 主キー
  momentCount: number; // 集約カウント
  latitude: number;
  longitude: number;
}
```

**一貫性と整合性**:
- Momentのリアクション変更はin-memoryストアで即座に反映
- ユーザーのmomentCountとtotalReactionsは計算フィールド（Momentデータから集約）
- トランザクション境界: なし（in-memoryストア、ACIDプロパティなし）

### 物理データモデル

**In-Memory Store (JavaScript Map)**:
- `momentsStore: Map<string, Moment>` — momentIdをキーとして索引
- `usersStore: Map<string, User>` — userIdをキーとして索引
- `reactionsStore: Set<string>` — "userId:momentId"形式で保存（重複防止）

**インデックス戦略**:
- なし（in-memoryストア、インデックスなしで十分な速さ）

**永続化戦略**:
- セッションのみAsyncStorageに永続化（User認証状態）
- MomentとReactionはin-memoryのみ（再起動時にリセット）

### データ契約と統合

**API データ転送**:
```typescript
// createMoment リクエスト
type CreateMomentRequest = Omit<Moment, 'id' | 'reactionCount' | 'createdAt' | 'updatedAt'>;

// createMoment レスポンス
type CreateMomentResponse = Moment;

// getMoodBoard レスポンス
type GetMoodBoardResponse = Moment[];

// getUserById レスポンス
type GetUserByIdResponse = User | null;
```

**バリデーションルール**:
- `mediaUrl`: 非空文字列、有効なURI形式
- `fileSize`: アップロード時に50MB以下
- `timeCategory`: 'morning' | 'day' | 'night' のみ
- `latitude`: -90 ~ 90
- `longitude`: -180 ~ 180

**シリアライゼーション形式**: JSON（すべてのAPI応答）

## エラーハンドリング

### エラー戦略
モックフェーズは開発と検証に重点を置くため、包括的なエラーハンドリングよりもユーザーフレンドリーなメッセージを優先します。

### エラーカテゴリと応答
**ユーザーエラー**:
- パーミッション拒否（カメラ、ギャラリー、位置情報） → 設定へのナビゲーションと説明を含む明確なメッセージを表示
- 無効なファイルサイズ（>50MB） → "ファイルサイズは50MB以下にしてください"と表示
- 空のmomentリスト → EmptyStateコンポーネント（イラストと"momentがまだありません"メッセージ）

**システムエラー**:
- ネットワークタイムアウト（シミュレート） → "ネットワークエラー。再試行してください。"と再試行ボタンを表示
- Mapbox API失敗 → "地図を読み込めませんでした"とMapboxトークンのチェックを促す
- react-native-image-pickerのクラッシュ → "メディア選択に失敗しました。もう一度お試しください。"と表示

**ビジネスロジックエラー**:
- 重複リアクション → 静かに無視（UIに変更なし）
- 無効なmoment ID → MoodBoardまたはMapに戻る

### モニタリング
- すべてのエラーはデバッグ用に`console.error()`に記録
- エラー追跡またはクラッシュレポートサービスなし（モックフェーズではスコープ外）

## テストストラテジー

### ユニットテスト
- MomentsAPI.getMoodBoard() — 街名と時間帯によるフィルタリングを検証
- MomentsAPI.addReaction() / removeReaction() — リアクション数の増減とin-memoryストアの更新を検証
- AuthContext.signIn() — モックユーザーセッションの作成とAsyncStorage永続化を検証
- LocationService.getCityName() — 座標から街名への変換（モック実装）を検証
- calculateFanPositions() (RepresentativeMomentsOverlay) — 扇状の座標計算を検証

### 統合テスト
- MapScreen → MoodBoardScreen遷移 — 都市ピンタップでMoodBoardに遷移し、正しい街名が渡されることを検証
- MoodBoardScreen → MomentDetailScreen遷移 — momentカードタップでMomentDetailに遷移し、正しいmomentIdが渡されることを検証
- UploadScreen → MomentsAPI.createMoment() — メディア選択、プレビュー、アップロードフローを検証
- AuthContext → SignInScreen → MainTabs — サインインフロー、セッション永続化、MainTabsへの遷移を検証

### E2E / UIテスト
- サインインフロー — メール/パスワード入力、サインイン、Map画面表示
- Moment閲覧フロー — Map → 都市ピンタップ → プレビューBottomSheet → MoodBoard → momentタップ → MomentDetail
- アップロードフロー — Upload → カメラ起動 → 撮影 → プレビュー → メタデータ入力 → アップロード → MoodBoard表示
- リアクションフロー — MomentDetailでハートアイコンタップ → リアクション数増加 → MoodBoardで更新されたカウント表示

### パフォーマンス / 負荷テスト（該当する場合）
- MoodBoardスクロール — 50件のmomentで60fpsスクロールパフォーマンスを検証
- MapScreen描画 — 10個の都市ピンと30個のmomentオーバーレイでスムーズなマップインタラクションを検証
- 画像遅延ロード — 高速スクロール時にサムネイルが正しく読み込まれることを検証

## オプションセクション

### セキュリティ考慮事項
- **認証**: モック認証はバリデーションなし（実稼働時にはFirebase Authで置き換え）
- **データプライバシー**: in-memoryストア、外部サービスへのデータ送信なし
- **パーミッション**: カメラ、ギャラリー、位置情報のパーミッションはネイティブOSダイアログで処理
- **外部リンク**: SNSリンクはブラウザで開く、悪意のあるURLのサニタイゼーションなし（ユーザーが自分のプロフィールを管理）

### パフォーマンスとスケーラビリティ
**ターゲットメトリクス**:
- MoodBoardスクロール: 60fps（FlatList最適化付き）
- MapScreen初期レンダリング: <2秒（10個の都市ピン）
- MomentDetailScreen遷移: <300ms（画像プリロード付き）

**スケーリングアプローチ**:
- モックフェーズは小規模データセット（50件のmoment以下）に限定
- Firebase統合フェーズではページネーション、無限スクロール、サーバー側フィルタリングを実装

**キャッシングストラテジー**:
- 画像サムネイルは React Native Image コンポーネントでキャッシュ
- Mapbox地図タイルは SDK でキャッシュ
- momentデータはキャッシュなし（in-memoryストアが常に最新）

**最適化技術**:
- FlatListの`windowSize`、`removeClippedSubviews`、`maxToRenderPerBatch`を使用
- React.memoを使用してMomentCard、CityPinMarkerの不要な再レンダリングを防止
- MomentDetailScreenのスワイプナビゲーション用に隣接momentを事前フェッチ

### 移行戦略
**フェーズ1: モックUI実装（現在のフェーズ）**
- すべての画面、コンポーネント、ナビゲーションフローを実装
- in-memoryモックAPIとAsyncStorageセッション永続化を使用

**フェーズ2: Firebase統合（後のフェーズ）**
- MomentsAPIをFirestore CRUD操作で置き換え
- AuthContextをFirebase Authenticationで置き換え
- UsersAPIをFirestore usersコレクションで置き換え
- Firebase Storageを使用してメディアアップロードを実装
- AsyncStorageをFirebase IDトークンストレージで置き換え

**ロールバックトリガー**:
- Firestore統合が2週間以内に完了しない → モック実装のままUI検証を継続
- Firebase Authビルドエラーが解決しない → モック認証を保持、Firestore統合のみを進める

**バリデーションチェックポイント**:
- すべての画面が完成し、ナビゲーションフローが動作
- 60fpsスクロールパフォーマンス達成
- ビジュアルデザインが製品ビジョン（暗いテーマ、静かな美学）と一致

## サポート参照

### TypeScript 型定義（完全版）

```typescript
// src/types/database.ts
export type TimeCategory = 'morning' | 'day' | 'night';

export interface Moment {
  id: string;
  userId: string;
  cityName: string;
  mediaUrl: string;
  thumbnailUrl?: string;
  mediaType: 'image' | 'video';
  timeCategory: TimeCategory;
  latitude: number;
  longitude: number;
  reactionCount: number;
  staticScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  momentCount: number;
  totalReactions: number;
}

export interface CityPin {
  cityName: string;
  momentCount: number;
  latitude: number;
  longitude: number;
}

export interface CityStats {
  cityName: string;
  momentCount: number;
  latestMomentAt: Date;
}

// src/types/navigation.ts
export type AuthStackParamList = {
  SignIn: undefined;
};

export type MainTabsParamList = {
  Map: undefined;
  Upload: undefined;
  Profile: { userId?: string };
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabsParamList>;
  MoodBoard: { cityName: string };
  MomentDetail: { momentId: string };
};

// src/types/auth.ts
export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}
```

### 新しい依存関係のインストール手順

```bash
# カメラ/ギャラリー統合
npm install react-native-image-picker@^5.0.0

# 動画再生
npm install react-native-video@^6.0.0

# ジオロケーション
npm install @react-native-community/geolocation@^3.0.0

# iOS ネイティブモジュールをリンク
cd ios && pod install && cd ..

# iOS Info.plist にパーミッション説明を追加
# NSCameraUsageDescription: "写真や動画を撮影してmomentを投稿するため"
# NSPhotoLibraryUsageDescription: "ギャラリーから写真や動画を選択するため"
# NSLocationWhenInUseUsageDescription: "現在地を検出して街名を自動入力するため"
```
