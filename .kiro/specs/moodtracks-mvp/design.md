# 技術設計書: MoodTracks MVP

## 1. システム概要

### 1.1 アーキテクチャパターン
**モバイルクライアント・サーバーアーキテクチャ（BaaS統合型）**

```
┌─────────────────────────────────────────┐
│         Mobile Client (React Native)     │
│  ┌────────────┐  ┌──────────────────┐   │
│  │ UI Layer   │  │ State Management │   │
│  │ (Components)│◄─┤  (React Context)│   │
│  └────────────┘  └──────────────────┘   │
│         │                  │             │
│  ┌──────▼──────────────────▼─────────┐  │
│  │      Application Services         │  │
│  │ (Firebase SDK, Location, Camera)  │  │
│  └───────────────────────────────────┘  │
└─────────────┬───────────────────────────┘
              │ HTTPS/WebSocket
┌─────────────▼───────────────────────────┐
│         Backend (Firebase BaaS)         │
│  ┌──────────┐  ┌──────────┐  ┌────────┐│
│  │Firestore │  │  Auth    │  │Storage ││
│  │ (NoSQL)  │  │  (JWT)   │  │+CDN    ││
│  └──────────┘  └──────────┘  └────────┘│
│  ┌──────────┐  ┌────────────────────┐  │
│  │Cloud Func│  │  FCM (Push)        │  │
│  └──────────┘  └────────────────────┘  │
└─────────────┬───────────────────────────┘
              │ (Cloud Functionsから呼び出し)
┌─────────────▼───────────────────────────┐
│       External Services                 │
│  ┌────────────────────────────────┐    │
│  │ Mapbox Geocoding API           │    │
│  │ (Cloud Functions経由で呼び出し) │    │
│  └────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### 1.2 技術スタック

| レイヤー | 技術 | バージョン | 理由 |
|---------|------|----------|------|
| モバイルフレームワーク | React Native | 0.73+ | TypeScript型安全性、豊富なライブラリ |
| 言語 | TypeScript | 5.3+ | 型安全性、開発者体験 |
| 状態管理 | React Context + Hooks | - | MVPには十分、Redux不要 |
| ナビゲーション | React Navigation | 6.x | 標準的な選択 |
| バックエンド | Firebase | 最新 | 統合エコシステム、1人開発に最適 |
| データベース | Cloud Firestore | - | NoSQL、リアルタイム、Firebase統合 |
| 認証 | Firebase Authentication | - | SNS認証統合、JWT |
| マップ | Mapbox GL Native | - | @rnmapbox/maps、リッチな表現、カスタマイズ性 |
| ストレージ/CDN | Firebase Storage | - | Firebase統合、自動CDN配信 |
| プッシュ通知 | Firebase Cloud Messaging | - | リアクション通知（MVP版: シンプル） |
| 位置情報 | react-native-geolocation | - | GPS取得 |
| カメラ | react-native-image-picker | - | 写真/動画撮影 |
| Cloud Functions | Cloud Functions for Firebase | - | サーバーサイドロジック |

### 1.3 デプロイ環境

- **モバイルアプリ**:
  - iOS: App Store (iOS 14.0+)
  - Android: Google Play Store (Android 10.0+)
- **バックエンド**: Firebase Cloud (asia-northeast1推奨)
- **メディア配信**: Firebase Storage (Google Cloud CDN自動統合)
- **モニタリング**: Firebase Console + Firebase Crashlytics

---

## 2. ディレクトリ構成

### 2.1 モノレポ構成（技術領域別）

将来的なバックエンド（Java/Spring Boot等）の追加を見据え、技術領域ごとにディレクトリを分離したモノレポ構成を採用します。

```
moodtracks/
├── mobile/                         # React Native (iOS/Android)
│   ├── ios/                        # iOS native
│   ├── android/                    # Android native
│   ├── src/
│   │   ├── screens/               # 画面コンポーネント
│   │   │   ├── MapScreen.tsx
│   │   │   ├── MoodBoardScreen.tsx
│   │   │   ├── MomentDetailScreen.tsx
│   │   │   ├── ProfileScreen.tsx
│   │   │   └── SignInScreen.tsx
│   │   ├── components/            # 再利用可能なコンポーネント
│   │   │   ├── CityPinMarker.tsx
│   │   │   ├── RepresentativeMomentsOverlay.tsx
│   │   │   ├── MoodBoardPreviewBottomSheet.tsx
│   │   │   ├── MomentCard.tsx
│   │   │   ├── TimeCategorySelector.tsx
│   │   │   └── UploadModal.tsx
│   │   ├── services/              # ビジネスロジック・API
│   │   │   ├── firebase.ts
│   │   │   ├── api.ts
│   │   │   ├── location.ts
│   │   │   └── storage.ts
│   │   ├── types/                 # TypeScript型定義
│   │   │   └── database.ts
│   │   ├── utils/                 # ユーティリティ関数
│   │   │   ├── time.ts
│   │   │   ├── errors.ts
│   │   │   └── validation.ts
│   │   ├── config/                # 設定ファイル
│   │   │   └── mapStyles.ts
│   │   ├── hooks/                 # カスタムフック
│   │   │   └── useRealtimeMoments.ts
│   │   ├── navigation/            # ナビゲーション設定
│   │   │   ├── AuthNavigator.tsx
│   │   │   └── MainNavigator.tsx
│   │   └── App.tsx                # エントリポイント
│   ├── .env.production            # 環境変数
│   ├── package.json
│   └── tsconfig.json
│
├── functions/                      # Firebase Cloud Functions (Node.js)
│   ├── src/
│   │   └── index.ts               # Cloud Functions定義
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                        # 将来のバックエンド (Phase 2以降)
│   └── (未実装、Java/Spring Boot等を想定)
│
├── shared/                         # 共通型定義・ユーティリティ (オプション)
│   └── types/
│       └── models.ts
│
├── .kiro/                          # Kiro設定
│   ├── specs/
│   │   └── moodtracks-mvp/
│   └── steering/
│
├── package.json                    # ルートのワークスペース設定
└── README.md
```

### 2.2 ルートpackage.json（ワークスペース設定）

```json
{
  "name": "moodtracks-monorepo",
  "private": true,
  "workspaces": [
    "mobile",
    "functions"
  ],
  "scripts": {
    "mobile:start": "cd mobile && npm start",
    "mobile:ios": "cd mobile && npx react-native run-ios",
    "mobile:android": "cd mobile && npx react-native run-android",
    "functions:dev": "cd functions && npm run serve",
    "functions:deploy": "cd functions && npm run deploy",
    "functions:logs": "cd functions && npm run logs"
  },
  "devDependencies": {
    "typescript": "^5.3.0"
  }
}
```

### 2.3 設計原則

**技術領域別分離**:
- `mobile/`: React Nativeアプリ（iOS/Android）
- `functions/`: Cloud Functions（サーバーレス）
- `backend/`: 将来のバックエンドAPI（Phase 2以降）
- `shared/`: 複数プロジェクト間で共有する型定義・ユーティリティ

**メリット**:
- ✅ 技術スタックの明確な分離
- ✅ 将来のバックエンド追加が容易
- ✅ 各プロジェクトの依存関係が独立
- ✅ デプロイ単位の明確化

---

## 3. データモデル設計

### 3.1 Firestore コレクション構造

```
firestore
├── users (collection)
│   └── {userId} (document)
│       ├── authId: string
│       ├── username: string
│       ├── fcmToken: string | null
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── moments (collection)
│   └── {momentId} (document)
│       ├── userId: string (ref to users/{userId})
│       ├── mediaUrl: string
│       ├── mediaType: 'photo' | 'video'
│       ├── thumbnailUrl: string | null
│       ├── location: geopoint
│       ├── cityName: string
│       ├── timeCategory: 'morning' | 'day' | 'night'
│       ├── staticScore: number (Phase 2で実装予定、MVP段階では常に0)
│       ├── reactionCount: number
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── reactions (collection)
│   └── {reactionId} (document)
│       ├── momentId: string (ref to moments/{momentId})
│       ├── userId: string (ref to users/{userId})
│       └── createdAt: timestamp
│
└── cityStats (collection)
    └── {cityName} (document)
        ├── cityName: string
        ├── momentCount: number
        ├── latestMomentAt: timestamp
        └── updatedAt: timestamp
