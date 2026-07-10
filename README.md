# Anti-Mastra Durable AI Agent Infrastructure

Mastraなどのインメモリ型フレームワークの「途中で落ちたらタスクが消える」弱点を克服し、本番運用耐えうる堅牢な AI エージェントシステムを構築するためのバックエンド環境（TypeScript × Docker × Inngest v3）です。

GitHub Codespaces などのクラウド開発環境およびローカルの Docker 空間を汚さずに、完全に分離して Durable Execution（耐久実行）を検証できます。

## 🛠️ クイックスタート

### 1. リポジトリの準備
以下の3つのファイルがプロジェクトルートに存在することを確認してください。
- `docker-compose.yml`
- `package.json`
- `index.ts`

### 2. 環境の起動
Codespacesのターミナル（またはローカル環境）で以下のコマンドを実行します。古いキャッシュを完全に破棄して起動します。

```bash
docker compose down -v && docker compose up
```

### 3. ポートのパブリック化 (※GitHub Codespaces環境のみ必須)
Codespaces の **「Ports（ポート）」タブ** を開き、以下のポートの「Port Visibility（公開範囲）」を `Private` から **`Public`** に変更してください。
- **`8288`** (Inngest Development Server 用)
- **`3000`** (AI バックエンドアプリ用)

### 4. 管理画面へのアクセス
ポート転送された **`8288` 番ポートのパブリックURL** にブラウザでアクセスします。
画面に **`✓ Connected`** と表示され、`my-bulletproof-agent` が登録されていれば開通成功です。

---

## 📊 コンテナログの監視
バックエンドの挙動およびAIの思考プロセスをリアルタイムで追跡するには、別ターミナルを開いて以下のコマンドを実行します。

```bash
docker compose logs -f app
```
