# MoodTracks Mobile - 現在の状態

## 完了したタスク

### ✅ Task 1.1 - 1.4: 開発環境セットアップ
- モノレポ構築
- React Native 0.73.0 プロジェクト初期化
- React Navigation インストール
- iOS ビルド環境構築

### ✅ Task 2.1: 認証機能実装（モック版）
- SignInScreen UI 実装
- AuthContext によるモック認証
- Email/Password サインイン（モック）
- Google Sign-In ボタン（UI のみ）
- Apple Sign-In ボタン（UI のみ）
- AsyncStorage によるセッション管理

## 現在の制約事項

### Firebase が無効化されている理由
React Native 0.73.0 と Firebase SDK (v18.x) の間で **gRPC-Core** のビルドエラーが発生するため、Firebase パッケージを全て削除してモック実装に置き換えました。

**エラー内容:**
```
gRPC-Core C++20 compatibility issues
error: no template named 'result_of' in namespace 'std'
```

**影響範囲:**
- Firebase Authentication が使えない → モック認証で代替
- Cloud Firestore が使えない → Task 2.2 以降は実装不可
- Firebase Storage が使えない → 画像/動画アップロード未実装
- Firebase Cloud Messaging が使えない → プッシュ通知未実装

## 次のステップ

### オプション A: モック版のまま UI 実装を進める（推奨）
Task 2.2 をスキップして、以下のタスクに進む：
- Task 5: カメラ/ギャラリー統合
- Task 6: Moment 投稿画面実装
- Task 7-10: ムードボード表示機能
- Task 11-13: リアクション機能
- その他 UI コンポーネント

**メリット:**
- UI を素早く確認・検証できる
- デザインの早期フィードバック
- フロントエンド開発と並行してバックエンド問題を調査可能

**デメリット:**
- バックエンド機能が全てモック（後で全て置き換え必要）
- データの永続化なし
- 本番に近い動作確認ができない

### オプション B: Firebase 問題を先に解決する
Task 2.1.5 を実施して Firebase を有効化：

**解決策候補:**
1. **React Native 0.76+ へのアップグレード**
   - 最新版は Firebase と互換性がある可能性
   - リスク: 他の依存関係の破損、新しいビルドエラー

2. **Expo への移行**
   - Expo SDK は Firebase サポートが充実
   - リスク: プロジェクト構造の大幅変更

3. **Firebase の代替サービス検討**
   - Supabase、AWS Amplify など
   - リスク: 仕様変更、学習コスト

## 推奨アプローチ

**短期（現在〜2週間）:**
- モック版のまま UI 実装を進める
- Task 5-13 の画面とコンポーネントを実装
- デザインと UX の検証

**中期（2-4週間）:**
- React Native 0.76+ への移行を検討・テスト
- Firebase 互換性問題の解決
- Task 2.1.5 を実施

**長期（1-2ヶ月）:**
- モック実装を Firebase 実装に置き換え
- Task 2.2, 3.x, 4.x を実装
- 本番デプロイ準備

## ファイル構成

```
mobile/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx         # モック認証実装
│   ├── screens/
│   │   ├── SignInScreen.tsx        # サインイン画面
│   │   └── MainScreen.tsx          # メイン画面
│   ├── services/
│   │   └── storage.ts              # AsyncStorage ラッパー
│   └── types/
│       ├── auth.ts                 # 認証関連型定義
│       └── navigation.ts           # ナビゲーション型定義
├── App.tsx                         # アプリエントリーポイント
├── index.js                        # React Native エントリー
└── app.json                        # アプリ設定

mobile/ios/MoodTracksTemp/
├── AppDelegate.h
├── AppDelegate.mm                  # Objective-C AppDelegate
└── main.m
```

## 重要な設定

### app.json
```json
{
  "name": "MoodTracks",
  "displayName": "MoodTracks"
}
```

### AppDelegate.mm
```objc
self.moduleName = @"MoodTracks";
```

この2つは一致している必要があります（以前のエラーの原因でした）。

## バックアップ

元のプロジェクト（Firebase エラーがあった版）は以下にバックアップされています：
```
/Users/yusei/Git/moodtracks/mobile.backup/
```

必要に応じて復元可能です。

## テスト方法

### iOS シミュレーターでの起動
```bash
cd /Users/yusei/Git/moodtracks/mobile
npm run ios
```

### Metro Bundler の起動
```bash
npx react-native start --reset-cache
```

### モック認証のテスト
1. 任意のメールアドレスとパスワードを入力
2. "Sign In" ボタンをタップ
3. MainScreen が表示される

## 次回開発時の確認事項

1. Metro Bundler が起動しているか（port 8081）
2. iOS シミュレーターが起動しているか
3. アプリ名が "MoodTracks" で一致しているか
4. エラーログを確認（Metro と Xcode）
