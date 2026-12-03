---
title: 予備演習（8領域・32問）
sourceRefs: [SRC-claude-developer-guide-v11-20261118, SRC-claude-docs-ts-sdk-20261031, SRC-claude-api-messages-create-20261031, SRC-claude-docs-errors-long-requests-20261031, SRC-claude-docs-context-windows-20261031, SRC-claude-docs-thinking-20261031, SRC-claude-docs-prompt-caching-20261031, SRC-claude-docs-caching-structure-20261031, SRC-anthropic-effective-agents-20261031, SRC-claude-code-agent-loop-control-20261031, SRC-claude-docs-prompting-20261031, SRC-anthropic-context-engineering-20261031, SRC-claude-docs-handle-tool-calls-20261031, SRC-claude-docs-tool-choice-20261031, SRC-claude-docs-define-tools-20261031, SRC-claude-docs-jailbreaks-20261031, SRC-claude-code-sdk-secure-deployment-20261031, SRC-claude-docs-hallucinations-20261031, SRC-claude-code-settings-20261031, SRC-claude-code-memory-20261031, SRC-claude-code-hooks-guide-20261031, SRC-claude-docs-evals-20261031, SRC-claude-docs-eval-grading-20261031, SRC-claude-docs-tool-troubleshooting-20261031, SRC-claude-code-sdk-subagents-20261031, SRC-claude-docs-model-ids-20261031, SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-claude-docs-api-key-20261031, SRC-claude-docs-authentication-keys-20261126, SRC-claude-docs-workspaces-20261126, SRC-claude-docs-admin-api-keys-management-20261126, SRC-anthropic-writing-tools-20261031]
---
## 知識問題

### Q1. 【D2・アプリ統合】受付画面で 429 が続きます。SDK の自動再試行は有効です。ログを見ると、同じ送信ボタンの処理がエラーを待ってから messages.create をさらに 2 回呼んでいました。混雑時の呼び出しを抑える修正はどれですか？
<!-- kind: single; skills: claude-sdk-setup, claude-api-errors; exam: D2.4 -->

- A. SDK と画面の再試行をどちらも 1 回増やす
- B. SDK に回数の上限を渡し、使い切ったら画面で再度呼ばず、利用者に時間を置くよう案内する
- C. ボタンを押せなくして、バックグラウンドで同じ処理を成功まで続ける

<details>
<summary>解答</summary>

**B** — 二重に再試行すると、画面が create を呼ぶたびに SDK の再試行も始まります。ボタンを無効にするだけでは連打を防げても内部の呼び出しを制限できません。ログでは同じ操作からの create 回数を確かめます。(範囲: Applications and Integration。復習: 1-2-3・TypeScript SDK)

</details>

### Q2. 【D2・アプリ統合】max_tokens を 1024 にすると、入力と出力を合わせたトークン数が 1024 に収まります。
<!-- kind: boolean; skills: claude-messages-request; exam: D2.1 -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — max_tokens は出力の上限です。入力と出力を合わせた量は、コンテキストウィンドウに収めます。(範囲: Applications and Integration。復習: 2-1-3・1-1-2・Messages(API reference))

</details>

### Q3. 【D2・アプリ統合】画面には出さない、max_tokens のとても大きいリクエストを送ります。送り方として適切なものはどれですか？
<!-- kind: single; skills: claude-streaming, claude-batches; exam: D2.1 -->

- A. ストリーミングかバッチで送る
- B. 画面に出さないので、ストリーミングを使わずに 1 回で待つ
- C. max_tokens を小さくして、何度も送る

<details>
<summary>解答</summary>

**A** — 長く待つ通信は、途中のネットワークで切られることがあります。公式ドキュメントは、長いリクエストではストリーミングかバッチを使うよう案内しています。(範囲: Applications and Integration。復習: 2-4-1・Claude API errors の Long requests)

</details>

### Q4. 【D5・モデル選択と最適化】考える過程(thinking)のトークンは、max_tokens の上限に数えません。
<!-- kind: boolean; skills: claude-token-cost; exam: D5.1 -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 考える過程も出力に数えるので、考える量が増えると答えに回る分が減り、答えが途中で切れることがあります。(範囲: Model Selection and Optimization。復習: 8-4-2・Thinking)

</details>

