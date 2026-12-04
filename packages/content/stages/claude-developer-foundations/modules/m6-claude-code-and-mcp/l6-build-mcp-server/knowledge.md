---
sourceRefs: [SRC-mcp-architecture-20261126, SRC-mcp-server-concepts-20261118, SRC-mcp-tools-spec-20260728, SRC-mcp-resources-spec-20260728, SRC-mcp-prompts-20261126, SRC-claude-code-mcp-20261126, SRC-mcp-stdio-20261126, SRC-mcp-streamable-http-20261126, SRC-claude-code-sdk-mcp-20261031, SRC-claude-docs-mcp-connector-usage-20261031, SRC-mcp-authorization-20261126, SRC-claude-sdk-mcp-oauth-20261126]
---
## 知識問題

### Q1. 工房の予約アプリは、Claude に空き枠を検索させます。利用規則は、利用者が規則の欄を開いたときにアプリが表示します。サーバーでどう提供しますか？
<!-- kind: single; skills: claude-mcp; topic: t1-three-primitives -->

- A. 空き枠検索と利用規則をツールにして、両方ともモデルに呼ばせる
- B. 空き枠検索をツール、利用規則を URI で読めるリソースにする
- C. 空き枠検索をリソース、利用規則をプロンプトにして、利用者に選ばせる

<details>
<summary>解答</summary>

**B** — モデルが必要に応じて検索し、アプリが画面を開く動作に合わせて規則を読みます。

</details>

### Q2. 受付の人が定型の予約案内を作るときだけ、Claude Code でひな形を選びたいです。工房の MCP サーバーに何を足しますか？
<!-- kind: single; skills: claude-mcp; topic: t1-three-primitives -->

- A. 案内文のひな形をリソースにし、アプリが毎回最初に読む
- B. 案内文を作るツールを足し、いつ呼ぶかをモデルに任せる
- C. 案内文のひな形をプロンプトとして公開し、受付の人がスラッシュコマンドで開く

<details>
<summary>解答</summary>

**C** — 利用者が決まった作業を始めるためのひな形は、プロンプトとして出せます。

</details>

### Q3. 予約検索に営業時間外の時刻が渡りました。別のテストでは、実装していないメソッド名が届きました。サーバーは何を返しますか？
<!-- kind: single; skills: claude-mcp; topic: t1-three-primitives -->

- A. 時刻違いは isError を付けたツール結果、未実装のメソッドは JSON-RPC のエラー
- B. どちらも JSON-RPC のエラーにし、修正はアプリのログを見て行う
- C. どちらも isError を付けたツール結果にし、次の入力をモデルに直させる

<details>
<summary>解答</summary>

**A** — 時刻違いはツールまで届いた失敗です。モデルに営業時間を伝えれば入力を直せます。未実装のメソッドはプロトコルのエラーです。

</details>

### Q4. stdio サーバーに起動ログを足したら、クライアントが最初の行を読み取れず止まりました。どこを直しますか？
<!-- kind: single; skills: claude-mcp; topic: t2-choose-transport -->

- A. 起動が終わるまでクライアントの待ち時間を延ばす
- B. 起動ログを標準エラーへ移し、標準出力を MCP のメッセージ専用にする
- C. 標準出力で、起動ログとメッセージの間に空行を足す

<details>
<summary>解答</summary>

**B** — stdio の標準出力は改行で区切った MCP のメッセージの経路です。ログを別の経路へ移します。

</details>

### Q5. 書店は、配送締切を照会する機能を開発端末から注文サポートにも広げています。手元の試験では、照会プログラムを子プロセスとして起動して正常に動きました。注文サポートは Messages API の MCP コネクターを使い、使用できる接続先は下の記録のとおりです。検索の実行コードを複製せず、注文サポートの接続要件を満たす配備はどれですか？
<!-- kind: single; skills: claude-mcp; topic: t2-choose-transport; exam: D8.2 -->

```text
手元の試験: stdio の子プロセスから配送締切を取得済み
開発端末の HTTP 試験用 URL: http://localhost:3000/mcp
API から到達できる公開先: https://shipping.example.com/mcp
注文サポートの接続方式: Messages API の MCP コネクター
```

- A. 子プロセスを各窓口に配り、起動するコマンドをコネクターの接続先に指定する
- B. 照会処理を公開先で Streamable HTTP の MCP として動かし、その URL を登録する
- C. 手元の HTTP 試験用サーバーを起動したまま、その URL をコネクターに登録する
- D. 照会処理を窓口ごとのクライアントツールへ移し、各アプリから関数を実行する

<details>
<summary>解答</summary>

**B** — コネクターは開発端末の stdio には接続できず、API から到達可能な HTTP の接続先が必要です。既存の照会処理を Streamable HTTP の入口から使えるようにすれば、窓口ごとに実行コードを持たずに公開先を利用できます。

- 「起動するコマンドをコネクターの接続先に指定する」: ローカルのクライアントが stdio を使うなら、子プロセスを起動して接続できます。Messages API のコネクターは端末のコマンドを起動しません。
- 「手元の HTTP 試験用サーバーを起動したまま」: 開発端末から HTTP の応答を確認する用途には使えます。API からその端末の `localhost` には届きません。
- 「窓口ごとのクライアントツールへ移し」: アプリ内に持った関数を実行する構成なら照会はできます。コネクターで共通の処理を使う条件を外れ、実行コードも窓口ごとに持つことになります。

D8.2 MCPサーバーの開発と統合 ／ 復習: 6-6-2「つなぎ方を選ぶ」

</details>

### Q6. 書店の運用チームは、返品状況を照会する MCP サーバーの認可を確認しています。注文管理と返品照会は同じ認可基盤を使います。試験では、発行元と期限の検査を通った二つのリクエストが返品サーバーに届きました。下の記録を基に、あて先の違いをどのように扱いますか？
<!-- kind: single; skills: claude-mcp; topic: t3-protect-remote-server; exam: D8.2 -->

```text
受け口: https://returns.example.com/mcp
受付アプリの Authorization: Bearer トークン / audience=https://orders.example.com
返品アプリの Authorization: Bearer トークン / audience=https://returns.example.com/mcp
両方のトークン: 発行元と有効期限は検査済み
```

- A. 両方とも認め、受付アプリには読み取り用ツールだけを公開する
- B. 受付アプリだけを認め、返品アプリには注文管理用のトークンを求める
- C. 受付アプリは拒否し、返品アプリだけをあて先の検査で通す
- D. 両方を止め、あて先の違いを扱えるよう別々の発行元に切り替える

<details>
<summary>解答</summary>

**C** — 発行元と期限を確認したあと、トークンが受け口自身に発行されたものかを検査します。`audience` が返品サーバーを指すのは返品アプリのトークンだけです。

- 「読み取り用ツールだけを公開する」: 利用可能な操作を絞ることは、あて先の検査を通った利用者の権限管理に役立ちます。操作を絞っても注文管理向けトークンのあて先は変わりません。
- 「注文管理用のトークンを求める」: 前段の業務アプリが使うトークンにそろえると、認証情報を一種類にできそうです。今回アクセスする先は注文管理ではなく返品サーバーです。
- 「別々の発行元に切り替える」: 発行元を分けると、どちらの基盤が発行したかでも区別できます。今あるトークンはあて先で区別できるので、返品アプリまで止める必要はありません。

D8.2 MCPサーバーの開発と統合 ／ 復習: 6-6-3「離れたサーバーを守る」

</details>