```

### 3.2 データモデル詳細

#### 3.2.1 users コレクション

```typescript
interface User {
  id: string  // document ID
  authId: string  // Firebase Auth UID
  username: string  // 3文字以上、一意
  fcmToken: string | null  // プッシュ通知用トークン
  createdAt: FirebaseFirestore.Timestamp
  updatedAt: FirebaseFirestore.Timestamp
}
```

**インデックス**:
- `authId` (ASC) - ユーザー検索用
- `username` (ASC) - ユーザー名検索用

**検証ルール**:
- `username`: 3文字以上、一意性はアプリケーション層で保証

#### 3.2.2 moments コレクション

```typescript
interface Moment {
  id: string  // document ID
  userId: string  // users/{userId}への参照
  mediaUrl: string
  mediaType: 'photo' | 'video'
  thumbnailUrl: string | null
  location: FirebaseFirestore.GeoPoint
  cityName: string
  timeCategory: 'morning' | 'day' | 'night'
  staticScore: number  // Phase 2で実装予定、MVP段階では常に0
  reactionCount: number
  createdAt: FirebaseFirestore.Timestamp
  updatedAt: FirebaseFirestore.Timestamp
}
```

**注**:
- MVP段階では`staticScore`は常に0で、全ての投稿を均等サイズで初期表示します。Phase 2で美的スコアリング機能を実装する際に活用します。
- ユーザー名は初期表示では不要なため、個別投稿表示時にのみ`userId`から取得します。

**複合インデックス**:
1. `cityName` (ASC) + `timeCategory` (ASC) + `reactionCount` (DESC) - ムードボード取得用
2. `cityName` (ASC) + `timeCategory` (ASC) + `createdAt` (DESC) - 時系列表示用
3. `userId` (ASC) + `createdAt` (DESC) - ユーザーのmoment一覧用

**検証ルール**:
- `mediaType`: 'photo' | 'video' のみ
- `timeCategory`: 'morning' | 'day' | 'night' のみ
- `location`: 有効なGeoPoint

#### 3.2.3 reactions コレクション

```typescript
interface Reaction {
  id: string  // document ID
  momentId: string  // moments/{momentId}への参照
  userId: string  // users/{userId}への参照
  createdAt: FirebaseFirestore.Timestamp
}
```

**複合インデックス**:
1. `momentId` (ASC) + `userId` (ASC) - 重複リアクション防止用
2. `userId` (ASC) + `createdAt` (DESC) - ユーザーリアクション履歴用

**一意性制約**:
- `momentId` + `userId` の組み合わせは一意（アプリケーション層で保証）

#### 3.2.4 cityStats コレクション

```typescript
interface CityStats {
  cityName: string  // document ID = cityName
  momentCount: number
  latestMomentAt: FirebaseFirestore.Timestamp
  updatedAt: FirebaseFirestore.Timestamp
}
```

**インデックス**:
- `latestMomentAt` (DESC) - 最新moment順ソート用

**用途**:
- `getCitiesWithMoments()` API での都市一覧取得の高速化
- 全momentをスキャンせず、cityStatsから直接取得

---

## 4. API設計

### 4.1 認証フロー

```
User                     Mobile App              Firebase Auth
 │                           │                         │
 │  1. タップ「Googleで続ける」│                         │
 ├──────────────────────────►│                         │
 │                           │  2. signInWithPopup()   │
 │                           ├────────────────────────►│
 │                           │                         │
 │  3. Google OAuth画面      │◄────────────────────────┤
 │◄──────────────────────────┤                         │
 │                           │                         │
 │  4. 認証完了              │                         │
 ├──────────────────────────►│  5. JWT受信            │
 │                           │◄────────────────────────┤
 │                           │                         │
 │                           │  6. Firestore: users作成│
 │                           ├────────────────────────►│
 │                           │  (初回のみ)             │
 │                           │                         │
 │  7. ホーム画面表示        │                         │
 │◄──────────────────────────┤                         │
```

### 4.2 moment投稿フロー

```
User            Mobile App       Firebase Storage    Firestore       FCM
 │                  │                 │                 │             │
 │ 1. 撮影/選択     │                 │                 │             │
 ├─────────────────►│                 │                 │             │
 │                  │  2. Upload      │                 │             │
 │                  ├────────────────►│                 │             │
 │                  │  3. URL返却     │                 │             │
 │                  │◄────────────────┤                 │             │
 │                  │  4. Firestore: moments作成        │             │
 │                  ├─────────────────┴────────────────►│             │
 │                  │  5. Moment作成完了│                │             │
 │                  │◄────────────────┴─────────────────┤             │
 │                  │  6. Cloud Function呼び出し        │             │
 │                  │  (プッシュ通知用)                 │             │
 │                  ├─────────────────┴─────────────────►│             │
 │                  │                 │                 │ 7. 通知送信 │
 │                  │                 │                 ├────────────►│
 │ 8. 完了メッセージ│                 │                 │             │
 │◄─────────────────┤                 │                 │             │
```

### 4.3 Cloud Functions for Firebase

#### 4.3.1 リアクション通知とカウント更新

```typescript
// functions/src/index.ts

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

admin.initializeApp()

// リアクション通知（MVP版: シンプル）
export const sendReactionNotification = functions
  .region('asia-northeast1')
  .firestore
  .document('reactions/{reactionId}')
  .onCreate(async (snap, context) => {
    const reaction = snap.data()
    const momentId = reaction.momentId
    const userId = reaction.userId

    // momentの投稿者のFCMトークン取得
    const momentDoc = await admin.firestore()
      .collection('moments')
      .doc(momentId)
      .get()

    if (!momentDoc.exists) return

    const moment = momentDoc.data()!
    const momentOwnerId = moment.userId

    // 自分への通知は送らない
    if (momentOwnerId === userId) return

    const ownerDoc = await admin.firestore()
      .collection('users')
      .doc(momentOwnerId)
      .get()

    if (!ownerDoc.exists) return

    const owner = ownerDoc.data()!
    const fcmToken = owner.fcmToken

    if (!fcmToken) return

    // FCMで通知送信（MVP版: シンプルなメッセージ）
    await admin.messaging().send({
      token: fcmToken,
      notification: {
        title: '新しいリアクション',
        body: 'あなたのmomentにハートが届きました'
      },
      data: {
        momentId: momentId,
        type: 'reaction'
      }
    })
  })

// リアクション数更新トリガー
export const updateReactionCount = functions
  .region('asia-northeast1')
  .firestore
  .document('reactions/{reactionId}')
  .onCreate(async (snap, context) => {
    const reaction = snap.data()
    const momentId = reaction.momentId

    const momentRef = admin.firestore().collection('moments').doc(momentId)

    await momentRef.update({
      reactionCount: admin.firestore.FieldValue.increment(1),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    })
  })

export const decrementReactionCount = functions
  .region('asia-northeast1')
  .firestore
  .document('reactions/{reactionId}')
  .onDelete(async (snap, context) => {
    const reaction = snap.data()
    const momentId = reaction.momentId

    const momentRef = admin.firestore().collection('moments').doc(momentId)

    await momentRef.update({
      reactionCount: admin.firestore.FieldValue.increment(-1),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    })
  })

// ジオコーディング: 緯度経度 → 都市名
export const reverseGeocode = functions
  .region('asia-northeast1')
  .https.onCall(async (data, context) => {
    // 認証チェック
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'Authentication required')
    }

    const { latitude, longitude } = data

    if (!latitude || !longitude) {
      throw new functions.https.HttpsError('invalid-argument', 'latitude and longitude are required')
    }

    const MAPBOX_ACCESS_TOKEN = functions.config().mapbox.access_token
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${MAPBOX_ACCESS_TOKEN}&language=ja&types=place`

    try {
      const response = await fetch(url)
      const result = await response.json()

      if (!result.features || result.features.length === 0) {
        throw new functions.https.HttpsError('not-found', 'Geocoding failed')
      }

      return {
        cityName: result.features[0].text || '不明な地域'
      }
    } catch (error) {
      throw new functions.https.HttpsError('internal', 'Geocoding API request failed')
    }
  })

// ジオコーディング: 都市名 → 緯度経度
export const geocodeCity = functions
  .region('asia-northeast1')
  .https.onCall(async (data, context) => {
    // 認証チェック
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'Authentication required')
    }

    const { cityName } = data

    if (!cityName) {
      throw new functions.https.HttpsError('invalid-argument', 'cityName is required')
    }

    const MAPBOX_ACCESS_TOKEN = functions.config().mapbox.access_token
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(cityName)}.json?access_token=${MAPBOX_ACCESS_TOKEN}&language=ja&types=place`

    try {
      const response = await fetch(url)
      const result = await response.json()

      if (!result.features || result.features.length === 0) {
        throw new functions.https.HttpsError('not-found', 'Geocoding failed')
      }

      const [longitude, latitude] = result.features[0].center

      return {
        latitude,
        longitude
      }
    } catch (error) {
      throw new functions.https.HttpsError('internal', 'Geocoding API request failed')
    }
  })