### Q5. 【D5・モデル選択と最適化】同じ十分に長い手引きを 2 件のリクエストで使います。通常の入力を 1 とし、同じ部分の 5 分キャッシュ書き込みを 1.25、読み取りを 0.10 とします。2 件目は有効時間内です。通常の 2 より安くできる配置はどれですか？
<!-- kind: single; skills: claude-prompt-caching, claude-token-cost; exam: D5.3 -->

- A. 毎回違う問い合わせを手引きの前に置き、手引き末尾に区切りを置く
- B. 手引きだけをキャッシュに書き込み、問い合わせは翌日にまとめて送る
- C. 手引きを先頭に固定し、その末尾に区切りを置き、各問い合わせを後ろに足す

<details>
<summary>解答</summary>

**C** — 手引きを先頭に固定すると、同じ前半を再利用でき、ヒット時の手引き分は 1.25 + 0.10 = 1.35 です。問い合わせを前置きすると先頭から異なり、翌日に送ると書き込んだ内容が翌日まで保たれません。区切りと有効時間の両方が条件です。(範囲: Model Selection and Optimization。復習: 8-2-1・Prompt caching)

</details>

### Q6. 【D5・モデル選択と最適化】プロンプトキャッシュを使った応答で、入力のトークン数の合計を求める式として正しいものはどれですか？
<!-- kind: single; skills: claude-prompt-caching, claude-token-cost; exam: D5.3 -->

- A. input_tokens だけ
- B. input_tokens + cache_creation_input_tokens + cache_read_input_tokens
- C. cache_read_input_tokens だけ

<details>
<summary>解答</summary>

**B** — input_tokens は、最後のキャッシュの区切りより後ろの部分だけです。(範囲: Model Selection and Optimization。復習: 8-2-3・Prompt caching)

</details>

### Q7. 【D1・エージェントとワークフロー】同じコードを、観点の違う複数のプロンプトで同時に調べ、結果を突き合わせて見落としを減らしたいです。向く形はどれですか？
<!-- kind: single; skills: claude-workflows; exam: D1.1 -->

- A. プロンプトの連鎖
- B. 並列化
- C. ルーティング

<details>
<summary>解答</summary>

**B** — 互いに独立した処理は並べて同時に行います。同じ仕事を何度か行って結果を比べる形を、投票と呼びます。(範囲: Agents and Workflows。復習: 5-2-3・Building effective agents)

</details>

### Q8. 【D1・エージェントとワークフロー】用語集に従って翻訳を納品します。初稿 20 件のうち 6 件に訳語の不一致があり、担当者は該当箇所と正しい用語を指摘できます。納品前に同じ基準で修正をかける設計はどれですか？
<!-- kind: single; skills: claude-workflows; exam: D1.1 -->

- A. 別々に 3 件の訳を作り、共通する表現が最も多い訳を納品する
- B. 評価役が用語集と照合して箇所を返し、生成役が直す。所定回数で残った指摘は人に回す
- C. 初稿の長さで翻訳を振り分け、長いものだけ別のモデルで作り直す

<details>
<summary>解答</summary>

**B** — 修正に使える指摘が返り、同じ基準で直ったかを確かめられます。多数決では全案が同じ誤訳をする場合に気づけません。文章の長さも合否の根拠にはなりません。(範囲: Agents and Workflows。復習: 5-2-5・Building effective agents)

</details>

### Q9. 【D1・エージェントとワークフロー】Agent SDK のエージェントが、回数も費用も際限なく使わないように上限を決めます。設定として適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-agent-sdk; exam: D1.2 -->

- A. maxTurns で、ツールを使う往復の回数に上限を決める
- B. maxBudgetUsd で、見積もった費用に上限を決める
- C. system に「早めに終えて」と書くだけにする
- D. 上限に届いたら、ResultMessage の subtype で分かる

<details>
<summary>解答</summary>

**A, B, D** — 上限に届くと、subtype が error_max_turns や error_max_budget_usd の ResultMessage で止まります。指示だけでは上限になりません。(範囲: Agents and Workflows。復習: 5-3-1・How the agent loop works)

</details>

### Q10. 【D6・プロンプトとコンテキスト】「要約は 3 文で」とだけ書いたら、場面によって守られないことがありました。直し方として適切なものはどれですか？
<!-- kind: single; skills: claude-prompt-design; exam: D6.2 -->

- A. 「必ず」「絶対に」を大きな文字で何度も書く
- B. 「通知の画面に収めるため、要約は 3 文で」のように理由を添える
- C. 指示を消して、例だけを渡す

