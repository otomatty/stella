---
sourceRefs: [SRC-claude-docs-mcp-connector-20261031, SRC-claude-code-sdk-mcp-20261031, SRC-mcp-server-concepts-20261118, SRC-claude-docs-tool-use-20261031, SRC-claude-docs-mcp-connector-usage-20261031, SRC-claude-developer-guide-v11-20261118, SRC-claude-agent-skills-20261118]
---
## 知識問題

### Q1. npx のコマンドで手元に起動する MCP サーバーのツールを、自作のエージェントに使わせたいです。つなぎ方として適切なものはどれですか？
<!-- kind: single; skills: claude-mcp; topic: t4-connector-or-sdk -->

- A. Messages API の MCP コネクターの mcp_servers に、起動のコマンドを書く
- B. Agent SDK の mcpServers に stdio のサーバーとして書き、使うツールを allowedTools で許可する
- C. サーバーのツールの説明を、system にそのまま貼る

<details>
<summary>解答</summary>

**B** — コマンドで起動するサーバーは stdio のサーバーです。MCP コネクターは HTTP で公開されたサーバーにしかつなげません。

</details>

### Q2. MCP コネクターの説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: claude-mcp; topic: t2-mcp-connector -->

- A. MCP の仕様の機能のうち、使えるのはツールの呼び出しだけである
- B. HTTP で公開された MCP サーバーにつなげる
- C. 手元の stdio のサーバーにも、直接つなげる
- D. 使う前に、自分で MCP クライアントを作る必要がある

<details>
<summary>解答</summary>

**A, B** — MCP コネクターを使えば、自分で MCP クライアントを作らずに、Messages API から公開されたサーバーのツールを使えます。

</details>

### Q3. MCP の説明として正しいものはどれですか？
<!-- kind: single; skills: claude-mcp; topic: t1-what-is-mcp -->

- A. AI アプリにツールやデータをつなぐ規格
- B. Claude の新しいモデルの名前
- C. プロンプトキャッシュの設定

<details>
<summary>解答</summary>

**A** — ツールやデータを提供する側を MCP サーバーと呼びます。

</details>

### Q4. Messages API から MCP コネクターで MCP サーバーのツールを使うとき、リクエストに書くものをすべて選んでください。
<!-- kind: multiple; skills: claude-mcp; topic: t2-mcp-connector -->

- A. mcp_servers に、つなぐ先の URL と名前
- B. tools に、type が mcp_toolset のツール
- C. MCP サーバーとやり取りする自作の MCP クライアント

<details>
<summary>解答</summary>

**A, B** — MCP コネクターを使えば、自分で MCP クライアントを作る必要はありません。

</details>

### Q5. 手元のプロセス(stdio)で動く MCP サーバーを、MCP コネクターで Messages API から直接使えます。
<!-- kind: boolean; skills: claude-mcp; topic: t4-connector-or-sdk -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — MCP コネクターでつなげるのは、HTTP で公開された MCP サーバーだけです。手元のプロセスのサーバーは、Agent SDK の stdio のつなぎ方で使えます。

</details>

### Q6. Agent SDK で、mcpServers のキーを github にした MCP サーバーの list_issues ツールの名前はどれですか？
<!-- kind: single; skills: claude-mcp; topic: t3-sdk-mcp -->

- A. mcp__github__list_issues
- B. github.list_issues
- C. list_issues

<details>
<summary>解答</summary>

**A** — MCP のツールは mcp__サーバー名__ツール名 と呼び、この名前を allowedTools に書いて許可します。

</details>

### Q7. Agent SDK で MCP サーバーのツールを使えるようにする方法として適切なものはどれですか？
<!-- kind: single; skills: claude-mcp; topic: t3-sdk-mcp -->

- A. allowedTools に、要るサーバーのツールだけを書く
- B. permissionMode を bypassPermissions にする
- C. 何もしなくても使える

<details>
<summary>解答</summary>

**A** — MCP のツールは許可するまで使えません。B はほかの安全のための確認まで外れます。

</details>

### Q8. 勤怠のリモート MCP サーバーに `get_shift` と `edit_shift` があります。Web アプリは検索専用で、サーバーに増えたツールも審査してから使います。Messages API の `mcp_toolset` はどう設定しますか？
<!-- kind: single; skills: claude-mcp; topic: t2-mcp-connector -->

