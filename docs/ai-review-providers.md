# AI レビューのプロバイダーと切り替え

AI レビューは、問題ごとの書き方の条件 (`style`) から外れた提出を、妥当な別解か確認するときだけ呼ぶ (2026-12、#428 段階 14)。課題全体のルーブリックによる一次レビューは廃止した。接続先を変えても、入力上限、解答漏えいの検査、キューの回数制限は同じ処理を通す。

## ファイルの責務

`apps/api/src/lib/` の分担は次のとおり。

| ファイル | 責務 |
| --- | --- |
| `problem-style-review.ts` | 外れた条件・問題文・提出ファイルから入力を組み立て、構造化出力の判定 (`accept` / `fix`) を問題の結果に適用する |
| `ai-review-prompt.ts` | SDK に依存しないテキスト入力と行番号の組み立て・指示の版 |
| `ai-review-provider.ts` | 接続先・モデル・必要な鍵の検証、共通の完了型と通信エラー |
| `ai-review-anthropic.ts` | Anthropic の要求・キャッシュ形式への変換と通信 |
| `ai-review-openai.ts` | OpenAI Responses API の要求への変換と通信 |
| `ai-review-completion.ts` | アダプターの選択、正常終了・JSON の検証、再試行の可否 |
| `ai-review.ts` | 結果 (`ai_reviews`) の保存 |
| `ai-review-queue.ts` | リース、呼び出し回数 (60 秒に 20 回)、待ち時間、再試行 (最大 3 回) |

API 固有のフィールドはアダプターが付ける。共通の入力はキャッシュ位置の印だけを持ち、Anthropic の `cache_control` を OpenAI へ送らない。指示と教材の本文・順番は両方で共通にする。

## 設定

| 設定 | Anthropic | OpenAI |
| --- | --- | --- |
| `AI_REVIEW_PROVIDER` | `anthropic`（未設定時も同じ） | `openai` |
| `AI_REVIEW_MODEL` | 未設定なら `ANTHROPIC_MODEL` → 既存の既定モデル | 必須。Responses API の Structured Outputs に対応するモデル ID を指定 |
| Secret | `ANTHROPIC_API_KEY` | `OPENAI_API_KEY` |
| 通信先 | 既存の Cloudflare AI Gateway、または直接 | `https://api.openai.com/v1/responses` に直接 |

モデルは少数の提出で評価してから指定する。OpenAI の既定モデルは置かず、設定の省略で意図しないモデルを使わない。未知の接続先・モデル未指定・必要な鍵の欠落は「判定できない」とする。別の接続先への自動切り替えは行わない。

ローカルの設定先は `apps/api/.dev.vars`（例は `.dev.vars.example`）。本番は次の順で設定する。

1. クレジットの付与先の OpenAI API 組織でプロジェクトキーを作り、GitHub の Repository secret `OPENAI_API_KEY` に登録する。キーを Git やチャットへ貼り付けない。
2. `apps/api/wrangler.toml` の `[vars]` に `AI_REVIEW_PROVIDER = "openai"` と、評価した `AI_REVIEW_MODEL` を書く。
3. `main` へ push する。GitHub Actions が選んだ接続先の設定と鍵をリモート処理前に検査し、キーを Worker Secret に同期してからデプロイする。`/api/healthz` の `aiReviewConfigured` も選択した接続先で確かめる。

`OPENAI_API_KEY` は OpenAI を選んだ場合に必要で、既存の Anthropic 設定のデプロイでは任意。`ANTHROPIC_API_KEY` は育成メモなどにも使うため、デプロイの必須キーとして残す。AI レビュー以外の接続先はこの設定では変わらない。

### 本番の設定とキーの更新

2026-11-03 の切り替え設定は `openai` / `gpt-6.1-sol`。Saedgewell 組織の STELLA プロジェクトで、Responses API の Write 権限に限定した `stella-ai-review` キーを使う。現在のキーは **2026-12-03 に期限切れ**になるため、それまでに更新する。

1. API Platform の STELLA プロジェクトで、同じ権限の新しいキーを発行する。
2. GitHub `otomatty/stella` の Settings → Secrets and variables → Actions で `OPENAI_API_KEY` を更新する。CLI なら `gh secret set OPENAI_API_KEY --repo otomatty/stella` を使い、対話入力する。キーをコマンドの引数に書かない。
3. `main` の最新の成功した Deploy ワークフローを再実行する。Secret の更新だけでは稼働中の Worker へ反映されない。
4. デプロイと接続を確認してから、旧キーを失効させる。

## クレジットと失敗時の扱い

ChatGPT のサブスクリプションによる API クレジットは、対象の OpenAI API 組織へ請求する通常の API キーで使う。STELLA が ChatGPT のログイン情報を受け取ったり、特典の残高・付与周期を管理したりする仕組みは設けない。特典の有無にかかわらず同じ API を使い、請求と支出上限は OpenAI 側で管理する。利用資格・継続条件・期限は [OpenAI の公式案内](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) を確認する。

OpenAI は `store: false` と厳密な JSON Schema を指定する。これは API での応答保存を無効にする設定で、提供元のすべてのデータ保持を無くすという意味ではない。[Responses API の案内](https://developers.openai.com/api/docs/guides/migrate-to-responses) と [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) に従う。

1 回の出力上限は両方とも 16,000 トークン。SDK の自動再試行を切り、再試行は既存の待ち行列だけが行う。時間切れ・接続失敗・一時的な 429・5xx は待ち行列が再試行し、拒否・打ち切り・スキーマ違反・認証不備・残高不足（`insufficient_quota` / `credit_balance_exhausted`）や、3 回試しても判断できないときは「AI の確認なし」で済みにする (提出は止めない)。OpenAI のエラー本文は記録へ持ち込まない。

結果には接続先、実際のモデル、トークン数、指示としきい値の版を残す。migration `0069` より前の接続先は不明のまま残し、モデル名から推測して埋めない。