<details>
<summary>解答</summary>

**B** — 理由が分かると、Claude は書かれていない場面にも広げて当てはめます。(範囲: Prompt and Context Engineering。復習: 3-1-1・Prompting best practices)

</details>

### Q11. 【D6・プロンプトとコンテキスト】応答に箇条書きを使わせず、文章で書かせたいです。頼み方として適切なものはどれですか？
<!-- kind: single; skills: claude-prompt-design; exam: D6.2 -->

- A. 「箇条書きを使わないで」と禁止だけを書く
- B. 「段落がなめらかにつながる文章で書いて」と、してほしい形を書く
- C. 何も書かずに、出てきた箇条書きをアプリで消す

<details>
<summary>解答</summary>

**B** — 出力の書き方は、禁止ではなく、してほしいことで頼みます。(範囲: Prompt and Context Engineering。復習: 3-2-3・Prompting best practices)

</details>

### Q12. 【D6・プロンプトとコンテキスト】問い合わせの途中で返金規定が更新されました。履歴には前のバージョンを根拠にした下書きがあり、全文を毎回渡す余裕はありません。新しい規定に沿って回答を作り直す方法はどれですか？
<!-- kind: single; skills: claude-context-management; exam: D6.1 -->

- A. 確定した注文情報と未解決の問いを残し、適用日の合う新しいバージョンの該当条項と出典を取り直す
- B. 前のバージョンと新しいバージョンの要約を 1 本に混ぜ、日付や出典は削って短くする
- C. 注文情報をすべて削り、前のバージョンの下書きと新しいバージョンの全文だけを渡す

<details>
<summary>解答</summary>

**A** — 必要なのは今回の注文にどのバージョンを適用するかです。バージョンを混ぜて日付を消すと条項の由来が消えます。注文情報を消すと適用条件が分かりません。(範囲: Prompt and Context Engineering。復習: 5-6-1・Effective context engineering for AI agents)

</details>

### Q13. 【D8・ツールと MCP】1 回の応答に照会要求 x と y があり、y の結果が先に届きました。x は一時的な照会エラーです。会話を続ける次のリクエストをどう組み立てますか？
<!-- kind: single; skills: claude-tool-use; exam: D8.1 -->

- A. 先に届いた y を x の ID で返し、次のターンで残りを返す
- B. 元の応答を履歴に保ち、成功の結果に y、失敗の結果に x と is_error を付け、同じ user 発言に入れる
- C. 成功した y だけを返し、失敗した x の呼び出しを履歴から取り除く

<details>
<summary>解答</summary>

**B** — 結果の到着順で対応を決めると、別の注文を回答に使うことがあります。元の応答の ID ごとに結果をそろえ、失敗も 1 件として返せば、続きの判断ができます。(範囲: Tools and MCPs。復習: 4-1-2・Handle tool calls)

</details>

### Q14. 【D8・ツールと MCP】ツールを定義したまま、この 1 回だけはツールを使わせたくありません。tool_choice として適切なものはどれですか？
<!-- kind: single; skills: claude-tool-design; exam: D8.1 -->

- A. { type: "auto" }
- B. { type: "none" }
- C. { type: "any" }

<details>
<summary>解答</summary>

**B** — none はツールを使わせず、auto(既定)は使うかを Claude が決めます。any は必ず使わせる指定で、Claude Opus 5.5 などでは 400 のエラーになります。(範囲: Tools and MCPs。復習: 4-2-2・Define tools)

</details>

### Q15. 【D8・ツールと MCP】ツールの説明に書くこととして、適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-tool-design; exam: D8.1 -->

- A. そのツールが何をするか
- B. いつ使い、いつ使わないか
- C. 何を返すか
- D. ツールを作った人の名前

<details>
<summary>解答</summary>

**A, B, C** — 説明は、Claude がツールを選び、使い方を決める手がかりなので、詳しく書きます。(範囲: Tools and MCPs。復習: 4-2-1・Define tools)

</details>

### Q16. 【D7・安全性】ツールで取った外の文章を、`<document>` のタグで包んで渡しています。これだけでは足りない理由として適切なものはどれですか？
<!-- kind: single; skills: claude-safety; exam: D7.1 -->

- A. タグを使うと、トークンが増えるから
- B. 外の文章の中でタグを閉じれば、タグの外に抜け出せるから
- C. Claude はタグを読めないから