// 都市統計更新: moment作成時にcityStatsを更新
export const updateCityStats = functions
  .region('asia-northeast1')
  .firestore
  .document('moments/{momentId}')
  .onCreate(async (snap, context) => {
    const moment = snap.data()
    const cityName = moment.cityName
    const createdAt = moment.createdAt

    const cityStatsRef = admin.firestore().collection('cityStats').doc(cityName)

    await admin.firestore().runTransaction(async (transaction) => {
      const cityStatsDoc = await transaction.get(cityStatsRef)

      if (!cityStatsDoc.exists) {
        // 初回moment
        transaction.set(cityStatsRef, {
          cityName,
          momentCount: 1,
          latestMomentAt: createdAt,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        })
      } else {
        // 既存都市
        const currentLatest = cityStatsDoc.data()!.latestMomentAt

        transaction.update(cityStatsRef, {
          momentCount: admin.firestore.FieldValue.increment(1),
          latestMomentAt: createdAt.seconds > currentLatest.seconds ? createdAt : currentLatest,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        })
      }
    })
  })

```

### 4.4 クライアント側 Firebase SDK

#### 4.4.1 Firebase初期化

```typescript
// src/services/firebase.ts

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getMessaging } from 'firebase/messaging'
import { getFunctions } from 'firebase/functions'

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export const messaging = getMessaging(app)
export const functions = getFunctions(app, 'asia-northeast1')
```

#### 4.4.2 型定義

```typescript
// src/types/database.ts

import type { Timestamp, GeoPoint } from 'firebase/firestore'

export interface User {
  id: string
  authId: string
  username: string
  fcmToken: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface Moment {
  id: string
  userId: string
  mediaUrl: string
  mediaType: 'photo' | 'video'
  thumbnailUrl: string | null
  location: GeoPoint
  cityName: string
  timeCategory: 'morning' | 'day' | 'night'
  staticScore: number // Phase 2で実装予定、MVP段階では常に0
  reactionCount: number
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface Reaction {
  id: string
  momentId: string
  userId: string
  createdAt: Timestamp
}

export interface CityStats {
  cityName: string
  momentCount: number
  latestMomentAt: Timestamp
  updatedAt: Timestamp
}

export type TimeCategory = 'morning' | 'day' | 'night'

export interface Location {
  latitude: number
  longitude: number
  cityName: string
}
```

#### 4.4.3 APIサービス

```typescript
// src/services/api.ts

import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  deleteDoc,
  Timestamp,
  GeoPoint,
  serverTimestamp
} from 'firebase/firestore'
import { auth, db } from './firebase'
import type { Moment, User, TimeCategory, Location } from '../types/database'

export class MomentsAPI {
  /**
   * momentを作成
   */
  static async createMoment(params: {
    mediaUrl: string
    mediaType: 'photo' | 'video'
    thumbnailUrl?: string
    location: Location
    timeCategory: TimeCategory
  }): Promise<Moment> {
    const currentUser = auth.currentUser
    if (!currentUser) throw new Error('Not authenticated')

    // ユーザードキュメント取得
    const usersRef = collection(db, 'users')
    const userQuery = query(usersRef, where('authId', '==', currentUser.uid))
    const userSnapshot = await getDocs(userQuery)

    if (userSnapshot.empty) throw new Error('User not found')

    const userId = userSnapshot.docs[0].id

    // moment作成
    const momentsRef = collection(db, 'moments')
    const momentDoc = await addDoc(momentsRef, {
      userId,
      mediaUrl: params.mediaUrl,
      mediaType: params.mediaType,
      thumbnailUrl: params.thumbnailUrl || null,
      location: new GeoPoint(params.location.latitude, params.location.longitude),
      cityName: params.location.cityName,
      timeCategory: params.timeCategory,
      staticScore: 0,  // MVP段階では常に0、Phase 2で実装予定
      reactionCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })

    const createdMoment = await getDoc(momentDoc)
    return {
      id: createdMoment.id,
      ...createdMoment.data()
    } as Moment
  }

  /**
   * 都市名と時間帯でムードボード取得
   */
  static async getMoodBoard(
    cityName: string,
    timeCategory: TimeCategory
  ): Promise<Moment[]> {
    const momentsRef = collection(db, 'moments')
    const q = query(
      momentsRef,
      where('cityName', '==', cityName),
      where('timeCategory', '==', timeCategory),
      orderBy('reactionCount', 'desc'),
      orderBy('createdAt', 'desc'),
      limit(50)
    )

    const snapshot = await getDocs(q)
    const moments: Moment[] = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    })) as Moment[]

    return moments
  }

  /**
   * リアクション追加
   */
  static async addReaction(momentId: string): Promise<void> {
    const currentUser = auth.currentUser
    if (!currentUser) throw new Error('Not authenticated')

    // ユーザーID取得
    const usersRef = collection(db, 'users')
    const userQuery = query(usersRef, where('authId', '==', currentUser.uid))
    const userSnapshot = await getDocs(userQuery)

    if (userSnapshot.empty) throw new Error('User not found')

    const userId = userSnapshot.docs[0].id

    // 重複チェック
    const reactionsRef = collection(db, 'reactions')
    const existingQuery = query(
      reactionsRef,
      where('momentId', '==', momentId),
      where('userId', '==', userId)
    )
    const existing = await getDocs(existingQuery)

    if (!existing.empty) {
      throw new Error('Already reacted')
    }

    // リアクション追加
    await addDoc(reactionsRef, {
      momentId,
      userId,
      createdAt: serverTimestamp()
    })

    // Cloud Functionが自動的にreactionCountを更新
  }

  /**
   * リアクション削除
   */
  static async removeReaction(momentId: string): Promise<void> {
    const currentUser = auth.currentUser
    if (!currentUser) throw new Error('Not authenticated')

    // ユーザーID取得
    const usersRef = collection(db, 'users')
    const userQuery = query(usersRef, where('authId', '==', currentUser.uid))
    const userSnapshot = await getDocs(userQuery)

    if (userSnapshot.empty) throw new Error('User not found')

    const userId = userSnapshot.docs[0].id

    // リアクション検索
    const reactionsRef = collection(db, 'reactions')
    const q = query(
      reactionsRef,
      where('momentId', '==', momentId),
      where('userId', '==', userId)
    )
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      throw new Error('Reaction not found')
    }

    // リアクション削除
    await deleteDoc(snapshot.docs[0].ref)

    // Cloud Functionが自動的にreactionCountを更新
  }

  /**
   * 都市一覧取得（momentがある都市のみ）
   */
  static async getCitiesWithMoments(): Promise<Array<{
    cityName: string
    momentCount: number
    latestMomentAt: Timestamp
  }>> {
    const cityStatsRef = collection(db, 'cityStats')
    const q = query(cityStatsRef, orderBy('latestMomentAt', 'desc'))
    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => {
      const data = doc.data() as CityStats
      return {
        cityName: data.cityName,
        momentCount: data.momentCount,
        latestMomentAt: data.latestMomentAt
      }
    })
  }

  /**
   * 街の代表的な投稿取得（reactionCount上位N件）
   * MapScreenでの投稿オーバーレイ表示用
   */
  static async getTopMomentsForCity(cityName: string, limit: number = 3): Promise<Moment[]> {
    const momentsRef = collection(db, 'moments')
    const q = query(
      momentsRef,
      where('cityName', '==', cityName),
      orderBy('reactionCount', 'desc'),
      orderBy('createdAt', 'desc'),
      limit(limit)
    )
    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    })) as Moment[]
  }

  /**
   * ユーザー情報取得（個別投稿表示時のみ使用）
   */
  static async getUser(userId: string): Promise<User> {
    const userRef = doc(db, 'users', userId)
    const userDoc = await getDoc(userRef)

    if (!userDoc.exists()) {
      throw new Error('User not found')
    }

    return {
      id: userDoc.id,
      ...userDoc.data()
    } as User
  }
}
```

---

## 5. コンポーネント設計

### 5.1 コンポーネントツリー

```
App
├── AuthNavigator (未認証時)
│   ├── WelcomeScreen
│   └── SignInScreen
│
└── MainNavigator (認証済み)
    ├── TabNavigator
    │   ├── HomeTab
    │   │   └── MapScreen
    │   │       ├── CityPinMarker (複数)
    │   │       └── RepresentativeMomentsOverlay (複数)
    │   │
    │   ├── MoodBoardTab
    │   │   └── MoodBoardScreen
    │   │       ├── TimeCategorySelector
    │   │       └── MoodBoardGrid
    │   │           └── MomentCard (複数)
    │   │
    │   └── ProfileTab
    │       └── ProfileScreen
    │           ├── ProfileHeader
    │           ├── SocialLinks
    │           └── MyMomentsGrid
    │
    └── UploadModal (モーダル)
        ├── CameraView
        ├── GalleryPicker
        └── UploadConfirmation
