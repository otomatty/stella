---
sourceRefs: [SRC-claude-code-model-config-20261126, SRC-claude-docs-model-ids-20261031, SRC-claude-code-github-actions-20261126, SRC-claude-code-headless-unattended-20261126, SRC-claude-code-settings-20261031]
---
## 知識問題

### Q1. CI は設定の model に opus を書いています。同じ評価のセットで、今週はプロンプトの変更だけを比べたいです。モデルはどう指定しますか？
<!-- kind: single; skills: claude-code-config; topic: t1-pin-model -->

- A. 毎回 `opus` のまま実行し、評価の件数を増やす
- B. 手元で選べる最新のモデルを使い、CI の実行結果に `opus` と記録する
- C. 前回使った完全なモデル ID を `--model` に渡す

<details>
<summary>解答</summary>

**C** — 別名の指す先は変わることがあります。前回実際に使った ID を渡し、比べるモデルのバージョンをそろえます。

</details>

### Q2. CI で model の設定と ANTHROPIC_MODEL の指定が残っています。ワークフローが渡す --model には、これらと異なる固定 ID を書きました。対話なしの起動時にどの指定が選ばれますか？
<!-- kind: single; skills: claude-code-config; topic: t1-pin-model -->

- A. ワークフローが渡した `--model` の指定
- B. 環境変数 `ANTHROPIC_MODEL` の指定
- C. リポジトリの設定ファイルの `model` の指定

<details>
<summary>解答</summary>

**A** — 起動時の引数は、環境変数や設定ファイルより優先されます。設定ファイルの値だけを見て実行結果を記録すると、使ったモデルを取り違えます。

</details>

### Q3. 確認済みのリポジトリのバージョンで、夜間に在庫レポートを読み取って要約します。呼びかけを待たずに実行し、確認が必要な操作の許可は読み取りに絞りたいです。何を指定しますか？
<!-- kind: single; skills: claude-code-config; topic: t2-ci-secrets -->

- A. シークレットを参照し、`prompt` を省いて `claude_args` で読み取りを許可する
- B. シークレットを参照し、`prompt` と `dontAsk` を指定して `Read` を事前に許可する
- C. シークレットを参照し、`prompt` に「編集しない」と書いて権限確認を省く

<details>
<summary>解答</summary>

**B** — `prompt` を渡すと呼びかけを待ちません。API キーはシークレットから渡し、`dontAsk` と作業に要る許可を組み合わせます。

</details>

### Q4. 倉庫データを読む MCP サーバーを手元だけに登録しています。確認済みのバージョンを使う CI では、そのツールが見つかりません。どの対応を選びますか？
<!-- kind: single; skills: claude-code-config; topic: t2-ci-secrets -->

- A. CI の `prompt` にツールの名前を追記して同じジョブを実行する
- B. ツールを追加で許可する引数を書き、接続の設定は手元だけに置く
- C. 接続の設定を `.mcp.json` で共有し、必要な認証情報を CI に渡す

<details>
<summary>解答</summary>

**C** — 手元だけの MCP の登録は CI に届きません。接続の設定を取得したリポジトリから読み込めるようにし、認証情報は CI で用意します。

</details>