<details>
<summary>解答</summary>

**B** — 外の文章は JSON にして tool_result の中に入れ、指示ではなくデータとして渡します。(範囲: Security and Safety。復習: 9-1-1・Mitigate jailbreaks and prompt injections)

</details>

### Q17. 【D7・安全性】エージェントに外のサービスの API を呼ばせます。API キーの扱いとして適切なものはどれですか？
<!-- kind: single; skills: claude-safety; exam: D7.3 -->

- A. system に API キーを書いて、エージェントに使わせる
- B. エージェントの外側のプロキシで、リクエストに API キーを付け足す
- C. エージェントが読めるファイルに API キーを置く

<details>
<summary>解答</summary>

**B** — エージェントは秘密なしでリクエストを送り、守りの外にあるプロキシが秘密を足して転送します。プロキシで、送ってよい宛先だけを通すこともできます。(範囲: Security and Safety。復習: 9-2-2・Securely deploying AI agents)

</details>

### Q18. 【D7・安全性】返金規定を満たす注文です。返金処理には担当者の承認が必要ですが、承認記録の照会が停止しています。Claude は「承認済み」という正しい形式の JSON を返しました。復旧までの処理はどれですか？
<!-- kind: single; skills: claude-safety; exam: D7.2 -->

- A. 出力が JSON スキーマに合っていることを確認して返金する
- B. 返金を先に実行し、照会の復旧後に承認記録と突き合わせる
- C. 実行側で承認を確認できるまで返金を保留し、記録とともに担当者へ回す

<details>
<summary>解答</summary>

**C** — JSON の形が合っていても、承認した人の記録にはなりません。先に返金すると後の照合で未承認と分かった時点で、お金はすでに動いています。テストでは、照会が失敗したケースの返金関数の呼び出しが 0 回で、担当者に届くことを確かめます。(範囲: Security and Safety。復習: 9-1-3・Securely deploying AI agents)

</details>

### Q19. 【D3・Claude Code】同じプロジェクトなのに 1 人だけ Claude Code の言語設定が違います。プロジェクトの settings.json は全員同一です。その人の .claude/settings.local.json にだけ同じ項目の指定があります。より上位の指定はありません。共通設定に戻す最小の変更はどれですか？
<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

- A. チーム全員のユーザー設定に同じ言語を追加する
- B. その人の settings.local.json から当該項目だけを外し、共有設定を読み直す
- C. 共有設定の項目を書き直し、同じ値で再度コミットする

<details>
<summary>解答</summary>

**B** — 個人用のプロジェクト設定が、この単一の値を上書きしています。共有設定やユーザー設定に書き足しても上書き元は残ります。配列の設定は項目によって結合されるため、同じ判断をすべての設定には広げません。(範囲: Claude Code。復習: 6-1-4・Settings files and precedence)

</details>

### Q20. 【D3・Claude Code】CLAUDE.md の書き方として、適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-code-config; exam: D3.1 -->

- A. 「コードを整える」より「インデントは 2 文字の空白」のように、確かめられる形で書く
- B. 手順の長いものも、すべて 1 つの CLAUDE.md に書き足していく
- C. 短く保ち、見出しと箇条書きで整理する
- D. 食い違う指示がないか、ときどき見直す

<details>
<summary>解答</summary>

**A, C, D** — 手順の長いものや一部にしか関わらないものは、スキルやフォルダーごとの決まりに移します。(範囲: Claude Code。復習: 6-1-1・How Claude remembers your project)

</details>

### Q21. 【D3・Claude Code】PreToolUse のフックで、危ないコマンドを止め、止めた理由を Claude に伝えたいです。フックの終わり方として正しいものはどれですか？
<!-- kind: single; skills: claude-code-config; exam: D3.2 -->

- A. 終了コード 0 で終え、標準出力に理由を書く
- B. 終了コード 2 で終え、標準エラーに理由を書く
- C. 何も返さずに、そのまま終える

<details>
<summary>解答</summary>

**B** — 終了コード 2 で止まり、標準エラーの理由が Claude に伝わります。PreToolUse で 0 を返しても許可したことにはならず、ふつうの権限の確認に進みます。(範囲: Claude Code。復習: 6-2-3・Automate actions with hooks)

</details>

### Q22. 【D4・評価とデバッグ】要約の機能の成功の基準として、最も適切なものはどれですか？
<!-- kind: single; skills: claude-evals; exam: D4.1 -->

