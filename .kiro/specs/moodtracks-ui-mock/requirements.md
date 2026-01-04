# 要件定義書

## はじめに
本文書は、MoodTracks MVP のUI実装フェーズ（モックバックエンドAPI使用）の要件を定義します。この仕様は、フロントエンドの画面、コンポーネント、ナビゲーション、ユーザーインタラクションに特化しています。Firebase/Firestore統合は後のフェーズに延期し、すべてのバックエンド機能（認証、データ保存、リアクション）はこのフェーズではインメモリのモック実装を使用します。

## プロジェクト説明（入力）
MoodTracks MVP - UI実装フェーズ（モック版）。Firebase統合は後回しにし、画面・コンポーネント・ナビゲーションの実装に集中。バックエンドAPIはすべてモック実装を使用。

## このフェーズのスコープ

### スコープ内（モックAPIを使用したUI実装）
- すべての画面実装（Map、MoodBoard、MomentDetail、Upload、Profile）
- 画面間のナビゲーションフロー
- コンポーネントライブラリ（MomentCard、CityPin、BottomSheetなど）
- ユーザーインタラクションとアニメーション
- モック認証（AuthContext + AsyncStorage）
- モックデータAPI（インメモリデータ + 遅延シミュレーション）
- カメラ/ギャラリー統合
- 画像/動画の表示と再生

### スコープ外（Firebase統合フェーズに延期）
- Firebase Authentication統合
- Firestoreデータ永続化
- Firebase Storageへのメディアアップロード
- リアルタイムデータ同期
- Cloud Functions
- プッシュ通知（FCM）
- マルチユーザー間のデータ共有

## 要件

### 要件 1: モック認証とセッション管理
**目的:** ユーザーとして、Firebaseに依存せずにモック認証情報でサインインし、アプリの機能にアクセスしたい。

#### 受け入れ基準
1. When ユーザーが初めてアプリを開く, the MoodTracks App shall サインイン画面を表示する
2. The MoodTracks App shall モック認証用のメールアドレスとパスワード入力欄を提供する
3. When ユーザーが任意のメールアドレスとパスワードを入力する, the MoodTracks App shall 認証情報を受け入れ、モックユーザーセッションを作成する
4. The MoodTracks App shall モック認証状態をAsyncStorageに保存する
5. When ユーザーが保存されたセッションでアプリを再度開く, the MoodTracks App shall 自動的にメイン画面に遷移する
6. The MoodTracks App shall AsyncStorageからセッションをクリアするサインアウトボタンを提供する
7. When ユーザーがサインアウトする, the MoodTracks App shall サインイン画面に戻る

### 要件 2: マップベースのホーム画面
**目的:** 閲覧ユーザーとして、地図上に街のピンを表示して、様々な街のムードを視覚的に探索したい。

#### 受け入れ基準
1. When ユーザーがホーム画面に遷移する, the MoodTracks App shall 東京を中心としたMapbox地図を表示する
2. The MoodTracks App shall モックmomentがある街の地図上に都市ピンマーカーを描画する
3. When 地図が表示される, the MoodTracks App shall moment数に基づいてピンを動的にスタイリングする（サイズと色）
4. When ユーザーが都市ピンをタップする, the MoodTracks App shall 都市プレビューのボトムシートを表示する
5. When ボトムシートが表示される, the MoodTracks App shall 街名、moment数、プレビューサムネイル（3〜5枚の画像）を表示する
6. When ユーザーがボトムシート内の「ムードボードを見る」ボタンをタップする, the MoodTracks App shall その街のMoodBoard画面に遷移する
7. The MoodTracks App shall ユーザーの現在地に地図を中心とする現在地ボタンを提供する
8. The MoodTracks App shall スムーズな地図のズームとパンジェスチャーをサポートする

### 要件 3: 地図上の代表的なmoment表示オーバーレイ
**目的:** 閲覧ユーザーとして、地図上に表示される上位momentを見て、街のムードを一目で把握したい。

#### 受け入れ基準
1. When 都市ピンが描画される, the MoodTracks App shall 各ピンの周囲に上位3件のmoment（リアクション数順）を表示する
2. The MoodTracks App shall 都市ピンの周囲にmomentサムネイルを扇状に配置する
3. When ユーザーが地図上のmomentサムネイルをタップする, the MoodTracks App shall MomentDetail画面に遷移する
4. The MoodTracks App shall momentサムネイルを円形のボーダーと微細なグロー効果で描画する
5. If 街のmomentが3件未満の場合, the MoodTracks App shall 代表的なmomentオーバーレイを表示しない

### 要件 4: 時間帯タブ付きMoodBoard画面
**目的:** 閲覧ユーザーとして、街のmomentを時間帯別に表示して、異なるムードを探索したい。

