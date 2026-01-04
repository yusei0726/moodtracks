# Mapbox セットアップガイド

このガイドに従って、MoodTracks で Mapbox を使用するための準備を行います。

---

## 1. Mapbox Access Token の取得

### 1.1 Mapbox アカウント作成

1. **Mapbox にアクセス**
   - https://account.mapbox.com/auth/signup/ を開く

2. **アカウント登録**
   - メールアドレス、ユーザー名、パスワードを入力
   - 「Get started」をクリック
   - メール認証を完了

3. **ログイン**
   - https://account.mapbox.com/ にアクセス
   - 登録したメール/パスワードでログイン

### 1.2 Access Token の取得

1. **トークン画面に移動**
   - ログイン後、自動的に「Tokens」ページが表示される
   - または、https://account.mapbox.com/access-tokens/ に直接アクセス

2. **デフォルトトークンを確認**
   - 「Default public token」という名前のトークンが自動生成されている
   - このトークンは **公開トークン** で、モバイルアプリで使用可能
   - トークンの形式: `pk.eyJ1Ijoi...` （`pk.` で始まる長い文字列）

3. **トークンをコピー**
   - トークンの右側にある「📋 Copy」アイコンをクリック
   - トークンをコピーしておく

> **重要**: このトークンは公開トークン（Public Token）なので、モバイルアプリのコードに直接埋め込んで問題ありません。ただし、Secret Token（`sk.` で始まる）は絶対に公開しないでください。

---

## 2. 環境変数の設定

### 2.1 `.env` ファイルの作成

1. **mobile ディレクトリに `.env` ファイルを作成**

```bash
cd /Users/yusei/Git/moodtracks/mobile
touch .env
```

2. **`.env` ファイルに以下を記述**

```env
MAPBOX_ACCESS_TOKEN=あなたのトークンをここに貼り付け
```

例:
```env
MAPBOX_ACCESS_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNsZjN4eXp6ejBhMnEzcW56cjBvYnE4bWwifQ.example
```

3. **`.gitignore` に `.env` を追加**

```bash
echo ".env" >> .gitignore
```

> これにより、トークンが誤って Git にコミットされるのを防ぎます。

### 2.2 環境変数読み込みパッケージのインストール

```bash
npm install react-native-dotenv
npm install --save-dev @types/react-native-dotenv
```

### 2.3 型定義ファイルの作成

**`mobile/src/types/env.d.ts` を作成:**

```typescript
declare module '@env' {
  export const MAPBOX_ACCESS_TOKEN: string;
}
```

### 2.4 Babel 設定の更新

**`mobile/babel.config.js` を編集:**

```javascript
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: '.env',
        safe: false,
        allowUndefined: false,
      },
    ],
  ],
};
```

---

## 3. Mapbox SDK のインストール

### 3.1 パッケージのインストール

```bash
npm install @rnmapbox/maps
```

### 3.2 iOS の設定

#### 3.2.1 Podfile の更新

**`mobile/ios/Podfile` に以下を追加:**

Podfile の先頭（`platform :ios` の直後）に追加:

```ruby
# Mapbox のバイナリリポジトリを追加
pre_install do |installer|
  $RNMapboxMaps.pre_install(installer)
end

post_install do |installer|
  $RNMapboxMaps.post_install(installer)

  # 既存の post_install の内容もここに含める
  # ...
end
```

#### 3.2.2 CocoaPods のインストール

```bash
cd ios
pod install
cd ..
```

### 3.3 Android の設定

#### 3.3.1 Secret Token の取得（Android のみ必要）

1. **Mapbox Tokens ページにアクセス**
   - https://account.mapbox.com/access-tokens/

2. **新しいトークンを作成**
   - 「Create a token」をクリック
   - Token name: `MoodTracks Android Secret`
   - Scopes: `DOWNLOADS:READ` にチェック（デフォルトでチェック済み）
   - 「Create token」をクリック