- A. よい要約を返すこと
- B. 評価のセットの 95% で、元の文章の重要な事実を 3 つすべて含むこと
- C. 利用者が気に入ること

<details>
<summary>解答</summary>

**B** — 成功の基準は、具体的で測れる形にします。(範囲: Eval, Testing, and Debugging。復習: 7-1-1・Define success criteria and build evaluations)

</details>

### Q23. 【D4・評価とデバッグ】返品窓口の評価は 100 件です。通常の 90 件は全問正解でしたが、人への引き継ぎが必要な残り 10 件は全件取り違えました。次のバージョンでこの問題が直ったかを判定する採点方法はどれですか？
<!-- kind: single; skills: claude-evals; exam: D4.1 -->

- A. 100 件の平均点だけで、改善前の平均を上回るか比べる
- B. 人に回した件数の合計が 10 件かどうかだけを数える
- C. 各ケースの期待する引き継ぎフラグと結果を照合し、引き継ぎが必要な群と通常の群の両方を比較する

<details>
<summary>解答</summary>

**C** — 1 件ずつ期待値と照合すれば、同じ 10 件でも別の注文を人に回した場合に気づけます。両群を分けると、通常件の成績が重大な見落としを隠すこともありません。(範囲: Eval, Testing, and Debugging。復習: 7-1-3・Define success criteria and build evaluations)

</details>

### Q24. 【D4・評価とデバッグ】似た 2 つのツールのうち、意図と違うほうを Claude が呼び続けます。最初に直すこととして適切なものはどれですか？
<!-- kind: single; skills: claude-evals, claude-tool-design; exam: D4.2 -->

- A. 2 つのツールの説明を、何をするかだけでなく、いつ使うかで書き分ける
- B. ツールを呼ぶ回数の上限を下げる
- C. max_tokens を大きくする

<details>
<summary>解答</summary>

**A** — 別のツールが呼ばれるのは、説明があいまいなことが多いからです。直したら、同じ評価のセットで誤用が減ったかを確かめます。(範囲: Eval, Testing, and Debugging。復習: 4-3-4・Troubleshooting tool use)

</details>

### Q25. 【D1・エージェントとワークフロー】4つの地域の競合調査を、指揮役のエージェントと4つのサブエージェントで行います。地域どうしの調査は互いに依存しません。設計として適切なものを2つ選んでください。
<!-- kind: multiple; skills: claude-workflows, claude-agent-sdk; exam: D1.1 -->

- A. 各サブエージェントには、担当地域・調べる観点・返す形式を明示して渡す
- B. 指揮役の会話履歴をすべて各サブエージェントに渡し、同じ文脈で調べさせる
- C. 各サブエージェントは調べた内容を要約して返し、指揮役が4つを突き合わせる
- D. 依存がないので、サブエージェント同士が途中経過を互いに送り合う

<details>
<summary>解答</summary>

**A, C** — サブエージェントは自分だけの文脈で動くので、必要な条件は依頼文に書いて渡します。結果を要約して返せば、指揮役の文脈が調査の生データで埋まりません。迷いやすいのは、指揮役の履歴をすべて渡す案です。文脈を分ける利点がなくなり、各担当に関係のない地域の情報まで入ります。前の議論の一部を知らないと進めない作業なら、その部分だけを依頼文に要約して入れます。(範囲: Agents and Workflows。復習: 5-3-2・Subagents in the SDK)

</details>

### Q26. 【D2・アプリ統合】問い合わせ対応アプリの system prompt を、コードの中の文字列に直接書いています。文言を変えたあと回答の質が落ちましたが、いつ、どの変更で落ちたかを追えません。今後の運用として適切なものを2つ選んでください。
<!-- kind: multiple; skills: claude-evals, claude-prompt-design; exam: D2.3 -->

- A. プロンプトをファイルにしてリポジトリで版を管理し、リクエストごとに使った版を記録する
- B. 変更のたびに同じ評価セットを回し、基準を下回る版は本番に出さない
- C. 本番のモデル指定は別名にして、常に最新のモデルで動かす
- D. 質が落ちたら、管理画面からプロンプトの文言を直接書き換えて様子を見る

<details>
<summary>解答</summary>

