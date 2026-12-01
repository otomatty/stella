---
sourceRefs: [SRC-claude-agent-skills-20261118, SRC-claude-agent-skills-availability-20261126, SRC-claude-code-skills-20261118, SRC-mcp-server-concepts-20261118, SRC-claude-docs-tool-use-20261031, SRC-claude-docs-tool-choice-20261031, SRC-mcp-tools-spec-20260728, SRC-claude-docs-tool-search-20261126]
---
## 知識問題

### Q1. 保健室の担当者は、毎月同じ書式で備品の点検報告を作ります。数値は別に運用している台帳の最新値が必要です。どう提供しますか？
<!-- kind: single; skills: claude-mcp; topic: t1-skill-or-mcp -->

- A. 書式は Skill にまとめ、台帳は MCP のツールで照会する
- B. 台帳の前月の写しを Skill に入れ、最新の台帳へは接続しない
- C. 報告の手順と台帳の接続手順を Skill に書き、接続用の秘密も同じフォルダーへ入れる

<details>
<summary>解答</summary>

**A** — 固定の書式と手順を Skill で再利用し、変わる数値を MCP で取得できます。台帳の認証情報は接続側で管理します。

</details>

### Q2. 公開されている市の案内を検索する機能が要ります。既存のウェブ検索で要件を満たし、アプリの担当者は検索システムの保守を減らしたいです。何を使いますか？
<!-- kind: single; skills: claude-tool-design; topic: t2-where-it-lives -->

- A. 検索用の関数を自分のアプリで実装し、クライアントツールとして公開する
- B. 同じ検索を提供する MCP サーバーを新たに実装して、アプリからつなぐ
- C. Anthropic 側で動くウェブ検索をサーバーツールとして指定する

<details>
<summary>解答</summary>

**C** — 既存のウェブ検索で要件が満たせるなら、サーバーツールとして指定するだけで、検索の実行と保守を任せられます。

</details>

### Q3. 自作ツールと MCP のツールを合わせると 20 個あります。依頼ごとに使うのは一部ですが、どの機能も残したいです。定義が使うコンテキストをどう減らしますか？
<!-- kind: single; skills: claude-tool-design; topic: t2-where-it-lives -->

- A. 選び方が伝わる説明まで短くして、全ツールの定義を毎回渡す
- B. ツール検索に対応する構成で、必要になった定義を後から読み込む
- C. 使う頻度が低い機能は一覧から外して、利用者が必要なときに管理者へ依頼する

<details>
<summary>解答</summary>

**B** — Claude が必要なツールを検索して定義を読み込める構成なら、使わない定義を毎回文脈へ入れずに済みます。

</details>