```

### 5.2 主要コンポーネント定義

#### 5.2.1 MapScreen（世界観を表現するカスタムデザイン）

```typescript
// src/screens/MapScreen.tsx

import React, { useEffect, useState } from 'react'
import { StyleSheet, View, Pressable } from 'react-native'
import MapboxGL from '@rnmapbox/maps'
import { MomentsAPI } from '../services/api'
import { geocodeCity } from '../services/location'
import { CityPinMarker } from '../components/CityPinMarker'
import { RepresentativeMomentsOverlay } from '../components/RepresentativeMomentsOverlay'
import { MoodBoardPreviewBottomSheet } from '../components/MoodBoardPreviewBottomSheet'
import { MAPBOX_STYLES } from '../config/mapStyles'

// Mapbox初期化
MapboxGL.setAccessToken(process.env.MAPBOX_ACCESS_TOKEN!)

interface CityPin {
  cityName: string
  momentCount: number
  latitude: number
  longitude: number
  topMoments: Moment[] // reactionCount上位3件の代表投稿
}

export const MapScreen: React.FC = () => {
  const [cityPins, setCityPins] = useState<CityPin[]>([])
  const [selectedCity, setSelectedCity] = useState<CityPin | null>(null)
  const [previewMoments, setPreviewMoments] = useState<Moment[]>([])

  useEffect(() => {
    loadCities()
  }, [])

  const loadCities = async () => {
    const cities = await MomentsAPI.getCitiesWithMoments()
    // 都市名から緯度経度取得（Cloud Functions経由でMapbox Geocoding API使用）
    const pins = await Promise.all(
      cities.map(async (city) => {
        const coords = await geocodeCity(city.cityName)
        // 各都市の代表的な投稿（reactionCount上位3件）を取得
        const topMoments = await MomentsAPI.getTopMomentsForCity(city.cityName, 3)
        return {
          cityName: city.cityName,
          momentCount: city.momentCount,
          topMoments,
          ...coords
        }
      })
    )
    setCityPins(pins)
  }

  const handlePinPress = async (pin: CityPin) => {
    setSelectedCity(pin)
    // プレビュー用に最新3〜5件のmomentを取得
    const moments = await MomentsAPI.getMoodBoard(pin.cityName, 'day')
    setPreviewMoments(moments.slice(0, 5))
  }

  const handleClosePreview = () => {
    setSelectedCity(null)
    setPreviewMoments([])
  }

  const handleNavigateToMoodBoard = (cityName: string) => {
    navigation.navigate('MoodBoard', { cityName })
    setSelectedCity(null)
  }

  return (
    <View style={styles.container}>
      <MapboxGL.MapView
        style={styles.map}
        styleURL={MAPBOX_STYLES.custom} // カスタムスタイル（世界観に合わせた色調）
        zoomEnabled={true}
        pitchEnabled={false} // 3D回転は無効化（シンプルさ重視）
        rotateEnabled={false}
        compassEnabled={false}
        logoEnabled={false}
      >
        <MapboxGL.Camera
          zoomLevel={11}
          centerCoordinate={[139.7671, 35.6812]} // Tokyo [lng, lat]
          animationMode="flyTo"
          animationDuration={1500}
        />

        {/* 都市ピンマーカー（投稿数に応じて動的サイズ・色・グロー効果） */}
        {cityPins.map((pin) => (
          <CityPinMarker
            key={pin.cityName}
            cityName={pin.cityName}
            momentCount={pin.momentCount}
            coordinate={[pin.longitude, pin.latitude]}
            onPress={() => handlePinPress(pin)}
          />
        ))}

        {/* 街の代表的な投稿オーバーレイ（reactionCount上位3件） */}
        {cityPins.map((pin) => (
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
        onPress={async () => {
          const location = await getCurrentLocation()
          // カメラを現在地に移動
        }}
      >
        <Text style={styles.currentLocationIcon}>📍</Text>
      </Pressable>

      {/* ムードボードプレビュー（BottomSheet） */}
      {selectedCity && (
        <MoodBoardPreviewBottomSheet
          cityName={selectedCity.cityName}
          momentCount={selectedCity.momentCount}
          moments={previewMoments}
          onClose={handleClosePreview}
          onNavigate={() => handleNavigateToMoodBoard(selectedCity.cityName)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D' // 深い背景色（世界観維持）
  },
  map: {
    flex: 1
  },
  currentLocationButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8
  },
  currentLocationIcon: {
    fontSize: 24
  }
})
```

#### 5.2.2 MoodBoardScreen

```typescript
// src/screens/MoodBoardScreen.tsx

import React, { useEffect, useState } from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import { MomentCard } from '../components/MomentCard'
import { TimeCategorySelector } from '../components/TimeCategorySelector'
import { MomentsAPI } from '../services/api'
import type { Moment, TimeCategory } from '../types/database'

interface Props {
  route: {
    params: {
      cityName: string
    }
  }
}

export const MoodBoardScreen: React.FC<Props> = ({ route }) => {
  const { cityName } = route.params
  const [timeCategory, setTimeCategory] = useState<TimeCategory>('day')
  const [moments, setMoments] = useState<Moment[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadMoments()
  }, [cityName, timeCategory])

  const loadMoments = async () => {
    setLoading(true)
    try {
      const data = await MomentsAPI.getMoodBoard(cityName, timeCategory)
      setMoments(data)
    } finally {
      setLoading(false)
    }
  }

  const calculateCardSize = (reactionCount: number): number => {
    // MVP段階: リアクション数のみでサイズ計算（staticScoreは使用しない）
    // Phase 2: staticScoreも考慮したサイズ計算を実装予定
    const baseSize = 150
    const increment = Math.min(reactionCount * 5, 100) // 最大+100px
    return baseSize + increment
  }

  return (
    <View style={styles.container}>
      <TimeCategorySelector
        selected={timeCategory}
        onSelect={setTimeCategory}
      />
      <FlatList
        data={moments}
        numColumns={2}
        renderItem={({ item }) => (
          <MomentCard
            moment={item}
            size={calculateCardSize(item.reactionCount)}
            onReaction={() => loadMoments()}
          />
        )}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        onRefresh={loadMoments}
        contentContainerStyle={styles.grid}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  grid: { padding: 8 }
})
```

#### 5.2.3 MomentCard

```typescript
// src/components/MomentCard.tsx

import React, { useState } from 'react'
import { Image, TouchableOpacity, StyleSheet, View, Text } from 'react-native'
import { MomentsAPI } from '../services/api'
import type { Moment } from '../types/database'

interface Props {
  moment: Moment
  size: number
  onReaction: () => void
}

export const MomentCard: React.FC<Props> = ({ moment, size, onReaction }) => {
  const [isReacted, setIsReacted] = useState(false)

  const handleReaction = async () => {
    try {
      if (isReacted) {
        await MomentsAPI.removeReaction(moment.id)
      } else {
        await MomentsAPI.addReaction(moment.id)
      }
      setIsReacted(!isReacted)
      onReaction()
    } catch (error) {
      console.error('Reaction error:', error)
    }
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image
        source={{ uri: moment.thumbnailUrl || moment.mediaUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <TouchableOpacity
        style={styles.reactionButton}
        onPress={handleReaction}
      >
        <Text style={styles.reactionIcon}>
          {isReacted ? '❤️' : '🤍'}
        </Text>
        <Text style={styles.reactionCount}>
          {moment.reactionCount}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    margin: 4,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative'
  },
  image: {
    width: '100%',
    height: '100%'
  },
  reactionButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  reactionIcon: {
    fontSize: 16,
    marginRight: 4
  },
  reactionCount: {
    fontSize: 12,
    fontWeight: 'bold'
  }
})
```

#### 5.2.4 UploadModal

```typescript
// src/components/UploadModal.tsx

import React, { useState } from 'react'
import { Modal, View, StyleSheet, Alert } from 'react-native'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { uploadToFirebaseStorage } from '../services/storage'
import { MomentsAPI } from '../services/api'
import { getCurrentLocation, reverseGeocode } from '../services/location'
import { getTimeCategory } from '../utils/time'

interface Props {
  visible: boolean
  onClose: () => void
}

export const UploadModal: React.FC<Props> = ({ visible, onClose }) => {
  const [uploading, setUploading] = useState(false)

  const handleCamera = async () => {
    const result = await launchCamera({ mediaType: 'mixed' })
    if (result.assets?.[0]) {
      await uploadMedia(result.assets[0])
    }
  }

  const handleGallery = async () => {
    const result = await launchImageLibrary({ mediaType: 'mixed' })
    if (result.assets?.[0]) {
      await uploadMedia(result.assets[0])
    }
  }

  const uploadMedia = async (asset: any) => {
    setUploading(true)
    try {
      // 位置情報取得
      const location = await getCurrentLocation()
      const cityName = await reverseGeocode(location.latitude, location.longitude)

      // Firebase Storageにアップロード
      const firebaseUrl = await uploadToFirebaseStorage(asset.uri)

      // moment作成
      await MomentsAPI.createMoment({
        mediaUrl: firebaseUrl,
        mediaType: asset.type.includes('video') ? 'video' : 'photo',
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
          cityName
        },
        timeCategory: getTimeCategory(new Date())
      })

      Alert.alert('成功', 'momentを投稿しました')
      onClose()
    } catch (error) {
      Alert.alert('エラー', '投稿に失敗しました。もう一度お試しください。')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        {/* UI実装省略 */}
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
})
```

#### 5.2.5 MomentDetailScreen（個別投稿表示時にユーザー情報取得）

```typescript
// src/screens/MomentDetailScreen.tsx

import React, { useEffect, useState } from 'react'
import { View, Text, Image, StyleSheet, Pressable } from 'react-native'
import { MomentsAPI } from '../services/api'
import type { Moment, User } from '../types/database'

interface Props {
  route: {
    params: {
      moment: Moment
    }
  }
  navigation: any
}

export const MomentDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { moment } = route.params
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUser()
  }, [moment.userId])

  const loadUser = async () => {
    try {
      // 個別投稿表示時のみユーザー情報を取得
      const userData = await MomentsAPI.getUser(moment.userId)
      setUser(userData)
    } catch (error) {
      console.error('Failed to load user:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUserPress = () => {
    if (user) {
      navigation.navigate('Profile', { userId: user.id })
    }
  }

  return (
    <View style={styles.container}>
      {/* 投稿画像 */}
      <Image
        source={{ uri: moment.mediaUrl }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* 投稿情報 */}
      <View style={styles.info}>
        <Text style={styles.cityName}>{moment.cityName}</Text>
        <Text style={styles.timeCategory}>
          {getTimeCategoryLabel(moment.timeCategory)}
        </Text>
        <Text style={styles.reactionCount}>
          {moment.reactionCount} ハート
        </Text>

        {/* ユーザー情報（取得後のみ表示） */}
        {!loading && user && (
          <Pressable onPress={handleUserPress} style={styles.userInfo}>
            <Text style={styles.username}>@{user.username}</Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  image: {
    width: '100%',
    height: '70%'
  },
  info: {
    padding: 20,
    backgroundColor: '#1F1F23'
  },
  cityName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8
  },
  timeCategory: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 12
  },
  reactionCount: {
    fontSize: 16,
    color: 'rgba(139, 92, 246, 0.95)',
    marginBottom: 16
  },
  userInfo: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)'
  },
  username: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600'
  }
})
```

**ポイント**:
- ムードボード表示時: momentのみ、ユーザー情報なし（高速）
- 個別投稿タップ時: `MomentsAPI.getUser()`でユーザー情報を取得（1回のみ）
- N+1問題なし、シンプルな設計

#### 5.2.6 MoodBoardPreviewBottomSheet（世界観を表現するプレビューUI）

```typescript
// src/components/MoodBoardPreviewBottomSheet.tsx