#### 受け入れ基準
1. When ユーザーがMoodBoard画面に遷移する, the MoodTracks App shall ヘッダーに街名を表示する
2. The MoodTracks App shall 3つの時間帯タブを提供する：朝（Morning）、昼（Day）、夜（Night）
3. When ユーザーが時間帯タブをタップする, the MoodTracks App shall その時間帯のmomentのみをフィルタリングして表示する
4. The MoodTracks App shall 現在選択中の時間帯タブをハイライト表示する
5. When タブが切り替えられる, the MoodTracks App shall スムーズにトランジションアニメーションする
6. The MoodTracks App shall 街名と時間帯に基づいてモックAPIからmomentを取得する
7. If 選択した時間帯のmomentが存在しない場合, the MoodTracks App shall 空の状態メッセージを表示する

### 要件 5: MoodBoardグリッド表示
**目的:** 閲覧ユーザーとして、momentをコラージュ風のグリッドで見て、街の雰囲気を感じたい。

#### 受け入れ基準
1. When momentが読み込まれる, the MoodTracks App shall 2カラムのグリッドレイアウトで表示する
2. The MoodTracks App shall リアクション数に基づいてmomentカードのサイズを動的に計算する
3. When ユーザーがグリッドをスクロールする, the MoodTracks App shall スムーズな60fpsのスクロール体験を提供する
4. The MoodTracks App shall プルトゥリフレッシュ機能を実装してmomentを再読み込みする
5. The MoodTracks App shall moment取得中にローディングインジケーターを表示する
6. When ユーザーがリストの末尾に到達する, the MoodTracks App shall 無限スクロールを実装する（モックAPIでページネーションが実装されている場合）
7. The MoodTracks App shall 適切なアスペクト比でmomentサムネイルを表示する

### 要件 6: Momentカードコンポーネント
**目的:** 閲覧ユーザーとして、リアクション付きの個別momentカードを見て、コンテンツとインタラクトしたい。

#### 受け入れ基準
1. When momentカードが描画される, the MoodTracks App shall momentのサムネイル画像または動画プレビューを表示する
2. The MoodTracks App shall 各momentカードにハートアイコンボタンをオーバーレイ表示する
3. When ユーザーがハートアイコンをタップする, the MoodTracks App shall モックストレージ内のリアクション数をインクリメントする
4. When リアクションが追加される, the MoodTracks App shall ハートアニメーション効果を表示する
5. The MoodTracks App shall 各カードに現在のリアクション数を表示する
6. When ユーザーがmomentカード（ハートアイコン以外）をタップする, the MoodTracks App shall MomentDetail画面に遷移する
7. The MoodTracks App shall アプリの美的デザインと一致する視覚的スタイリング（角丸、シャドウ）を適用する

### 要件 7: Moment詳細画面（フルスクリーン表示）
**目的:** 閲覧ユーザーとして、momentをフルスクリーンの詳細で見て、コンテンツを十分に鑑賞したい。

#### 受け入れ基準
1. When ユーザーがmomentカードをタップする, the MoodTracks App shall フルスクリーンのMomentDetail表示に遷移する
2. The MoodTracks App shall momentの画像または動画をフルスクリーンサイズで表示する
3. When 詳細画面が表示される, the MoodTracks App shall メタデータ（投稿日時、街名、時間帯、リアクション数）を表示する
4. The MoodTracks App shall 詳細画面にリアクション（ハート）ボタンを提供する
5. When ユーザーがハートボタンをタップする, the MoodTracks App shall リアクション状態をトグルし、カウントを更新する
6. The MoodTracks App shall MoodBoardに戻るための戻るボタンまたはスワイプダウンジェスチャーを提供する
7. When ユーザーが左右にスワイプする, the MoodTracks App shall グリッド内の前後のmomentに遷移する

### 要件 8: Moment詳細画面での動画再生
**目的:** 閲覧ユーザーとして、動画momentをコントロール付きで再生して、動的コンテンツを視聴したい。

#### 受け入れ基準
1. When moment詳細が動画を表示する, the MoodTracks App shall 再生/一時停止コントロールを表示する
2. The MoodTracks App shall 動画スクラビング用のシークバーを提供する
3. When ユーザーが再生ボタンをタップする, the MoodTracks App shall 動画再生を開始する
4. When 動画が再生中, the MoodTracks App shall 一時停止ボタンを表示する
5. The MoodTracks App shall 現在の再生時間と合計時間を表示する
6. When 動画が終了する, the MoodTracks App shall 最初にリセットし、再生ボタンを表示する
7. The MoodTracks App shall 動画再生にreact-native-videoライブラリを使用する

### 要件 9: ユーザープロフィール表示
**目的:** 閲覧ユーザーとして、ユーザー名をタップした際にプロフィール情報を見て、コンテンツ作成者について知りたい。

