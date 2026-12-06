# Inngest Durable Execution Samples

このリポジトリには、Inngest の Durable Execution を試すサンプルがあります。公式の [TypeScript quick start](https://www.inngest.com/docs/durable-execution/quick-start/typescript-quick-start) に沿った Next.js アプリは [`sample/inngest`](./sample/inngest) です。

## `sample/inngest` を起動する

Node.js と npm を用意し、2つのターミナルを使います。

### 1. Next.js アプリ

```bash
cd sample/inngest
npm install
INNGEST_DEV=1 npm run dev
```

アプリは `http://localhost:3000`、Inngest serving endpoint は `http://localhost:3000/api/inngest` です。

### 2. Inngest Dev Server

別のターミナルで、リポジトリのルートから実行します。

```bash
npx --ignore-scripts=false inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

管理画面は `http://localhost:8288` です。Codespaces ではポート `3000` と `8288` を転送してください。

## ワークフローを実行する

管理画面の **Functions** で `process-task` を開き、**Invoke** を選択して次のデータで実行します。

```json
{
  "data": {
    "id": "task_001"
  }
}
```

Runs で `handle-task` の結果、1秒の `pause`、完了レスポンスを確認できます。また、別ターミナルからアプリの API を呼び出すと、`app/task.created` イベントを送信できます。

```bash
curl -X POST http://localhost:3000/api/create-task
```

この API は `task_002` を送信します。実行結果は Dev Server の Runs で確認できます。

## 実装の場所

- [`sample/inngest/src/inngest/client.ts`](./sample/inngest/src/inngest/client.ts): Inngest クライアント
- [`sample/inngest/src/inngest/functions.ts`](./sample/inngest/src/inngest/functions.ts): `process-task` 関数
- [`sample/inngest/src/app/api/inngest/route.ts`](./sample/inngest/src/app/api/inngest/route.ts): 関数を Inngest に公開する Route Handler
- [`sample/inngest/src/app/api/create-task/route.ts`](./sample/inngest/src/app/api/create-task/route.ts): テストイベント送信 API

## チェック

`sample/inngest` ディレクトリで実行します。

```bash
npm run lint
npm run build
```

`sample/durable` には Inngest v3 を使う別の Node.js サンプルがあります。v4 のクイックスタートと混同しないよう、バージョンに応じた手順を確認してください。