3. **Secret Token をコピー**
   - 作成されたトークンは **一度しか表示されません**
   - トークンをコピーして保存（形式: `sk.eyJ1...`）

#### 3.3.2 gradle.properties の更新

**`mobile/android/gradle.properties` に以下を追加:**

```properties
MAPBOX_DOWNLOADS_TOKEN=あなたのSecret Tokenをここに貼り付け
```

例:
```properties
MAPBOX_DOWNLOADS_TOKEN=sk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNsZjN4eXp6ejBhMnEzcW56cjBvYnE4bWwifQ.example
```

#### 3.3.3 .gitignore の更新

```bash
echo "android/gradle.properties" >> .gitignore
```

---

## 4. 動作確認

### 4.1 Metro Bundler のリセット

環境変数を読み込むために、Metro Bundler をリセット:

```bash
# 既存の Metro Bundler を停止（Ctrl+C）

# キャッシュをクリアして再起動
npx react-native start --reset-cache
```

### 4.2 iOS ビルド

新しいターミナルウィンドウで:

```bash
npm run ios
```

### 4.3 エラーチェック

#### よくあるエラー 1: "MAPBOX_ACCESS_TOKEN is not defined"

**原因**: `.env` ファイルが読み込まれていない

**解決策**:
1. Metro Bundler を完全に停止
2. `npx react-native start --reset-cache` で再起動
3. アプリを再ビルド

#### よくあるエラー 2: "Unable to resolve module '@env'"

**原因**: `babel.config.js` の設定が反映されていない

**解決策**:
1. Metro Bundler を停止
2. `rm -rf node_modules/.cache`
3. `npx react-native start --reset-cache`

#### よくあるエラー 3: iOS Pod インストールエラー

**解決策**:
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

---

## 5. トークンが正しく設定されたか確認

### 5.1 簡易テストコードを追加

**`mobile/App.tsx` の先頭に追加（一時的）:**

```typescript
import {MAPBOX_ACCESS_TOKEN} from '@env';

// App コンポーネントの最初に追加
console.log('Mapbox Token:', MAPBOX_ACCESS_TOKEN ? '✅ Loaded' : '❌ Missing');
```

### 5.2 Metro Bundler のログを確認

```bash
# ログに以下が表示されれば成功:
# LOG  Mapbox Token: ✅ Loaded
```

---

## 6. 完了チェックリスト

以下が全て完了したら、Task 8 の実装に進めます：

- [ ] Mapbox アカウント作成
- [ ] Public Access Token を取得（`pk.` で始まる）
- [ ] `.env` ファイルを作成し、トークンを設定
- [ ] `react-native-dotenv` をインストール
- [ ] `babel.config.js` を更新
- [ ] `@rnmapbox/maps` をインストール
- [ ] iOS: `pod install` 完了
- [ ] Android: Secret Token を取得し `gradle.properties` に設定（Android ビルド予定の場合）
- [ ] Metro Bundler をリセットして再起動
- [ ] トークンが正しく読み込まれることを確認

---

## 次のステップ

全てのセットアップが完了したら、私に「セットアップ完了」と伝えてください。
Task 8（MapScreen 実装）を開始します！

---

## トラブルシューティング

### 問題が発生した場合

1. **キャッシュをクリア**
   ```bash
   npx react-native start --reset-cache
   rm -rf node_modules/.cache
   ```

2. **node_modules を再インストール**
   ```bash
   rm -rf node_modules
   npm install
   cd ios && pod install && cd ..
   ```

3. **Xcode DerivedData をクリア**
   ```bash
   rm -rf ~/Library/Developer/Xcode/DerivedData
   ```

4. **それでも解決しない場合**
   - エラーメッセージ全文をコピー
   - 私に共有してください

---

## 参考リンク

- Mapbox 公式ドキュメント: https://docs.mapbox.com/
- @rnmapbox/maps GitHub: https://github.com/rnmapbox/maps
- React Native Mapbox GL Installation: https://rnmapbox.github.io/docs/install
