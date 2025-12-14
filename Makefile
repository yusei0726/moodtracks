.PHONY: help install dev-backend dev-mobile test clean

# デフォルトターゲット
help:
	@echo "MoodTracks 開発コマンド"
	@echo ""
	@echo "セットアップ:"
	@echo "  make install          - 全依存関係をインストール"
	@echo ""
	@echo "開発:"
	@echo "  make dev-backend      - バックエンド開発環境起動（Docker）"
	@echo "  make dev-mobile       - モバイルアプリ起動"
	@echo "  make dev-mobile-ios   - iOS起動（macOSのみ）"
	@echo "  make dev-mobile-android - Android起動"
	@echo ""
	@echo "テスト:"
	@echo "  make test             - 全テスト実行"
	@echo "  make test-watch       - テスト監視モード"
	@echo ""
	@echo "クリーンアップ:"
	@echo "  make clean            - ビルド成果物削除"
	@echo "  make clean-all        - node_modules含め全削除"

# 依存関係インストール
install:
	@echo "📦 依存関係をインストール中..."
	npm install
	cd mobile && npm install
	cd functions && npm install
	@echo "✅ インストール完了"

# バックエンド開発（Docker）
dev-backend:
	@echo "🚀 Firebase Emulatorを起動中..."
	@echo "Emulator UI: http://localhost:4000"
	docker-compose up firebase-emulator

# バックエンド停止
stop-backend:
	docker-compose down

# モバイルアプリ開発
dev-mobile:
	@echo "📱 Metro Bundlerを起動中..."
	npm run mobile:start

dev-mobile-ios:
	@echo "🍎 iOSアプリを起動中..."
	npm run mobile:ios

dev-mobile-android:
	@echo "🤖 Androidアプリを起動中..."
	npm run mobile:android

# テスト
test:
	@echo "🧪 テストを実行中..."
	npm test

test-watch:
	@echo "👀 テスト監視モードで起動..."
	npm test -- --watch

test-coverage:
	@echo "📊 カバレッジレポートを生成中..."
	npm test -- --coverage

# クリーンアップ
clean:
	@echo "🧹 ビルド成果物を削除中..."
	rm -rf mobile/ios/build
	rm -rf mobile/android/app/build
	rm -rf functions/lib
	@echo "✅ クリーンアップ完了"

clean-all: clean
	@echo "🧹 node_modulesを削除中..."
	rm -rf node_modules
	rm -rf mobile/node_modules
	rm -rf functions/node_modules
	rm -rf shared/node_modules
	@echo "✅ 完全クリーンアップ完了"

# Firebase関連
firebase-login:
	firebase login

firebase-deploy-functions:
	@echo "🚀 Cloud Functionsをデプロイ中..."
	npm run functions:deploy

# iOS関連（macOSのみ）
ios-pods:
	@echo "📦 CocoaPodsをインストール中..."
	cd mobile/ios && pod install
	@echo "✅ CocoaPods完了"
