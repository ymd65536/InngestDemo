import { Inngest } from "inngest";
import { serve } from "inngest/node"; // 【ココが重要】Node.js用のサーブ関数を別で呼ぶ
import http from "http";

// 1. クライアントの初期化
export const inngest = new Inngest({ id: "anti-mastra-app" });

// 2. 最少のワークフロー定義
export const myAiWorkflow = inngest.createFunction(
  { id: "my-bulletproof-agent" },
  { event: "ai/run-task" },
  async ({ event, step }) => {
    return { status: "success" };
  }
);

// 3. 【修正】v3仕様のハンドラー作成
// inngest.serveではなく、インポートしたserve関数にクライアントと関数配列を渡します
const inngestHandler = serve({ 
  client: inngest, 
  functions: [myAiWorkflow] 
});

// 4. HTTPサーバーの構築
const server = http.createServer((req, res) => {
  const url = req.url || "";
  console.log(`[Request Received] Method: ${req.method}, URL: ${url}`);

  // Dockerのヘルスチェック用
  if (url === "/health") {
    res.statusCode = 200;
    res.end("OK");
    return;
  }

  // Inngestのすべての通信を通す（URLのトリミングは不要になりました）
  if (url.startsWith("/api/inngest")) {
    inngestHandler(req, res);
    return;
  }

  // それ以外
  res.statusCode = 404;
  res.end("Not Found");
});

// コンテナ外からの通信を受け付ける
server.listen(3000, "0.0.0.0", () => {
  console.log("🚀 AIバックエンド（TS）がポート3000で起動しました");
});
