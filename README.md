# MoodTracks MVP

街のムードボード型都市プラットフォーム - 写真・動画を投稿し、時間帯別（朝/昼/夜）のムードボードとして表示

## アーキテクチャ

- **Mobile**: React Native 0.73.0 + TypeScript 5.3+
- **Backend**: Firebase Cloud Functions (Node.js 18)
- **Database**: Cloud Firestore
- **Storage**: Firebase Storage
- **Maps**: Mapbox GL Native

## 必要な環境

### 最小要件（バックエンド開発のみ）
- Docker & Docker Compose

### 完全な開発環境（モバイルアプリ開発含む）
- Node.js 18+
- npm または yarn
- **iOS開発（macOS限定）**:
  - Xcode 14+
  - CocoaPods
- **Android開発**:
  - Android Studio
  - Android SDK
  - Java JDK 11+

## セットアップ

### 1. クローン & 依存関係インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd moodtracks

# ルートの依存関係をインストール
npm install

# モバイルアプリの依存関係をインストール（モバイル開発する場合のみ）
cd mobile
npm install

# iOS用（macOSのみ）
cd ios && pod install && cd ..
```

### 2. Firebase セットアップ

#### 2-1. ローカル開発環境（Firebase Emulator）

```bash
# Firebase Emulator起動
docker-compose up firebase-emulator

# Emulator UI: http://localhost:4000
# Firestore: http://localhost:8080
# Auth: http://localhost:9099
# Storage: http://localhost:9199
# Functions: http://localhost:5001
```

#### 2-2. 本番環境（Firebase Console）

⚠️ **Task 1.3 完了には実際のFirebaseプロジェクト作成が必要です**

詳細な手順は [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) を参照:
- Firebase Console でプロジェクト作成（asia-northeast1リージョン）
- Firestore、Storage、Auth、Functions、FCM を有効化
- `mobile/.env.production` に認証情報を設定

### 3. モバイルアプリ開発（ローカル環境）

```bash
# Metro Bundler起動
npm run mobile:start

# 別ターミナルで
# iOS（macOSのみ）
npm run mobile:ios

# Android
npm run mobile:android
```

## プロジェクト構造

```
moodtracks/
├── mobile/              # React Native アプリ
│   ├── src/
│   │   ├── screens/    # 画面コンポーネント
│   │   ├── components/ # 再利用可能なコンポーネント
│   │   ├── services/   # API・ビジネスロジック
│   │   └── types/      # TypeScript型定義
│   └── package.json
│
├── functions/          # Cloud Functions
│   ├── src/
│   │   └── index.ts
│   └── package.json
│
├── shared/             # 共通型定義・ユーティリティ
│   └── types/
│
├── __tests__/          # テスト
├── .kiro/              # 仕様・設計ドキュメント
└── docker-compose.yml  # Docker環境設定
```

## 開発ワークフロー

### バックエンドのみ開発する場合

```bash
# 1. Emulator起動
docker-compose up -d

# 2. Functions編集
# functions/src/index.ts を編集

# 3. 自動リロードで反映される
```

### モバイルアプリ開発する場合

```bash
# 1. Emulator起動（バックエンド接続用）
docker-compose up -d

# 2. Metro Bundler起動
npm run mobile:start

# 3. アプリ起動
npm run mobile:ios    # または mobile:android

# 4. コード編集してホットリロード
```

## テスト

```bash
# 全テスト実行
npm test

# 特定のテストのみ
npm test -- __tests__/monorepo-structure.test.js

# テストカバレッジ
npm test -- --coverage
```

## デプロイ

```bash
# Cloud Functions デプロイ
npm run functions:deploy

# モバイルアプリビルド
# iOS（macOSのみ）
cd mobile/ios && xcodebuild ...

# Android
cd mobile/android && ./gradlew assembleRelease
```

## 環境変数

### モバイルアプリ (.env.production)

```env
FIREBASE_API_KEY=...
FIREBASE_AUTH_DOMAIN=...
FIREBASE_PROJECT_ID=...
MAPBOX_ACCESS_TOKEN=...
```

### Cloud Functions

```bash
# Mapbox Access Token設定
firebase functions:config:set mapbox.access_token="pk.eyJ..."
```

## トラブルシューティング

### "command not found: react-native"

```bash
npx react-native <command>
```

### iOS build fails

```bash
cd mobile/ios
pod deintegrate
pod install
```

### Android build fails

```bash
cd mobile/android
./gradlew clean
```

### Firebase Emulator接続できない

```bash
# Emulator起動確認
docker-compose ps

# ログ確認
docker-compose logs firebase-emulator
```

## ドキュメント

- [Firebase プロジェクト作成ガイド](./FIREBASE_SETUP.md) ⚠️ **本番環境セットアップ必須**
- [要件定義](./.kiro/specs/moodtracks-mvp/requirements.md)
- [技術設計](./.kiro/specs/moodtracks-mvp/design.md)
- [実装タスク](./.kiro/specs/moodtracks-mvp/tasks.md)

## ライセンス

MIT
