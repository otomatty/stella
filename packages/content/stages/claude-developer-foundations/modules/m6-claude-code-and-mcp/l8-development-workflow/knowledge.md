---
sourceRefs: [SRC-claude-code-model-config-20261126, SRC-claude-docs-model-ids-20261031, SRC-claude-code-github-actions-20261126, SRC-claude-code-headless-unattended-20261126, SRC-claude-code-settings-20261031, SRC-claude-code-permission-modes-20261126, SRC-claude-code-permission-rules-20261031]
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

### Q3. 書店の運用チームは、毎晩の CI で返品の要約を引き継ぎファイルに保存します。試行では、確認済みのリポジトリの作業ディレクトリから返品記録を読めましたが、ファイルへの書き出しは拒否されました。認証は機能しており、実行中に承認する人はいません。今の権限モードを保ち、指定された出力先にだけ書き込めるようにする変更はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t2-ci-secrets; exam: D2.3 -->

```text
uses: anthropics/claude-code-action@v1
with.anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
with.prompt: reports/returns.md を要約し、handoff/returns.md に書き出す
with.claude_args: "--permission-mode dontAsk"
試行: reports/returns.md の読み取りは成功、handoff/returns.md への書き込みは承認が必要なため拒否
```

- A. `claude_args` に `--allowedTools "Edit(handoff/**)"` を足す
- B. `claude_args` に `--allowedTools "Edit(./handoff/returns.md)"` を足す
- C. 権限はそのままで、`prompt` に書き出しは承認済みと明記する
- D. 権限はそのままで、`prompt` を変更し、要約は応答本文にだけ返す

<details>
<summary>解答</summary>

**B** — 記録はすでに読めており、`dontAsk` で拒否されたのは承認が必要な書き込みです。`Edit(./handoff/returns.md)` を許可すると、ファイルを書き出す操作を指定の1ファイルに絞って事前に承認できます。

- 「`--allowedTools "Edit(handoff/**)"` を足す」: 引き継ぎ用のディレクトリに書き出せるようにする設定です。指定の1ファイル以外も許可するため、必要な範囲を超えます。
- 「書き出しは承認済みと明記する」: プロンプトで意図を強調することはできます。権限ルールは変わらず、`dontAsk` では今回の書き出しが拒否されます。
- 「要約は応答本文にだけ返す」: ファイルを変更せずに要約を読めます。引き継ぎに必要なファイルが作られません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-8-2「CI で動かす」

</details>

### Q4. 書店の配送チームは、締切の一覧を作る CI ジョブから倉庫の MCP ツールを呼び出そうとしています。開発端末では接続と読み取りを確認済みです。CI では同じツールを許可した状態で起動していますが、ツールの一覧に表示されません。認証情報を Git に保存せず、下の記録にある差を埋めて CI から接続する対応はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t2-ci-secrets; exam: D2.3 -->

```text
ツール名: get_dispatch_cutoff
開発端末: 倉庫 MCP を個人の設定に登録、接続用の認証情報あり
CI が取得する確認済みのリポジトリ: .mcp.json なし
CI: ツールの許可あり、倉庫 MCP の認証情報なし
```

- A. `.mcp.json` で接続先を共有し、倉庫の認証情報は CI のシークレットから渡す
- B. CI の `prompt` にツールの用途と名前を加え、個人の登録はそのままにする
- C. 接続先と倉庫の認証情報を両方 `.mcp.json` に書き、同じファイルを共有する
- D. CI に倉庫の認証情報だけを渡してツールを再度許可し、接続先は個人の設定に残す

<details>
<summary>解答</summary>

**A** — ツールの許可はサーバーの接続設定を作らないため、CI にも共有の `.mcp.json` で接続先を届けます。認証情報はリポジトリに保存せず、CI のシークレットから実行時に渡します。

- 「`prompt` にツールの用途と名前を加え」: ツールが使える状態なら、用途の説明はどれを選ぶかの手がかりになります。CI には接続先が登録されていないため、依頼文を変えても一覧には出ません。
- 「接続先と倉庫の認証情報を両方 `.mcp.json` に書き」: 必要な値を一つのファイルから用意できる構成です。秘密を Git に含めるとリポジトリを取得できる人にも渡るため、CI のシークレットで扱います。
- 「倉庫の認証情報だけを渡してツールを再度許可し」: 認証の準備は接続に必要です。どのサーバーに接続するかが CI に届かないため、許可を重ねてもツールは見つかりません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-8-2「CI で動かす」

</details>