- A. `edit_shift` だけを無効にする
- B. 既定を無効にして `get_shift` だけを有効にする
- C. 両方を有効にし、問い合わせに「検索だけ」と付ける
- D. Agent SDK の `allowedTools` を Messages API のリクエストに付ける

<details>
<summary>解答</summary>

**B** — 明日増えたツールは既定の無効を引き継ぎます。編集だけを禁止すると、新しく増えたツールは使えてしまいます。プロンプトでは許可範囲を変更できません。allowedTools は Agent SDK の設定です。

</details>

### Q9. 書店のチームは、取り置き期限を答える機能に MCP コネクターを追加しました。アプリの既存処理は、クライアントツールの要求を受け取ると自分で照会を実行します。新しい応答を使った試験で同じ照会が二重に記録されたため、Messages API が返したブロックを調べました。この応答について、照会を一度に保つ処理はどれですか？
<!-- kind: single; skills: claude-mcp; topic: t2-mcp-connector; exam: D8.2 -->

```text
content[0]: type=mcp_tool_use, id=mcptoolu_pickup_17, name=get_pickup_deadline
content[1]: type=mcp_tool_result, tool_use_id=mcptoolu_pickup_17, is_error=false
content[2]: type=text, text="取り置き期限は金曜日です。"
```

- A. 同じ期限をアプリから照会し、値が一致した場合だけ回答を表示する
- B. 結果のブロックを user の `tool_result` に変換し、API に送り返す
- C. 照会の二重記録を集計時に一つにまとめ、既存の実行処理はそのまま使う
- D. 実行済みの呼び出しとして結果を記録し、追加の照会をせずに回答を表示する

<details>
<summary>解答</summary>

**D** — `tool_use_id` が使用ブロックの `id` と一致しており、コネクターはその照会の結果をすでに受け取っています。アプリは結果と回答を利用でき、クライアントツール向けの実行や `tool_result` の返送は必要ありません。

- 「値が一致した場合だけ回答を表示する」: 別の照会で回答を照合する手順は、検証環境では役立つことがあります。利用者への回答のたびに行うと、同じ照会が二度実行されます。
- 「user の `tool_result` に変換し」: アプリが実行したクライアントツールの結果ならこの形式で返します。この応答ではコネクターが結果を受け渡し済みで、返送を待っていません。
- 「二重記録を集計時に一つにまとめ」: 集計画面には照会を一件と表示できます。実際に行った二度目の照会は取り消せません。

D8.2 MCPサーバーの開発と統合 ／ 復習: 6-5-2「API から MCP を使う」

</details>

### Q10. 書店の開発チームは、棚の冊数を照会する Agent SDK のアプリを作っています。本店と支店は同じ名前の照会ツールを提供していますが、このアプリで承認されたのは支店の冊数の照会だけです。両サーバーの接続を確認した試行では、以前の本店向けの設定が残っていました。接続を保ち、支店の冊数照会だけを許可する変更はどれですか？
<!-- kind: single; skills: claude-mcp; topic: t3-sdk-mcp; exam: D8.2 -->

```text
mcpServers のキー: main_stock, branch_stock
両サーバーのツール: get_count, update_count
現在の allowedTools: ["mcp__main_stock__get_count"]
```

- A. `allowedTools` を `["mcp__branch_stock__get_count"]` に差し替える
- B. `allowedTools` を `["mcp__branch_stock__*"]` に差し替える
- C. `allowedTools` に `"mcp__branch_stock__get_count"` を追加する
- D. `allowedTools` を保ち、作業指示に「支店の冊数を照会する」と明記する

<details>
<summary>解答</summary>

**A** — MCP ツールの許可名は `mcp__サーバー名__ツール名` なので、接続のキーが `branch_stock` である支店の `get_count` を指定します。今の許可を差し替えれば、二つの接続を残したまま、支店の照会だけを許可できます。

- 「`["mcp__branch_stock__*"]` に差し替える」: 支店のツールにまとめて切り替えられます。ワイルドカードは支店の `update_count` にも一致するため、照会だけという条件を超えます。
- 「`"mcp__branch_stock__get_count"` を追加する」: 支店の照会を使えるようにできます。本店の `get_count` の許可も残ります。
- 「`allowedTools` を保ち」: 対象の支店を指示で伝えられます。許可の設定は本店向けのままで、支店の照会を使えるようになりません。

D8.2 MCPサーバーの開発と統合 ／ 復習: 6-5-3「SDK から MCP を使う」

</details>
