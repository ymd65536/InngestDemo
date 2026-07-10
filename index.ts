import { Inngest } from "inngest";
import { serve } from "inngest/node";
import http from "http";

// 1. クライアントの初期化
export const inngest = new Inngest({ id: "anti-mastra-app" });

// 2. 本格的な耐久AIエージェントのワークフロー定義
export const myAiWorkflow = inngest.createFunction(
  { id: "my-bulletproof-agent" },
  { event: "ai/run-task" },
  async ({ event, step }) => {
    
    // 引数データからトピックを型安全に抽出
    const topic = (event.data as { topic?: string })?.topic || "未指定のトピック";

    // 【ステップ1】AIの思考フェーズをシミュレート（ここで落ちてもここだけリトライされる）
    const aiDraft = await step.run("ai-llm-call", async () => {
      console.log(`\n[TS-Agent] 🤖 「${topic}」について、15分以上かかる重い思考を開始します...`);
      
      // 擬似的に3秒重い処理をする
      await new Promise((resolve) => setTimeout(resolve, 3000));
      
      console.log(`[TS-Agent] 📝 思考完了。レポートの初稿を生成しました。要レビュー状態にします。`);
      return { 
        draft: `これは「${topic}」に関するAIの超大作レポート（耐久実行中）です。`,
        requiresReview: true 
      };
    });

    // 【ステップ2】上司のSlack承認イベントを待つ（Durable Executionの本領発揮）
    if (aiDraft.requiresReview) {
      console.log(`\n[TS-Agent] ⏳ [待機状態] 上司のSlack承認イベント (slack/manager-approved) を待っています...`);
      console.log(`[TS-Agent] 💤 この間、コンテナやLambdaは完全に眠りに入り、コストはゼロになります。`);

      // 画面上で「slack/manager-approved」というイベントが届くまでここでストップ（最長2日間）
      const approval = await step.waitForEvent("wait-for-slack", {
        event: "slack/manager-approved",
        timeout: "2d",
      });

      if (!approval) {
        console.log(`\n[TS-Agent] ❌ 2日間承認されなかったため、タスクを安全に破棄しました。`);
        return { status: "timeout", message: "承認されなかったため破棄しました" };
      }
      
      console.log(`\n[TS-Agent] 🎉 承認イベントを受信！ 承認者: ${JSON.stringify(approval.data)}`);
    }

    // 【ステップ3】本番データベースへの永続化フェーズ
    const dbResult = await step.run("save-to-db", async () => {
      console.log(`\n[TS-Agent] 💾 本番データベースへの安全な書き込み処理を実行中...`);
      return { success: true, insertedId: 999 };
    });

    console.log(`\n[TS-Agent] 🏁 全ステップが完全に、バグなしで終了しました！\n`);
    return { status: "success", dbResult };
  }
);

// 3. ハンドラー作成
const inngestHandler = serve({ 
  client: inngest, 
  functions: [myAiWorkflow] 
});

// 4. HTTPサーバーの構築
const server = http.createServer((req, res) => {
  const url = req.url || "";

  if (url === "/health") {
    res.statusCode = 200;
    res.end("OK");
    return;
  }

  if (url.startsWith("/api/inngest")) {
    // どんな通信（GET, POST, PUT）が来たかを追跡
    console.log(`[Inngest Network] 🔄 ${req.method} -> ${url}`);
    inngestHandler(req, res);
    return;
  }

  res.statusCode = 404;
  res.end("Not Found");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("🚀 AIバックエンド（TS）がポート3000で再起動しました");
});
