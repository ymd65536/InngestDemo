import { Inngest } from "inngest";
import http from "http";

// 1. クライアントの初期化（完全に型安全）
export const inngest = new Inngest({ id: "anti-mastra-app" });

// 2. 耐久性のあるAIエージェントの定義（これが関数の実体）
export const myAiWorkflow = inngest.createFunction(
  { id: "my-bulletproof-agent" },
  { event: "ai/run-task" },
  async ({ event, step }) => {
    
    // 引数データの型チェックもバキバキに効きます
    const topic = (event.data as { topic?: string })?.topic || "デフォルトのトピック";

    // 【ステップ1】LLMの呼び出しを模した耐久ステップ
    const aiDraft = await step.run("ai-llm-call", async () => {
      console.log(`[TS-Agent] ${topic} について思考中...`);
      return { 
        draft: `これは「${topic}」に関するAIの超大作レポートです。`,
        requiresReview: true 
      };
    });

    // 【ステップ2】数日かかるかもしれない上司の承認待ち
    if (aiDraft.requiresReview) {
      console.log("[TS-Agent] 処理を一時停止し、上司のSlack承認イベントを待機中...");
      
      const approval = await step.waitForEvent("wait-for-slack", {
        event: "slack/manager-approved",
        timeout: "2d", // 2日間待つ（この間Lambdaならコストゼロ）
      });

      if (!approval) {
        return { status: "timeout", message: "承認されなかったため破棄しました" };
      }
    }

    // 【ステップ3】最終処理
    await step.run("save-to-db", async () => {
      console.log("[TS-Agent] 承認されました！本番データベースへ安全に書き込みます。");
    });

    return { status: "success" };
  }
);

// 3. Inngestの通信を受け付けるための最小限のHTTPサーバー
// （本番がLambdaなら、ここはinngest.serve()をハンドラーに渡すだけになります）
const handler = inngest.serve({ id: "anti-mastra-app", functions: [myAiWorkflow] });
const server = http.createServer(handler);
server.listen(3000, () => {
  console.log("🚀 AIバックエンド（TS）がポート3000で起動しました");
});
