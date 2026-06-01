# fukuen-uranai

復縁占いサービスのMVP土台です。Next.js App Router、TypeScript、Tailwind CSS を使った、Vercel デプロイ向けの最小構成です。

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## スクリプト

- `npm run dev`: 開発サーバーを起動
- `npm run build`: 本番ビルドを作成
- `npm run start`: 本番サーバーを起動

## 現在の実装範囲

- トップページ
- 無料診断への導線
- API / Supabase 連携なし

## 環境変数

現時点で必須の環境変数はありません。将来のAPIやSupabase連携に備えて `.env.example` を用意しています。