import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  Dimensions
} from 'react-native'
import { BlurView } from '@react-native-community/blur' // ぼかし効果用
import type { Moment } from '../types/database'

const { width } = Dimensions.get('window')

interface Props {
  cityName: string
  momentCount: number
  moments: Moment[] // 3〜5件のプレビュー用moment
  onClose: () => void
  onNavigate: () => void
}

export const MoodBoardPreviewBottomSheet: React.FC<Props> = ({
  cityName,
  momentCount,
  moments,
  onClose,
  onNavigate
}) => {
  return (
    <Pressable style={styles.overlay} onPress={onClose}>
      <Pressable
        style={styles.sheet}
        onPress={(e) => e.stopPropagation()} // シート内タップで閉じない
      >
        {/* ハンドルバー */}
        <View style={styles.handle} />

        {/* ヘッダー */}
        <View style={styles.header}>
          <Text style={styles.cityName}>{cityName}</Text>
          <Text style={styles.momentCount}>{momentCount}件のmoment</Text>
        </View>

        {/* ムードボードプレビュー（3〜5枚のコラージュ） */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.previewContainer}
        >
          {moments.map((moment, index) => (
            <View
              key={moment.id}
              style={[
                styles.previewItem,
                {
                  // 重なり合うレイアウト
                  marginLeft: index === 0 ? 0 : -30,
                  zIndex: moments.length - index
                }
              ]}
            >
              <Image
                source={{ uri: moment.thumbnailUrl || moment.mediaUrl }}
                style={styles.previewImage}
                resizeMode="cover"
              />
              {/* グラデーションオーバーレイ（世界観醸成） */}
              <View style={styles.imageOverlay} />
            </View>
          ))}
        </ScrollView>

        {/* アクションボタン */}
        <Pressable style={styles.navigateButton} onPress={onNavigate}>
          <Text style={styles.navigateButtonText}>
            ムードボードを見る
          </Text>
        </Pressable>
      </Pressable>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end'
  },
  sheet: {
    backgroundColor: '#1F1F23',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 16
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20
  },
  header: {
    marginBottom: 16
  },
  cityName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.5
  },
  momentCount: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500'
  },
  previewContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8
  },
  previewItem: {
    width: 140,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8
  },
  previewImage: {
    width: '100%',
    height: '100%'
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30%',
    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))'
  },
  navigateButton: {
    marginTop: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.95)',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8
  },
  navigateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5
  }
})
```

**デザインポイント**:
- BottomSheetで画面下部から滑らかに表示し、地図の世界観を維持
- 3〜5枚のmomentを重なり合うコラージュレイアウトで配置（Pinterest的）
- ダークトーン（#1F1F23）と紫アクセント（#8B5CF6）で統一感
- グラデーションオーバーレイで美的な雰囲気を演出

---

## 6. ビジネスロジック設計

### 6.1 時間帯分類ロジック

```typescript
// src/utils/time.ts

import type { TimeCategory } from '../types/database'

/**
 * 現在時刻から時間帯カテゴリを判定
 *
 * @param date - 判定する日時
 * @returns 'morning' | 'day' | 'night'
 *
 * ルール:
 * - morning: 5:00 - 10:59
 * - day: 11:00 - 16:59
 * - night: 17:00 - 4:59
 */
export function getTimeCategory(date: Date): TimeCategory {
  const hour = date.getHours()

  if (hour >= 5 && hour < 11) {
    return 'morning'
  } else if (hour >= 11 && hour < 17) {
    return 'day'
  } else {
    return 'night'
  }
}

/**
 * 時間帯カテゴリの日本語ラベル取得
 */
export function getTimeCategoryLabel(category: TimeCategory): string {
  const labels: Record<TimeCategory, string> = {
    morning: '朝',
    day: '昼',
    night: '夜'
  }
  return labels[category]
}
```

### 6.2 位置情報処理

```typescript
// src/services/location.ts

import Geolocation from 'react-native-geolocation-service'

export interface Coordinates {
  latitude: number
  longitude: number
}

/**
 * 現在位置取得
 */
export async function getCurrentLocation(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })
      },
      (error) => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    )
  })
}

/**
 * 逆ジオコーディング（緯度経度→都市名）
 * Cloud Functions経由でMapbox Geocoding APIを使用
 */
export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<string> {
  const { httpsCallable } = await import('firebase/functions')
  const { functions } = await import('./firebase')

  const reverseGeocodeFunc = httpsCallable<
    { latitude: number; longitude: number },
    { cityName: string }
  >(functions, 'reverseGeocode')

  try {
    const result = await reverseGeocodeFunc({ latitude, longitude })
    return result.data.cityName
  } catch (error) {
    console.error('Reverse geocoding failed:', error)
    throw new Error('位置情報の取得に失敗しました')
  }
}

/**
 * 都市名からジオコーディング（都市名→緯度経度）
 * Cloud Functions経由でMapbox Geocoding APIを使用
 */
export async function geocodeCity(cityName: string): Promise<Coordinates> {
  const { httpsCallable } = await import('firebase/functions')
  const { functions } = await import('./firebase')

  const geocodeCityFunc = httpsCallable<
    { cityName: string },
    { latitude: number; longitude: number }
  >(functions, 'geocodeCity')

  try {
    const result = await geocodeCityFunc({ cityName })
    return {
      latitude: result.data.latitude,
      longitude: result.data.longitude
    }
  } catch (error) {
    console.error('Geocoding failed:', error)
    throw new Error('都市の位置情報取得に失敗しました')
  }
}
```

### 6.3 Firebase Storageアップロード

```typescript
// src/services/storage.ts