#### 受け入れ基準
1. When MomentDetailでユーザー名がタップされる, the MoodTracks App shall ユーザープロフィール画面に遷移する
2. The MoodTracks App shall ユーザーの名前、アバター、合計moment数を表示する
3. The MoodTracks App shall ユーザーのmomentをグリッドレイアウトで表示する
4. The MoodTracks App shall ユーザーが設定している場合、SNSリンクボタン（Instagram、X/Twitter）を表示する
5. When SNSリンクボタンがタップされる, the MoodTracks App shall 外部URLをブラウザで開く
6. The MoodTracks App shall 「貢献度スコア」メトリクス（合計投稿数、合計リアクション数）を表示する
7. When ユーザーが自分のプロフィールを表示する, the MoodTracks App shall 設定/編集ボタンを提供する

### 要件 10: カメラとギャラリーの統合
**目的:** 投稿ユーザーとして、写真/動画を撮影または選択して、momentをアップロードしたい。

#### 受け入れ基準
1. When ユーザーがアップロード画面に遷移する, the MoodTracks App shall 「カメラ」と「ギャラリー」ボタンを表示する
2. When ユーザーがカメラボタンをタップする, the MoodTracks App shall デバイスカメラを起動する
3. When ユーザーがギャラリーボタンをタップする, the MoodTracks App shall デバイスのフォトピッカーを開く
4. The MoodTracks App shall JPEG、PNG、MP4、MOVファイルタイプの選択を許可する
5. When メディアが選択される, the MoodTracks App shall プレビュー画面を表示する
6. The MoodTracks App shall ファイルサイズが50MB以下であることを検証する
7. If ファイルサイズが上限を超える, the MoodTracks App shall エラーメッセージを表示する

### 要件 11: アップロードプレビューとメタデータ入力
**目的:** 投稿ユーザーとして、アップロード前にmomentをプレビューし、メタデータを確認して、正確性を確保したい。

#### 受け入れ基準
1. When メディアが選択される, the MoodTracks App shall 画像/動画付きのプレビュー画面を表示する
2. The MoodTracks App shall 現在地の街名を自動検出して表示する
3. The MoodTracks App shall 現在時刻に基づいて時間帯を自動判定する（朝: 5-11時、昼: 11-17時、夜: 17-5時）
4. If 位置情報のパーミッションが拒否されている, the MoodTracks App shall 手動の街名ドロップダウンを提供する
5. The MoodTracks App shall ユーザーがセレクターを使用して時間帯を手動で上書きできるようにする
6. The MoodTracks App shall momentを送信する「アップロード」ボタンを提供する
7. When アップロードボタンがタップされる, the MoodTracks App shall ローディングインジケーターを表示する

### 要件 12: インメモリストレージを使用したモックアップロード
**目的:** 投稿ユーザーとして、Firebaseなしでモックストレージへのアップロードを成功させて、アップロードフローをテストしたい。

#### 受け入れ基準
1. When ユーザーがアップロードボタンをタップする, the MoodTracks App shall momentをインメモリのモックストレージに追加する
2. The MoodTracks App shall 新しいmoment用の一意のmoment IDを生成する
3. The MoodTracks App shall momentを現在のモックユーザーのIDに関連付ける
4. When アップロードが完了する, the MoodTracks App shall 成功メッセージを表示する
5. When アップロードが完了する, the MoodTracks App shall その街のMoodBoard画面に遷移する
6. The MoodTracks App shall 新しくアップロードされたmomentをグリッドに表示する
7. If アップロードが失敗する, the MoodTracks App shall エラーメッセージを表示し、再試行を許可する

### 要件 13: ボトムタブナビゲーション
**目的:** ユーザーとして、メインセクション間を簡単に移動して、すべての機能に素早くアクセスしたい。

#### 受け入れ基準
1. The MoodTracks App shall Map、Upload、Profileタブを持つボトムタブナビゲーターを提供する
2. When ユーザーがタブをタップする, the MoodTracks App shall 対応する画面に遷移する
3. The MoodTracks App shall 現在アクティブなタブをハイライト表示する
4. The MoodTracks App shall 各タブに適切なアイコンを使用する（地図ピン、カメラ、ユーザープロフィール）
5. The MoodTracks App shall すべてのメイン画面でタブバーの表示を維持する
6. When ユーザーがMomentDetailまたはMoodBoardを表示している, the MoodTracks App shall 没入体験のためタブバーを非表示にする
7. The MoodTracks App shall スムーズなタブトランジションアニメーションを実装する

### 要件 14: シミュレートされたネットワーク遅延付きモックAPI
**目的:** 開発者として、モックAPIでリアルなネットワーク動作をシミュレートして、ローディング状態とエラーハンドリングをテストしたい。

