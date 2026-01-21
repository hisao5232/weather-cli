# Weather CLI (Node.js Learning Project)

Node.jsの学習を目的とした、コマンドラインでお天気情報を取得するツールです。

## 概要
このプロジェクトは、JavaScript/Node.jsの基礎を学ぶために作成されました。
現在は指定した都市の現在の天気を表示するシンプルな機能を持っていますが、今後JavaScriptの学習進捗に合わせて機能を拡張していく予定です。

## 学習トピック
- [x] Node.js の環境構築
- [x] npm によるパッケージ管理 (`axios`, `dotenv`)
- [x] `async/await` を用いた非同期処理とAPI連携
- [x] `.env` ファイルによる環境変数の管理
- [x] `.gitignore` を使ったセキュリティ管理

## セットアップ

### 1. リポジトリのクローン
```bash
git clone [https://github.com/hisao5232/weather-cli.git](https://github.com/hisao5232/weather-cli.git)
cd weather-cli
```

### 2. 依存関係のインストール
Bash```
npm install
```

### 3. 環境変数の設定
.env.example を参考に .env ファイルを作成し、OpenWeatherMapのAPIキーを設定してください。

### 4. 実行
Bash```
node index.js
```

## 今後の拡張予定（TODO）
- [ ] コマンドライン引数で都市名を指定可能にする

- [ ] 5日間の天気予報の表示機能

- [ ] 取得したデータをローカルファイル（JSON/CSV）に保存する機能

- [ ] VPS (Ubuntu) 上での定期実行と通知機能