import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage } from './firebase'

/**
 * Firebase Storageに画像/動画をアップロード
 *
 * @param fileUri - ローカルファイルURI
 * @returns Firebase Storage上のURL
 */
export async function uploadToFirebaseStorage(fileUri: string): Promise<string> {
  // ファイル名生成（タイムスタンプ + ランダム）
  const timestamp = Date.now()
  const randomString = Math.random().toString(36).substring(7)
  const fileName = `moments/${timestamp}_${randomString}`

  // URIからBlobを作成
  const response = await fetch(fileUri)
  const blob = await response.blob()

  // Firebase Storageにアップロード
  const storageRef = ref(storage, fileName)
  await uploadBytes(storageRef, blob)

  // ダウンロードURL取得
  const downloadUrl = await getDownloadURL(storageRef)

  return downloadUrl
}

/**
 * サムネイル生成（動画用）
 * ※ 実装は別途必要
 */
export async function generateThumbnail(videoUri: string): Promise<string> {
  // react-native-video-thumbnailsなどを使用
  // 実装省略
  return ''
}
```

### 6.4 Mapboxカスタムスタイル設定

Mapboxの強みは、カスタムスタイルでアプリの世界観を表現できる点です。

#### 6.4.1 Mapbox Studioでのスタイル作成（MoodTracks専用カラーパレット）

**世界観**: 美的で静かなダークトーン、街の空気を感じる落ち着いた色調

1. **Mapbox Studio** (https://studio.mapbox.com) でカスタムスタイルを作成
2. **ベーススタイル選択**: `dark-v11`（ダークテーマベース）
3. **MoodTracks専用カラーパレット調整**:
   - **背景（陸地）**: #1A1A1D（深いチャコールグレー）
   - **道路（主要道）**: #2D2D35（控えめなグレー、明度低め）
   - **道路（細道・路地）**: #25252C（さらに暗いトーン、路地の静けさを表現）
   - **建物**: #1F1F23（ほぼ背景と同化、輪郭のみ #2A2A30）
   - **緑地**: #1E3A2F（深い緑、落ち着いた自然）
   - **水域**: #1A2633（深い青、夜の水面のような静けさ）
   - **テキスト（地名）**: rgba(255, 255, 255, 0.6)（控えめな白、視認性維持）
   - **国境・行政境界**: rgba(255, 255, 255, 0.1)（ほぼ見えない程度）

4. **ライティング調整**:
   - アンビエントライト: 低め（0.3〜0.4）
   - 街灯効果: オフ（ムードボードが主役）

#### 6.4.2 カスタムスタイルの適用

```typescript
// src/config/mapStyles.ts

export const MAPBOX_STYLES = {
  // MoodTracks専用カスタムスタイル（Mapbox Studioで作成）
  // ダークトーン、美的で静かな世界観を表現
  custom: 'mapbox://styles/YOUR_USERNAME/moodtracks-dark',

  // フォールバック用（開発中やMapbox Studioスタイル未作成時）
  dark: 'mapbox://styles/mapbox/dark-v11'
}

/**
 * MVP段階ではカスタムスタイル固定
 * Phase 2で時間帯別スタイル切り替えを実装予定
 */
export function getMapStyle(): string {
  return MAPBOX_STYLES.custom
}
```

**注**: MVP段階ではスタイルは固定です。将来的には朝/昼/夜で微妙に色調を変えることも検討できます。

#### 6.4.3 CityPinMarkerコンポーネント（世界観を表現するリッチUI）

```typescript
// src/components/CityPinMarker.tsx

import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import MapboxGL from '@rnmapbox/maps'

interface Props {
  cityName: string
  momentCount: number
  coordinate: [number, number] // [longitude, latitude]
  onPress: () => void
}

export const CityPinMarker: React.FC<Props> = ({
  cityName,
  momentCount,
  coordinate,
  onPress
}) => {
  // 投稿数に応じた動的サイズ計算（最小30px、最大80px）
  const baseSize = 30
  const maxSize = 80
  const size = Math.min(baseSize + momentCount * 0.8, maxSize)

  // 投稿数に応じた色調変化（少ない: 青紫、多い: 金色）
  const getMarkerColor = (count: number): string => {
    if (count < 10) return 'rgba(139, 92, 246, 0.9)' // 紫
    if (count < 50) return 'rgba(236, 72, 153, 0.9)' // ピンク
    if (count < 100) return 'rgba(251, 146, 60, 0.9)' // オレンジ
    return 'rgba(251, 191, 36, 0.95)' // 金色
  }

  // グロー効果の強度（投稿数が多いほど強い）
  const glowIntensity = Math.min(momentCount * 0.1, 20)

  return (
    <MapboxGL.PointAnnotation
      id={`pin-${cityName}`}
      coordinate={coordinate}
      onSelected={onPress}
    >
      <Pressable onPress={onPress}>
        <View style={styles.markerContainer}>
          {/* グロー効果（外側） */}
          <View
            style={[
              styles.glow,
              {
                width: size + glowIntensity * 2,
                height: size + glowIntensity * 2,
                borderRadius: (size + glowIntensity * 2) / 2,
                backgroundColor: getMarkerColor(momentCount).replace('0.9', '0.3')
              }
            ]}
          />

          {/* メインマーカー */}
          <View
            style={[
              styles.marker,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: getMarkerColor(momentCount)
              }
            ]}
          >
            {/* 投稿数表示（視覚的に控えめ） */}
            <Text
              style={[
                styles.count,
                { fontSize: size / 3 }
              ]}
            >
              {momentCount}
            </Text>
          </View>

          {/* パルスアニメーション用レイヤー（将来実装） */}
          {/* <Animated.View style={[styles.pulse, pulseStyle]} /> */}
        </View>
      </Pressable>
    </MapboxGL.PointAnnotation>
  )
}

const styles = StyleSheet.create({
  markerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  glow: {
    position: 'absolute',
    opacity: 0.6
  },
  marker: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8
  },
  count: {
    color: 'white',
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  }
})
```

**デザインポイント**:
- 投稿数に応じて動的にサイズ・色・グロー効果を変化させ、視覚的階層を表現
- 「美的さ故のシンプルさ」: 装飾は控えめだが、色調とグローで世界観を醸成
- 紫→ピンク→オレンジ→金色のグラデーション: 街の活気を直感的に表現

#### 6.4.4 RepresentativeMomentsOverlay（街の代表投稿オーバーレイ）

```typescript
// src/components/RepresentativeMomentsOverlay.tsx

import React from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import MapboxGL from '@rnmapbox/maps'
import { useNavigation } from '@react-navigation/native'
import type { Moment } from '../types/database'

interface Props {
  moments: Moment[] // reactionCount上位3件
  coordinate: [number, number] // 都市の中心座標 [longitude, latitude]
}

export const RepresentativeMomentsOverlay: React.FC<Props> = ({
  moments,
  coordinate
}) => {
  const navigation = useNavigation()

  // 投稿が3件未満の場合は表示しない（ムードが十分に形成されていない）
  if (moments.length < 3) {
    return null
  }

  const handleMomentPress = (momentId: string) => {
    navigation.navigate('MomentDetail', { momentId })
  }

  // ピンの周囲に3枚の画像を扇状に配置するための座標オフセット計算
  // 基準点からの距離（メートル）をMapboxの座標に変換
  const offsetDistance = 0.002 // 約220m（ズームレベル11での適切な距離）

  const positions = [
    { // 左上
      lng: coordinate[0] - offsetDistance * 0.8,
      lat: coordinate[1] + offsetDistance * 0.6
    },
    { // 右上
      lng: coordinate[0] + offsetDistance * 0.8,
      lat: coordinate[1] + offsetDistance * 0.6
    },
    { // 下
      lng: coordinate[0],
      lat: coordinate[1] - offsetDistance * 0.8
    }
  ]

  return (
    <>
      {moments.slice(0, 3).map((moment, index) => (
        <MapboxGL.MarkerView
          key={`moment-${moment.id}`}
          id={`moment-marker-${moment.id}`}
          coordinate={[positions[index].lng, positions[index].lat]}
        >
          <TouchableOpacity
            onPress={() => handleMomentPress(moment.id)}
            activeOpacity={0.8}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: moment.thumbnailUrl || moment.mediaUrl }}
                style={styles.image}
                resizeMode="cover"
              />
              {/* 微細なグロー効果（街の代表であることを示す） */}
              <View style={styles.glow} />
            </View>
          </TouchableOpacity>
        </MapboxGL.MarkerView>
      ))}
    </>
  )
}