**A, B** — 版を記録しておけば、質が落ちた時点の変更までたどれます。評価を本番に出す前の関門にすれば、基準を下回った版が利用者に届きません。迷いやすいのは、別名で常に最新のモデルを使う案です。モデルの更新とプロンプトの変更が同時に起き、どちらが原因か切り分けられなくなります。比較や再現が要る環境では、完全なモデル ID で固定します。(範囲: Applications and Integration。復習: 7-2-2・6-8-1・Define success criteria and build evaluations)

</details>

### Q27. 【D3・Claude Code】同じ項目 model が、次の3つの設定ファイルに書かれています。管理された設定は無く、環境変数 ANTHROPIC_MODEL も設定していません。この端末で、起動時に --model を付けずに Claude Code を開くと、どのモデルが使われますか。
<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

```text
~/.claude/settings.json             "model": "モデルA"
.claude/settings.json(コミット済み)  "model": "モデルB"
.claude/settings.local.json         "model": "モデルC"
```

- A. モデルA。自分のユーザー設定が最も強く効く
- B. モデルB。コミット済みの共有設定が最も強く効く
- C. モデルC。このプロジェクトのローカル設定が最も強く効く
- D. 値が競合するので、どれも使わず既定のモデルになる

<details>
<summary>解答</summary>

**C** — 同じ項目は、管理された設定・コマンドライン・ローカル・プロジェクト・ユーザーの順に強く効きます。管理された設定と起動時の指定が無ければ、ローカル設定の値が選ばれます。迷いやすいのは、コミット済みの共有設定が勝つという考え方です。共有設定はチーム全員の既定ですが、各自のローカル設定で上書きできます。管理された設定に書かれた値なら、ローカル設定でも上書きできません。(範囲: Claude Code。復習: 6-1-4・6-8-1・Claude Code settings)

</details>

### Q28. 【D4・評価とデバッグ】回答の丁寧さを LLM の採点器で測る前に、人が判定したラベルと照らし合わせました。結果は次のとおりです。採点器を使う前に行うことを2つ選んでください。
<!-- kind: multiple; skills: claude-evals; exam: D4.1 -->

| 人の判定 | 採点器の判定 | 件数 |
| --- | --- | --- |
| 合格 | 合格 | 41 |
| 合格 | 不合格 | 3 |
| 不合格 | 合格 | 6 |
| 不合格 | 不合格 | 10 |

- A. 採点器が合格にした不合格の6件を読み、採点の基準文に欠けている条件を直す
- B. 全体の一致率が85%あるので、そのまま全件の採点に使う
- C. 基準を直したら、同じラベル付きの例でもう一度一致を確かめる
- D. 人の判定と食い違った9件は、人のラベルを採点器の判定に書き換える

<details>
<summary>解答</summary>

**A, C** — 一致は60件中51件で85%ですが、人が不合格にした16件のうち6件を合格にしています。見逃した例を読んで基準を直し、同じ例で一致を測り直してから使います。迷いやすいのは、一致率85%でそのまま使う案です。全体の数字は高く見えても、不合格を見逃す傾向が残ります。見逃しが少なく、測りたい失敗を拾えていると確かめられたなら、そのまま使えます。(範囲: Eval, Testing, and Debugging。復習: 7-1-4・Using the evaluation tool)

</details>

### Q29. 【D5・モデル選択と最適化】社内規程の Q&A で、system prompt の末尾に cache_control を付けました。リクエストは数秒おきに届き、system prompt は毎回同じです。usage は毎回次のとおりです。原因として最も考えられるものはどれですか。
<!-- kind: single; skills: claude-prompt-caching; exam: D5.3 -->

```json
{"input_tokens": 820, "cache_creation_input_tokens": 0, "cache_read_input_tokens": 0, "output_tokens": 210}
```

- A. キャッシュの保存期間が短く、数秒の間に期限が切れている
- B. ブレークポイントまでの長さが、キャッシュできる最小の長さに届いていない
- C. system prompt が毎回同じなので、キャッシュは不要と判断されている
- D. 出力トークンが多く、キャッシュの書き込みが打ち消されている

<details>
<summary>解答</summary>

**B** — 書き込みも読み込みも0なので、キャッシュは一度も作られていません。前置きがモデルごとの最小の長さより短いと、cache_control を付けてもエラーにならず、通常の入力として処理されます。迷いやすいのは、保存期間が切れているという考え方です。期限切れなら次のリクエストで書き込みが起きるので、cache_creation_input_tokens が毎回0にはなりません。書き込みが毎回起きて読み込みが0なら、期限切れや前置きの変化を疑います。(範囲: Model Selection and Optimization。復習: 8-2-3・Prompt caching)

