# MoodTracks アプリ起動手順（CLI版）

## 前提条件

- Node.js 18 以上がインストールされていること
- Xcode がインストールされていること（iOS の場合）
- iOS Simulator が利用可能であること
- Homebrew がインストールされていること

## 初回セットアップ（最初の1回のみ）

### 0. ios-deploy のインストール（必須）

```bash
brew install ios-deploy
```

**このコマンドを実行しないと `npm run ios` が失敗します。**

### 1. 依存パッケージのインストール

```bash
cd /Users/yusei/Git/moodtracks/mobile
npm install
```

### 2. iOS 依存関係のインストール

```bash
cd ios
pod install
cd ..
```

## アプリ起動手順（毎回）

### 方法 A: ワンコマンドで起動（推奨）

**重要: 事前に `brew install ios-deploy` を実行してください。**

```bash
cd /Users/yusei/Git/moodtracks/mobile
npm run ios
```

または、シミュレーターを明示的に指定:

```bash
npm run ios -- --simulator="iPhone 15"
```

このコマンドは以下を自動で実行します:
- Metro Bundler の起動
- iOS シミュレーターの起動
- アプリのビルドとインストール

**注意:** 初回ビルドは 3-5 分かかります。2回目以降は 30秒-1分程度です。

### 方法 B: Metro Bundler を別で起動（トラブル時推奨）

エラーが発生する場合は、Metro Bundler を別ターミナルで起動します。

**ターミナル 1（Metro Bundler）:**
```bash
cd /Users/yusei/Git/moodtracks/mobile
npm start
```

**ターミナル 2（アプリ起動）:**
```bash
cd /Users/yusei/Git/moodtracks/mobile
npm run ios
```

## トラブルシューティング

### エラー: "couldn't execute the 'ios-deploy' command"

```
error Failed to install the app on the device because we couldn't execute the "ios-deploy" command.
```

**解決方法:**
```bash
brew install ios-deploy
```

インストール後、再度実行:
```bash
npm run ios
```

### エラー: "Port 8081 already in use"

Metro Bundler が既に起動している場合に発生します。

```bash
# プロセスを終了
lsof -ti:8081 | xargs kill -9

# 再起動
npm start
```

### エラー: "No simulators found"

iOS Simulator が起動していない場合に発生します。

```bash
# Simulator を起動
open -a Simulator

# その後、再度アプリを起動
npm run ios
```

### エラー: "Command PhaseScriptExecution failed"

キャッシュのクリアが必要です。

```bash
# Metro キャッシュをクリア
npx react-native start --reset-cache

# または、Watchman キャッシュもクリア
watchman watch-del-all
npm start -- --reset-cache
```

### ビルドエラーが発生する場合

```bash
# iOS ビルドキャッシュをクリア
cd ios
rm -rf build
rm -rf ~/Library/Developer/Xcode/DerivedData
pod deintegrate
pod install
cd ..

# 再ビルド
npm run ios
```

### 完全クリーンビルド（最終手段）

```bash
# 全キャッシュを削除
rm -rf node_modules
rm -rf ios/Pods
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData
watchman watch-del-all

# 再インストール
npm install
cd ios
pod install
cd ..

# 再起動
npm run ios
```

## 開発中の操作

### アプリのリロード

**iOS Simulator 上で:**
- `⌘R` (Command + R) を押す
- または、シミュレーター内で `Cmd + D` → "Reload" を選択

### Developer Menu を開く

**iOS Simulator 上で:**
- `⌘D` (Command + D) を押す

### Metro Bundler のログを確認

Metro Bundler を起動しているターミナルでログが表示されます。

### アプリを完全停止

```bash
# Metro Bundler のターミナルで Ctrl+C

# または、プロセスを強制終了
lsof -ti:8081 | xargs kill -9
```

## よくある質問

### Q: ビルドに時間がかかりすぎる

A: 初回ビルドは 3-5 分、2回目以降は 30秒-1分が目安です。これ以上かかる場合:
1. Xcode が他のプロジェクトでビルド中でないか確認
2. ディスク容量が十分か確認
3. 完全クリーンビルドを試す

### Q: 白い画面のまま何も表示されない

A: Metro Bundler が起動しているか確認:
```bash
# ターミナルで確認
lsof -i:8081
```

起動していない場合は、`npm start` で起動してください。

### Q: アプリが起動するが、認証画面が表示されない

A: アプリ内で `Cmd + D` → "Reload" を試してください。

### Q: Xcode から直接ビルドしたい

A: 以下の手順:
1. `mobile/ios/MoodTracksTemp.xcworkspace` を Xcode で開く
2. 左上のデバイス選択で実行したいシミュレーターを選択
3. `⌘R` (Command + R) を押す

**注意:** Xcode から起動する場合も、Metro Bundler は別途起動しておく必要があります。

## 現在の実装状態

- ✅ サインイン画面（モック認証）
- ✅ メイン画面（タブナビゲーション）
- ⚠️ Firebase 無効（gRPC-Core ビルドエラーのため）
- ⚠️ バックエンド機能はすべてモック実装

詳細は `CURRENT_STATUS.md` を参照してください。

## 次のステップ

アプリが正常に起動したら:
1. 任意のメールアドレスとパスワードでサインイン
2. MainScreen が表示されることを確認
3. タブナビゲーションが動作することを確認

## サポート

問題が解決しない場合は:
1. `CURRENT_STATUS.md` で既知の問題を確認
2. Metro Bundler のログを確認
3. iOS Simulator のログを確認（Console.app）
