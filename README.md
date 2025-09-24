# ts-node-prisma-sample

TypeScript + Express + Prisma (SQLite) + Jest  
ESM（NodeNext）構成。**開発はビルドなし（ts-node ローダ）／本番は tsc ビルド**。

## 要件
- Node.js 18 以上（推奨 20 以上）
- pnpm / npm / yarn のいずれか（以下は pnpm で説明）

## セットアップ

```bash
pnpm install
pnpm prisma:dev   # SQLite DB 作成 & Prisma Client 生成
```

環境変数（例: `.env.development`）:
```env
DATABASE_URL="file:./dev.db"
PORT=3000
NODE_ENV=development
```

## 起動

### 開発（ホットリロード）
```bash
pnpm dev
# http://localhost:3000/health
```

### 本番
```bash
pnpm build
pnpm start
```

## API 一覧

| メソッド | エンドポイント           | 説明                  |
|---------|---------------------------|-----------------------|
| GET     | /health                   | ヘルスチェック        |
| GET     | /todos                    | Todo 一覧取得         |
| POST    | /todos                    | Todo 追加            |
| POST    | /todos/:id/toggle         | 完了フラグ切り替え    |
| DELETE  | /todos/:id                | Todo 削除            |

例:
```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"title":"first task"}'
curl http://localhost:3000/todos
curl -X POST http://localhost:3000/todos/1/toggle
curl -X DELETE http://localhost:3000/todos/1
```

## テスト

Jest + ts-jest（ESM対応）
```bash
pnpm test
pnpm test:unit
pnpm test:e2e
```

> 相対 import は **.js 明記**（例: `import app from './app.js'`）。  
> Jest は `moduleNameMapper` 設定で `.js` を剥がして `.ts` を解決します。

## Prisma

- スキーマ: `prisma/schema.prisma`
- マイグレーション（ローカル）:
  ```bash
  pnpm prisma:dev
  ```
- 本番デプロイ:
  ```bash
  pnpm prisma:deploy
  ```

## 環境変数運用

- 開発: `.env.development`（Git管理しない）
- テスト: `.env.test`
- 本番: デプロイ先で環境変数を設定
- サンプル: `.env.production.example` をリポジトリにコミット

## 設計メモ

- ESM 方針（`"type":"module"`, `module/moduleResolution: NodeNext`）
- 開発: `node --loader ts-node/esm`（nodemon 経由）
- 本番: `tsc` で `dist/*.js` にビルドして実行
- バリデーション: `zod`
- DB アクセス: `Prisma`

## ライセンス
MIT