const styles = StyleSheet.create({
  imageContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    backgroundColor: '#1A1A1D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4
  },
  image: {
    width: '100%',
    height: '100%'
  },
  glow: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 28,
    backgroundColor: 'rgba(251, 191, 36, 0.2)', // 金色の微細なグロー
    zIndex: -1
  }
})
```

**デザインポイント**:
- **街が主役の表現**: 個人のランキングではなく「この街のムードを代表する3枚」として機能
- **扇状配置**: ピンの周囲に3枚を配置し、視覚的に街の広がりを表現
- **小さく控えめ**: 48pxの円形サムネイル、マップの世界観を壊さない
- **直感的な遷移**: タップで個別投稿詳細へ、街のストーリーを深掘りできる
- **3件未満は非表示**: ムードが十分に形成されていない街では表示しない（世界観維持）

---

## 7. セキュリティ設計

### 7.1 認証・認可

- **認証方式**: Firebase Authentication (Google OAuth 2.0, Apple Sign-In)
- **トークン**: JWT (JSON Web Token)
- **有効期限**: アクセストークン60分、リフレッシュトークン自動更新
- **保存場所**: React Native AsyncStorage (暗号化推奨)

### 7.2 Firebase Security Rules

#### 7.2.1 Firestore Security Rules

```javascript
// firestore.rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // ヘルパー関数
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    // usersコレクション
    match /users/{userId} {
      // 誰でも読み取り可能
      allow read: if true;

      // 認証済みユーザーは作成可能（初回登録時）
      allow create: if isAuthenticated()
        && request.auth.uid == request.resource.data.authId;

      // 本人のみ更新可能
      allow update: if isAuthenticated()
        && request.auth.uid == resource.data.authId;

      // 削除は不可
      allow delete: if false;
    }

    // momentsコレクション
    match /moments/{momentId} {
      // 誰でも読み取り可能
      allow read: if true;

      // 認証済みユーザーのみmoment作成可能
      allow create: if isAuthenticated()
        && request.resource.data.userId is string
        && request.resource.data.username is string
        && request.resource.data.mediaUrl is string
        && request.resource.data.mediaType in ['photo', 'video']
        && request.resource.data.timeCategory in ['morning', 'day', 'night']
        && request.resource.data.reactionCount == 0;

      // 更新はCloud Functionのみ（reactionCount, username, profileUrl同期）
      allow update: if false;

      // 本人のみ削除可能
      allow delete: if isAuthenticated()
        && request.auth.uid == get(/databases/$(database)/documents/users/$(resource.data.userId)).data.authId;
    }

    // cityStatsコレクション
    match /cityStats/{cityName} {
      // 誰でも読み取り可能
      allow read: if true;

      // 作成・更新・削除はCloud Functionのみ
      allow create, update, delete: if false;
    }

    // reactionsコレクション
    match /reactions/{reactionId} {
      // 誰でも読み取り可能
      allow read: if true;

      // 認証済みユーザーのみ追加可能
      allow create: if isAuthenticated()
        && request.resource.data.userId is string
        && request.resource.data.postId is string;

      // 更新は不可
      allow update: if false;

      // 本人のみ削除可能
      allow delete: if isAuthenticated()
        && request.auth.uid == get(/databases/$(database)/documents/users/$(resource.data.userId)).data.authId;
    }
  }
}
```

#### 7.2.2 Storage Security Rules

```javascript
// storage.rules

rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /moments/{fileName} {
      // 認証済みユーザーのみアップロード可能
      allow create: if request.auth != null
        && request.resource.size < 50 * 1024 * 1024  // 50MB以下
        && request.resource.contentType.matches('image/.*|video/.*');

      // 誰でも読み取り可能
      allow read: if true;

      // 削除は認証済みユーザーのみ
      allow delete: if request.auth != null;
    }
  }
}
```

### 7.3 入力検証

#### クライアント側
```typescript
// src/utils/validation.ts

export const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

export function validateMediaFile(file: any): string | null {
  if (!file) return 'ファイルが選択されていません'

  if (file.fileSize > MAX_FILE_SIZE) {
    return 'ファイルサイズは50MB以下にしてください'
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'video/mp4', 'video/quicktime']
  if (!allowedTypes.includes(file.type)) {
    return 'JPEG, PNG, MP4, MOV形式のみサポートしています'
  }

  return null
}

export function validateUsername(username: string): string | null {
  if (username.length < 3) {
    return 'ユーザー名は3文字以上にしてください'
  }

  if (username.length > 50) {
    return 'ユーザー名は50文字以下にしてください'
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return 'ユーザー名は英数字とアンダースコアのみ使用できます'
  }

  return null
}
```

### 7.4 レート制限

Firebase App Checkを使用してクライアント認証を強化

```typescript
// src/services/firebase.ts

import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'

// App Check初期化（本番環境のみ）
if (process.env.NODE_ENV === 'production') {
  initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(process.env.RECAPTCHA_SITE_KEY!),
    isTokenAutoRefreshEnabled: true
  })
}
```

Cloud Functionsでのレート制限例：

```typescript
// functions/src/rateLimit.ts

import * as admin from 'firebase-admin'

export async function checkRateLimit(
  userId: string,
  action: string,
  maxCount: number,
  windowMinutes: number
): Promise<boolean> {
  const now = admin.firestore.Timestamp.now()
  const windowStart = admin.firestore.Timestamp.fromMillis(
    now.toMillis() - windowMinutes * 60 * 1000
  )

  const rateLimitRef = admin.firestore()
    .collection('rateLimits')
    .doc(`${userId}_${action}`)

  const doc = await rateLimitRef.get()

  if (!doc.exists) {
    await rateLimitRef.set({
      count: 1,
      windowStart: now
    })
    return true
  }

  const data = doc.data()!

  // ウィンドウリセット
  if (data.windowStart.toMillis() < windowStart.toMillis()) {
    await rateLimitRef.set({
      count: 1,
      windowStart: now
    })
    return true
  }

  // カウント上限チェック
  if (data.count >= maxCount) {
    return false
  }

  // カウント増加
  await rateLimitRef.update({
    count: admin.firestore.FieldValue.increment(1)
  })

  return true
}
```

---

## 8. パフォーマンス最適化

### 8.1 画像最適化（Firebase Storage）

```typescript
// 画像リサイズは事前にクライアント側で実施
// react-native-image-resizerを使用

import ImageResizer from 'react-native-image-resizer'

export async function resizeImage(uri: string): Promise<string> {
  const resized = await ImageResizer.createResizedImage(
    uri,
    1920,  // 最大幅
    1920,  // 最大高さ
    'JPEG',
    80,    // 品質
    0      // 回転
  )

  return resized.uri
}

export async function createThumbnail(uri: string): Promise<string> {
  const thumbnail = await ImageResizer.createResizedImage(
    uri,
    300,   // 幅
    300,   // 高さ
    'JPEG',
    70,    // 品質
    0
  )

  return thumbnail.uri
}
```

### 8.2 Firestoreインデックス

上記データモデルで定義済み（Firebase Consoleで作成）:
- `moments`: `cityName` (ASC) + `timeCategory` (ASC) + `reactionCount` (DESC)
- `moments`: `cityName` (ASC) + `timeCategory` (ASC) + `createdAt` (DESC)
- `moments`: `userId` (ASC) + `createdAt` (DESC)

### 8.3 キャッシュ戦略

```typescript
// src/services/cache.ts

import AsyncStorage from '@react-native-async-storage/async-storage'

const CACHE_TTL = 5 * 60 * 1000 // 5分

export class Cache {
  static async get<T>(key: string): Promise<T | null> {
    const item = await AsyncStorage.getItem(key)
    if (!item) return null

    const { data, timestamp } = JSON.parse(item)
    if (Date.now() - timestamp > CACHE_TTL) {
      await AsyncStorage.removeItem(key)
      return null
    }

    return data
  }

  static async set<T>(key: string, data: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify({
      data,
      timestamp: Date.now()
    }))
  }
}
```

### 8.4 リアルタイム更新（Firestore Real-time Listeners）

```typescript
// src/hooks/useRealtimeMoments.ts

import { useEffect, useState } from 'react'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'
import { db } from '../services/firebase'
import type { Moment } from '../types/database'

export function useRealtimeMoments(cityName: string, timeCategory: string) {
  const [moments, setMoments] = useState<Moment[]>([])

  useEffect(() => {
    const momentsRef = collection(db, 'moments')
    const q = query(
      momentsRef,
      where('cityName', '==', cityName),
      where('timeCategory', '==', timeCategory),
      orderBy('reactionCount', 'desc'),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const updatedMoments: Moment[] = []
      snapshot.forEach((doc) => {
        updatedMoments.push({
          id: doc.id,
          ...doc.data()
        } as Moment)
      })
      setMoments(updatedMoments)
    })

    return () => unsubscribe()
  }, [cityName, timeCategory])

  return moments
}
```

---

## 9. エラーハンドリング

### 9.1 エラー分類

```typescript
// src/utils/errors.ts

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public userMessage: string
  ) {
    super(message)
  }
}