</details>

### Q30. 【D6・プロンプトとコンテキスト】金額の抽出処理が、本番でまれに例外で止まります。thinking を有効にしています。コードは次のとおりです。最も適切な修正はどれですか。
<!-- kind: single; skills: claude-structured-output, claude-stop-reason; exam: D6.3 -->

```ts
const res = await client.messages.create({ /* 省略 */ });
const data = JSON.parse(res.content[0].text);
saveAmount(data.amount);
```

- A. stop_reason を確かめてから text のブロックを探して解析し、値も検証する
- B. JSON.parse を try で囲み、失敗したら成功するまで同じ依頼を送り直す
- C. 「必ず JSON だけを返す」と system prompt に太字で書き足す
- D. content の最後のブロックを使うように変え、ほかは変えない

<details>
<summary>解答</summary>

**A** — thinking を使うと、content の先頭が thinking のブロックになることがあります。上限で切れた応答や拒否もあるので、止まった理由を見てから text のブロックを探し、解析した値も検証します。迷いやすいのは、最後のブロックを使う案です。今回の例外は減りますが、上限で切れた JSON や拒否の文がそのまま解析に進みます。止まった理由と値の形を確かめる処理と組み合わせて、初めて安全になります。(範囲: Prompt and Context Engineering。復習: 2-1-4・3-2-2・Stop reasons)

</details>

### Q31. 【D7・安全性】スマートフォンのアプリから Claude を使う機能を出します。API キーの扱いとして適切なものを2つ選んでください。
<!-- kind: multiple; skills: claude-safety; exam: D7.3 -->

- A. アプリは自社のサーバーを呼び、サーバーが API キーで Claude を呼ぶ
- B. 本番と開発でワークスペースとキーを分け、定期的に入れ替えて利用状況を見張る
- C. キーを難読化してアプリに埋め込み、ストアの審査を通す
- D. 組織の管理用キーをサーバーに置き、すべての呼び出しに使う

<details>
<summary>解答</summary>

**A, B** — キーはサーバーに置き、利用者の端末に渡しません。環境ごとに分けて入れ替えれば、漏れたときの影響を狭く保てます。迷いやすいのは、難読化して埋め込む案です。手間は増えますが、アプリを解析すればキーを取り出せます。管理用のキーは組織の設定を変える権限を持つので、通常の呼び出しには使いません。(範囲: Security and Safety。復習: 9-2-1・9-2-3・9-2-4・API keys)

</details>

### Q32. 【D8・ツールと MCP】購入エージェントに create_order（注文を作り order_id を返す）と charge_payment（order_id を受け取って決済する）を持たせました。トレースは次のとおりです。最も適切な対策はどれですか。
<!-- kind: single; skills: claude-tool-design; exam: D8.1 -->

```text
turn 3 assistant: tool_use create_order    {"item": "A-12", "qty": 1}
                  tool_use charge_payment  {"order_id": "ORD-0001"}
turn 4 user:      tool_result create_order   → {"order_id": "ORD-7342"}
                  tool_result charge_payment → is_error: 注文 ORD-0001 は存在しません
```

- A. charge_payment の説明に order_id の出どころを書き、誤った ID には直し方を返す
- B. 決済のエラーは一時的とみなし、同じ引数のまま再試行させる
- C. 存在しない order_id は、直近に作られた注文の決済として扱うよう API を変える
- D. charge_payment を外し、決済は利用者が画面から行うことにする

<details>
<summary>解答</summary>

**A** — 決済に必要な order_id は、注文を作ったあとにしか分かりません。説明に出どころを書けば、作成の結果を待ってから呼ぶよう促せます。それでも順番は保証されないので、アプリの側で注文の作成を待ち、決済の order_id がその結果と一致するかを確かめます。一致しない ID には、何が違い、どう直すかを返します。そうすれば、モデルは正しい ID で呼び直せます。迷いやすいのは、直近の注文の決済として扱う案です。エラーは消えますが、別の注文や別の利用者に決済する危険を API に持ち込みます。決済をアプリから外す案も、ツールの使い方を直せば済む問題に対して機能を失います。(範囲: Tools and MCP。復習: 4-2-1・4-3-2・Handle tool calls)

</details>