#### 受け入れ基準
1. The MoodTracks App shall ハードコードされたデータ配列を返すモックAPI関数を実装する
2. When モックAPIが呼び出される, the MoodTracks App shall setTimeoutでネットワーク遅延をシミュレートする（200-500ms）
3. The MoodTracks App shall 以下のモックエンドポイントを提供する：getMoodBoard、getCitiesWithMoments、getTopMomentsForCity、addReaction、removeReaction
4. The MoodTracks App shall SetまたはMapを使用してリアクション状態をインメモリに保存する
5. When リアクションが追加される, the MoodTracks App shall インメモリのリアクション数を更新する
6. The MoodTracks App shall モックデータをアプリセッション内でのみ永続化する（momentにAsyncStorageは使用しない）
7. When アプリが再起動される, the MoodTracks App shall デフォルトのモックデータにリセットする

### 要件 15: 視覚デザインと世界観の一貫性
**目的:** プロダクトオーナーとして、アプリが美的で静かなデザインを維持して、Instagram/TikTokと差別化したい。

#### 受け入れ基準
1. The MoodTracks App shall 暗いテーマとミュートされた色（黒、グレー、紫）を使用する
2. The MoodTracks App shall UI全体に十分な余白とパディングを適用する
3. The MoodTracks App shall 世界観を維持するためコメント機能を実装しない
4. The MoodTracks App shall リアクション数ランキングや「トレンド」インジケーターを表示しない
5. The MoodTracks App shall 派手な効果ではなく、微細なアニメーション（フェード、スケール）を使用する
6. The MoodTracks App shall momentを主要フォーカスとして、最小限のUIクロームで表示する
7. The MoodTracks App shall ブランド美学と一致するカスタムフォントとアイコンスタイルを使用する

### 要件 16: エラーハンドリングと空の状態
**目的:** ユーザーとして、エラーが発生したりコンテンツが利用できない場合に明確なフィードバックを受けて、何が起こったかを理解したい。

#### 受け入れ基準
1. When ネットワークエラーが発生する（シミュレート）, the MoodTracks App shall ユーザーフレンドリーなエラーメッセージを表示する
2. When 街/時間帯のmomentが存在しない, the MoodTracks App shall 空の状態イラストレーションを表示する
3. When 位置情報パーミッションが拒否される, the MoodTracks App shall 理由を説明し、手動の街選択を提供する
4. If カメラ/ギャラリーアクセスが拒否される, the MoodTracks App shall パーミッションの有効化を促すプロンプトを表示する
5. When アップロードファイルサイズが上限を超える, the MoodTracks App shall サイズ上限を含む具体的なエラーを表示する
6. When モックAPIが失敗する, the MoodTracks App shall 「再試行」ボタンを提供する
7. The MoodTracks App shall 開発者デバッグのためエラーをコンソールにログ出力する

### 要件 17: スムーズスクロールのためのパフォーマンス最適化
**目的:** 閲覧ユーザーとして、スムーズなスクロールパフォーマンスを得て、ラグなしでmomentを楽しく閲覧したい。

#### 受け入れ基準
1. The MoodTracks App shall momentグリッド用に最適化されたレンダリングでFlatListを使用する
2. The MoodTracks App shall プレースホルダー付きの画像遅延ロードを実装する
3. When 高速スクロールする, the MoodTracks App shall 60fpsのフレームレートを維持する
4. The MoodTracks App shall グリッド表示ではフル解像度画像の代わりにサムネイルURLを使用する
5. The MoodTracks App shall メモリ使用量を最小化するためにビューリサイクリングを実装する
6. The MoodTracks App shall MomentDetailでのスワイプナビゲーション中に隣接momentをプリフェッチする
7. The MoodTracks App shall 適切な場所でコンポーネントをメモ化して再レンダリングを最適化する

### 要件 18: 位置情報サービスのアクセシビリティ
**目的:** ユーザーとして、位置情報パーミッションリクエストを明確に理解して、アプリがなぜ位置情報を必要とするかを知りたい。

#### 受け入れ基準
1. When アプリが位置情報パーミッションをリクエストする, the MoodTracks App shall 明確な説明メッセージを表示する
2. The MoodTracks App shall 手動の街選択を提供することで、位置情報アクセスなしで機能する
3. When 位置情報が利用できない, the MoodTracks App shall 現在地ボタンを無効として表示する
4. The MoodTracks App shall ユーザーが位置情報を拒否した場合を検出し、即座に手動フォールバックを提供する
5. When ユーザーが後で位置情報を有効にする, the MoodTracks App shall パーミッション変更を検出し、位置情報機能を有効にする
6. The MoodTracks App shall 正確なGPS座標ではなく、粗い位置情報（都市レベル）を使用する
7. The MoodTracks App shall ユーザーが位置情報機能を使用しようとする時のみ位置情報パーミッションをリクエストする

