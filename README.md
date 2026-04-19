# chat

Express と Socket.IO を使ったリアルタイムチャット Web アプリです。ブラウザから複数ユーザーが同一ルームでメッセージをやり取りできます。

## 前提

- [Node.js](https://nodejs.org/)（npm 付き）

## セットアップ

```bash
npm install
```

## 起動

```bash
npm start
```

既定では **http://localhost:3000** で待ち受けます。

### ポートの変更

環境変数 `PORT` で変更できます。

```bash
set PORT=8080
npm start
```

PowerShell の場合:

```powershell
$env:PORT = 8080; npm start
```

## 技術スタック

- **Express** — 静的ファイル（`public/`）の配信
- **Socket.io** — チャットメッセージのブロードキャスト

## ライセンス

ISC（`package.json` に準ずる）
