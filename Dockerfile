# 軽量なNode.jsイメージを使用
FROM node:24-alpine

# アプリケーションディレクトリを作成
WORKDIR /usr/src/app

# パッケージ定義をコピーしてインストール
COPY package*.json ./
RUN npm install --only=production

# ソースコードをコピー
COPY . .

# 実行コマンド
CMD [ "node", "index.js" ]