export const ErrorCodes = {
  // ネットワーク
  NETWORK_ERROR: new AppError(
    'NETWORK_ERROR',
    'Network request failed',
    'ネットワーク接続を確認してください'
  ),

  // 認証
  AUTH_REQUIRED: new AppError(
    'AUTH_REQUIRED',
    'Authentication required',
    'ログインが必要です'
  ),

  // 位置情報
  LOCATION_DENIED: new AppError(
    'LOCATION_DENIED',
    'Location permission denied',
    '位置情報の使用を許可してください'
  ),

  // アップロード
  UPLOAD_FAILED: new AppError(
    'UPLOAD_FAILED',
    'File upload failed',
    'アップロードに失敗しました。もう一度お試しください'
  ),

  // ファイル
  FILE_TOO_LARGE: new AppError(
    'FILE_TOO_LARGE',
    'File size exceeds limit',
    'ファイルサイズは50MB以下にしてください'
  ),

  INVALID_FILE_TYPE: new AppError(
    'INVALID_FILE_TYPE',
    'Invalid file type',
    'JPEG, PNG, MP4, MOV形式のみサポートしています'
  )
}
```

### 9.2 エラー表示

```typescript
// src/utils/errorHandler.ts

import { Alert } from 'react-native'
import { AppError } from './errors'

export function handleError(error: unknown): void {
  if (error instanceof AppError) {
    Alert.alert('エラー', error.userMessage)
  } else if (error instanceof Error) {
    Alert.alert('エラー', '予期しないエラーが発生しました')
    console.error('Unexpected error:', error)
  } else {
    Alert.alert('エラー', '予期しないエラーが発生しました')
  }
}
```

---

## 10. テスト戦略

### 10.1 テストピラミッド

```
        /\
       /  \  E2E Tests (5%)
      /____\
     /      \  Integration Tests (15%)
    /________\
   /          \  Unit Tests (80%)
  /____________\
```

### 10.2 ユニットテスト例

```typescript
// src/utils/__tests__/time.test.ts

import { getTimeCategory } from '../time'

describe('getTimeCategory', () => {
  it('should return "morning" for 5:00-10:59', () => {
    expect(getTimeCategory(new Date('2025-01-01 05:00'))).toBe('morning')
    expect(getTimeCategory(new Date('2025-01-01 10:59'))).toBe('morning')
  })

  it('should return "day" for 11:00-16:59', () => {
    expect(getTimeCategory(new Date('2025-01-01 11:00'))).toBe('day')
    expect(getTimeCategory(new Date('2025-01-01 16:59'))).toBe('day')
  })

  it('should return "night" for 17:00-4:59', () => {
    expect(getTimeCategory(new Date('2025-01-01 17:00'))).toBe('night')
    expect(getTimeCategory(new Date('2025-01-01 23:59'))).toBe('night')
    expect(getTimeCategory(new Date('2025-01-01 00:00'))).toBe('night')
    expect(getTimeCategory(new Date('2025-01-01 04:59'))).toBe('night')
  })
})
```

### 10.3 統合テスト例

```typescript
// src/services/__tests__/api.integration.test.ts

import { MomentsAPI } from '../api'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'

describe('MomentsAPI Integration', () => {
  beforeAll(async () => {
    // テストユーザーでログイン
    await signInWithEmailAndPassword(
      auth,
      'test@example.com',
      'test123'
    )
  })

  it('should create and retrieve moment', async () => {
    const moment = await MomentsAPI.createMoment({
      mediaUrl: 'https://example.com/test.jpg',
      mediaType: 'photo',
      location: {
        latitude: 35.6812,
        longitude: 139.7671,
        cityName: '渋谷区'
      },
      timeCategory: 'day'
    })

    expect(moment.id).toBeDefined()
    expect(moment.cityName).toBe('渋谷区')

    const moodBoard = await MomentsAPI.getMoodBoard('渋谷区', 'day')
    expect(moodBoard.some(m => m.id === moment.id)).toBe(true)
  })
})
```

---

## 11. デプロイ・運用

### 11.1 環境変数

#### 11.1.1 クライアント側環境変数

```bash
# .env.production (React Native)

# Firebase
FIREBASE_API_KEY=AIzaSy...
FIREBASE_AUTH_DOMAIN=moodtracks.firebaseapp.com
FIREBASE_PROJECT_ID=moodtracks
FIREBASE_STORAGE_BUCKET=moodtracks.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:ios:abcdef

# Mapbox (Maps表示のみ)
MAPBOX_ACCESS_TOKEN=pk.eyJ1...

# reCAPTCHA (App Check)
RECAPTCHA_SITE_KEY=6Lc...
```

**注意**: `MAPBOX_ACCESS_TOKEN`はマップ表示のみに使用。Geocoding APIはCloud Functions経由で呼び出すため、クライアント側でGeocoding APIに直接アクセスしない。

#### 11.1.2 Cloud Functions側環境変数

```bash
# Cloud Functions環境変数設定

# Mapbox Access Token (Geocoding API用)
firebase functions:config:set mapbox.access_token="pk.eyJ1..."

# 確認
firebase functions:config:get
```

設定後、Cloud Functionsをデプロイ:
```bash
cd functions
npm run deploy
```

### 11.2 CI/CD パイプライン（GitHub Actions）

```yaml
# .github/workflows/deploy.yml

name: Deploy Mobile App

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test

  deploy-functions:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: cd functions && npm ci
      - run: npx firebase deploy --only functions

  build-ios:
    needs: test
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: cd ios && pod install
      - run: npx react-native run-ios --configuration Release

  build-android:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: cd android && ./gradlew assembleRelease
```

### 11.3 モニタリング

- **エラートラッキング**: Firebase Crashlytics
- **アナリティクス**: Google Analytics for Firebase
- **パフォーマンス**: Firebase Performance Monitoring
- **ログ**: Cloud Functions logs (Firebase Console)

### 11.4 バックアップ

- **データベース**: Firestore自動バックアップ（日次、Firebase Console設定）
- **メディアファイル**: Firebase Storage自動冗長化（Google Cloud CDN統合済み、追加設定不要）

---

## 12. 移行・スケーリング計画

### 12.1 初期フェーズ（MVP）
- ユーザー数: ~1,000
- moment数: ~10,000
- 費用: Firebase Spark Plan (無料)
- 想定負荷: 問題なし

### 12.2 成長フェーズ（6ヶ月後）
- ユーザー数: ~10,000
- moment数: ~100,000
- 費用:
  - Firebase Blaze Plan (従量課金、月$50-100想定)
- 対応:
  - Firestoreクエリ最適化
  - 画像リサイズ強化
  - キャッシュ戦略見直し

### 12.3 スケールフェーズ（1年後）
- ユーザー数: ~100,000
- moment数: ~1,000,000
- 費用:
  - Firebase Blaze Plan (月$500-1000想定)
  - Mapbox有料プラン移行検討（$5/1000リクエスト）
- 対応:
  - Firestore sharding（都市ごと）
  - Firebase Extensions活用（画像最適化など）
  - Mapboxリクエスト最適化（キャッシュ、タイル事前ロード）
  - 注: CDNはFirebase Storageに自動統合済みのため追加設定不要

---

## 13. リスクと緩和策

| リスク | 影響 | 確率 | 緩和策 |
|--------|------|------|--------|
| Firebase障害 | 高 | 低 | 自動バックアップ、マルチリージョン構成検討 |
| Firestore読み取りコスト超過 | 中 | 中 | キャッシュ強化、クエリ最適化 |
| Mapboxリクエスト上限超過 | 中 | 中 | 無料枠50,000/月監視、有料プラン準備 |
| スパムmoment | 高 | 中 | レート制限、通報機能、モデレーション |
| 位置情報偽装 | 中 | 中 | 初期は許容、将来的に検出ロジック |

---

## 14. 今後の拡張検討事項（Phase 2以降）

- **LLMによる街のムード説明生成** (Vertex AI統合)
- **過去タイムライン機能**
- **ユーザーのtaste profile**
- **コメント機能**
- **ランキング機能**
- **AR（拡張現実）での投稿閲覧**
- **Web版の開発** (Firebase Hosting)

---

---

以上、MoodTracks MVP の技術設計書（Firebase版）です。

**注**: アーキテクチャ上の重要な設計判断については、`architecture-decisions.md`を参照してください。
