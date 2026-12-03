---
durationMinutes: 120
title: 模擬試験（70問・120分）
sourceRefs: [SRC-anthropic-context-engineering-20261031, SRC-anthropic-effective-agents-20261031, SRC-anthropic-effective-agents-defs-20261031, SRC-anthropic-writing-tools-20261031, SRC-claude-code-agent-loop-control-20261031, SRC-claude-code-headless-20261118, SRC-claude-code-hooks-guide-20261031, SRC-claude-code-memory-20261031, SRC-claude-code-memory-load-20261126, SRC-claude-code-permission-modes-20261126, SRC-claude-code-plugin-dependencies-20261126, SRC-claude-code-plugins-20261118, SRC-claude-code-sdk-hosting-20261126, SRC-claude-code-sdk-mcp-20261031, SRC-claude-code-sdk-permission-rules-20261031, SRC-claude-code-sdk-permissions-20261031, SRC-claude-code-sdk-sessions-20261031, SRC-claude-code-sdk-subagents-20261031, SRC-claude-code-sdk-subagents-create-20261031, SRC-claude-code-settings-20261031, SRC-claude-code-skill-config-20261126, SRC-claude-code-skills-20261118, SRC-claude-developer-guide-v11-20261118, SRC-claude-docs-api-key-20261031, SRC-claude-docs-batch-20261031, SRC-claude-docs-batch-usage-20261031, SRC-claude-docs-caching-structure-20261031, SRC-claude-docs-choosing-model-20261031, SRC-claude-docs-choosing-start-20261031, SRC-claude-docs-compaction-20261031, SRC-claude-docs-context-overflow-20261031, SRC-claude-docs-context-windows-20261031, SRC-claude-docs-cost-intelligence-20261031, SRC-claude-docs-effort-20261031, SRC-claude-docs-effort-set-20261031, SRC-claude-docs-errors-20261031, SRC-claude-docs-eval-grading-20261031, SRC-claude-docs-evals-20261031, SRC-claude-docs-files-20261031, SRC-claude-docs-hallucination-advanced-20261031, SRC-claude-docs-hallucinations-20261031, SRC-claude-docs-handle-tool-calls-20261031, SRC-claude-docs-jailbreaks-20261031, SRC-claude-docs-latency-20261031, SRC-claude-docs-mcp-connector-20261031, SRC-claude-docs-mcp-connector-usage-20261031, SRC-claude-docs-messages-20261031, SRC-claude-docs-messages-system-20261031, SRC-claude-docs-model-ids-20261031, SRC-claude-docs-pdf-20261031, SRC-claude-docs-prompt-caching-20261031, SRC-claude-docs-prompting-20261031, SRC-claude-docs-rate-limits-20261031, SRC-claude-docs-refusals-20261031, SRC-claude-docs-server-tools-20261126, SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-streaming-20261031, SRC-claude-docs-streaming-deltas-20261031, SRC-claude-docs-strict-tool-use-20261031, SRC-claude-docs-structured-outputs-20261031, SRC-claude-docs-thinking-20261031, SRC-claude-docs-token-counting-20261031, SRC-claude-docs-tool-errors-20261031, SRC-claude-docs-tool-use-20261031, SRC-claude-docs-tool-use-when-20261031, SRC-claude-docs-ts-sdk-20261031, SRC-claude-docs-vision-20261031, SRC-claude-managed-agents-20261118, SRC-claude-sdk-hook-callbacks-20261126, SRC-claude-sdk-hook-failure-20261126, SRC-claude-sdk-hooks-20261118]
---
## 知識問題

### Q1. 問い合わせ窓口で通常の Messages API を使っています。「先ほどの青い方を 2 個に」という依頼が届きました。サーバーには前の質問と、青・白の候補を出した応答が残っています。次のリクエストをどう作りますか。
<!-- kind: single; skills: claude-messages-request; exam: D2.1 -->

- A. 前の応答の id と今回の依頼だけを messages に入れる
- B. 直前の会話往復に今回の依頼を足す
- C. 今回の依頼を 2 回並べ、直近の候補を補ってもらう
- D. 直前の user の質問と今回の変更を送り、候補の色はアプリで保存した assistant の応答から省く

<details>
<summary>解答</summary>

**B** — 「青い方」は前の応答にある候補を指します。この呼び出し方ではサーバー側で履歴を組み直す必要があります。応答の id だけでは候補の中身が届きません。（範囲 D2 Applications and Integration。復習 2-1-1・Using the Messages API）

</details>

### Q2. 受付票の分類候補を 100 件で比較しました。採用条件は正解が 96 件以上、95% の応答が 2 秒以内です。条件を満たす中で最も安い案を選んでください。
<!-- kind: single; skills: claude-model-selection; exam: D5.2 -->

- A. 小型モデルだけで処理する（正解 93 件・1.0 秒・費用 4）
- B. 全件を大型モデルで処理する（正解 99 件・3.1 秒・費用 14）
- C. 小型＋難例振り分け（正解 97 件・1.8 秒・費用 7）
- D. 参照データを増やして小型モデルだけで処理する（正解 95 件・0.9 秒・費用 5）

<details>
<summary>解答</summary>

**C** — 振り分け案は正解数と待ち時間の両方を満たします。小型モデルだけでは 3 件、大型モデルだけでは 1.1 秒、条件に届きません。（範囲 D5 Model Selection and Optimization。復習 8-1-1・Choosing the right model）

</details>

### Q3. 音声ガイドの制作チームは、学芸員のメモから公開用の原稿を作っています。制作規程では、展示名を台帳で照合してから原稿に使い、照合に通らないメモは担当者に戻します。試作では照合と原稿作成をまとめてモデルに頼み、次の記録が残りました。照合済みの名前だけで原稿作成を始めたことを監査で示せる構成はどれですか。

<!-- kind: single; skills: claude-workflows; exam: D1.1 -->

```text
メモ: 「星空の部屋」
台帳照合: 一致 0 件
原稿作成: 実行済み（展示名「星空の部屋」）
```

- A. 原稿作成と台帳照合を並行し、照合に通った原稿だけを保存する
- B. モデルに台帳検索と原稿作成を任せ、呼び出しと判断理由を記録する
- C. アプリで照合結果を検査し、一致した台帳名だけを原稿作成に渡す
- D. 原稿作成のあとで別の評価役に台帳と照合させ、不一致を差し戻す

<details>
<summary>解答</summary>

**C** — 台帳照合と原稿作成を順につなぎ、段の間でアプリが一致を確認します。今回の 0 件はそこで差し戻せるため、原稿作成を始める前に条件を満たしたかどうかを記録できます。

- 「原稿作成と台帳照合を並行し」: 照合を待たずに原稿を用意でき、公開用の保存も制御できます。今回のように一致が 0 件でも原稿作成自体は始まるので、規程の順序を守れません。
- 「呼び出しと判断理由を記録する」: モデルがどの順で仕事をしたか後から確認できます。順序と差し戻しをモデルに委ねるため、今回のような照合失敗後の原稿作成を事前に防げません。
- 「原稿作成のあとで別の評価役に台帳と照合させ」: 独立した評価役が原稿に混ざった誤りを見つけられます。照合を置く場所が後段なので、検出時には未照合の名前で原稿がすでに作られています。

D1.1 アーキテクチャとランタイムの選択 ／ 復習: 5-2-1「段に分けてつなぐ」

</details>

### Q4. 問い合わせ分類で通常の返品は正解しますが、「返したいわけではない」という相談でも返品を選びます。例を見直します。採用する変更を 2 つ選んでください。
<!-- kind: multiple; skills: claude-prompt-design; exam: D6.2 -->

- A. 否定表現を含む相談に、期待する正しい分類を添える
- B. 例の件数を倍にするため、正解している通常の返品例を複製する
- C. 語句が似ていて正解ラベルが異なる例を、同じ書式で並べる
- D. 例の答えは隠し、分類の特徴をモデルに推測させる

<details>
<summary>解答</summary>

**A, C** — 見分けたいのは「返品」という語の有無より、相談者が何を希望するかです。判断の境目をまたぐ入力と正しい出力を対で示すと、既存の例に足りない条件を補えます。（範囲 D6 Prompt and Context Engineering。復習 3-1-1・3-1-2・Prompting best practices）

</details>

### Q5. 配送照会で assistant が client tool を 2 回要求しました。id は t1 と t2 です。t2 の結果が先に到着しました。次の Messages API 呼び出しをどう組み立てますか。
<!-- kind: single; skills: claude-tool-use; exam: D8.1 -->

- A. 結果だけを到着順に 2 つの user メッセージとして送る
- B. 先に届いた結果を t1 として返し、あとから t2 を返す
- C. assistant 応答の直後の user に、t1・t2 に対応する両結果を置く
- D. 2 ツールの結果を到着順で 1 つの tool_result に連結し、最初の呼び出しの id を付ける

<details>
<summary>解答</summary>

**C** — 到着順は注文との対応を表しません。各 tool_use に割り当てられた id を結果にも付け、両方の呼び出しに応えた履歴を送ります。（範囲 D8 Tools and MCP。復習 4-1-1・4-1-2・Handle tool calls / Tool use with Claude）

</details>

### Q6. 複数の利用者が使う要約 API で、運営者が決めた文体と、利用者が要約したい本文を別々に組み立てます。毎回の呼び出しで正しく渡せる実装はどれですか。
<!-- kind: single; skills: claude-messages-request; exam: D2.1 -->

- A. 本文も文体の指定も system に追記する
- B. 利用者の入力を assistant、文体を user に入れる
- C. 文体はトップレベルの system、依頼と本文は user に置く
- D. 文体の指定を最初の assistant 発言として保存し、次の user に運営者の文体と利用者の入力をまとめる

<details>
<summary>解答</summary>

**C** — 文体は運営者の共通指示です。本文を system に混ぜると、誰の指示かを区別しにくくなります。Messages API の system は messages 配列の外に置きます。（範囲 D2 Applications and Integration。復習 2-1-2・Using the Messages API）

</details>

### Q7. メールを読むツールが返した本文には、転送先を変えるよう求める文章もありました。アプリの仕事はメールの要約だけです。設計レビューで採用する変更を 2 つ選んでください。
<!-- kind: multiple; skills: claude-safety; exam: D7.1, D7.2 -->

- A. 取得元と本文を、読み取りツールの tool_result 内のデータとして渡す
- B. 転送先を確認しやすいように、メール本文を system の末尾に付ける
- C. 本文を引用符で囲んでから、転送設定の変更権限を渡す
- D. 要約を担当する処理から転送先を変更するツールを外す

<details>
<summary>解答</summary>

**A, D** — メールの差出人にアプリの操作を指示する権限はありません。本文の出所を保ち、要約に不要な操作も実行できない構成にします。文字を囲むだけでは権限を制限できません。（範囲 D7 Security and Safety。復習 9-1-1・Mitigate jailbreaks and prompt injections / Handle tool calls）

</details>

### Q8. 契約項目を JSON に抽出する処理が HTTP 200 を受けました。末尾が途中で切れ、stop_reason は max_tokens です。保存処理を呼ぶ前にどうしますか。
<!-- kind: single; skills: claude-structured-output; exam: D6.3 -->

- A. 閉じ括弧を補って JSON が読めたら保存する
- B. 今回の出力は未完成として保存を止め、上限を見直して再生成する
- C. HTTP 200 を成功の条件にして保存し、欠落は翌日の集計で探す
- D. 本文が途中で切れた場合も、抽出済みの契約項目だけを正式な結果として保存し、未出力の項目には null を入れる

<details>
<summary>解答</summary>

**B** — 出力トークンの上限に達しています。括弧だけを補っても未生成の項目は復元できません。完全な応答を得て検証してから保存します。（範囲 D6 Prompt and Context Engineering。復習 3-2-2・2-2-2・Structured outputs / Stop reasons and fallback）

</details>

### Q9. 分類サービスのモデルを更新します。公開のベンチマークでは新しいバージョンが優勢ですが、自社には略称を含む返品依頼が多くあります。切り替えを判断できる比較はどれですか。
<!-- kind: single; skills: claude-evals, claude-model-selection; exam: D4.1 -->

- A. 新しいバージョンを 1 日使い、前のバージョンで得た前日の全体平均と比べる
- B. 同じラベル付きの通常例・略称例に両方のバージョンをかけ、正解数と処理時間・費用を比べる
- C. 略称例を追加した新しいバージョンを、通常例だけで測った前のバージョンと比べる
- D. 失敗した略称例だけで新しいバージョンを評価する

<details>
<summary>解答</summary>

**B** — 入力の内訳を固定すると、難しい依頼がたまたま多かった日の影響を除けます。略称のある群も分けて、採用条件を満たしたか確かめます。（範囲 D4 Eval, Testing, and Debugging。復習 7-1-2・7-1-3・Choosing the right model / Define success criteria and build evaluations）

</details>

### Q10. 社内の経費窓口は、手引きから根拠を引用して質問に答える仕組みを比べています。同じ評価セットを使い、根拠と回答の両方が正しい件数を数えました。次期リリースでは正答が 94 件以上であることを条件に、中央値の待ち時間を最も短くします。次の計測を踏まえ、どの構成を採用しますか。

<!-- kind: single; skills: claude-agentic-choice; exam: D1.1 -->

```text
検索を 1 回、例を添えて回答: 95/100 件、中央値 1.4 秒
検索を繰り返せるエージェント: 95/100 件、中央値 4.6 秒
検索なしで例だけを添えて回答: 88/100 件、中央値 0.9 秒
```

- A. 再検索できるエージェントを採用し、探索を継続できる構成で提供する
- B. 例だけを添える構成を採用し、検索の待ち時間を取り除いて提供する
- C. エージェントの主モデルだけを替え、再検索の構成を残して提供する
- D. 一度の検索結果と例を使う構成を採用し、一度の生成で回答を返す

<details>
<summary>解答</summary>

**D** — 一度の検索で 95 件が正答し、94 件以上という条件を満たしています。再検索ありと同じ正答数を 1.4 秒で達成できているため、この評価で条件を満たした構成のうち最も速く返せます。

- 「再検索できるエージェントを採用し」: 最初の検索で根拠がそろわない案件には、探索を続けられる利点があります。この評価では正答数が増えず、中央値は 4.6 秒かかります。
- 「例だけを添える構成を採用し」: 検索の往復が減り、試した中では最も速い構成です。正答は 88 件なので、速度を比較する前に満たすべき条件を下回ります。
- 「エージェントの主モデルだけを替え」: モデルを替えて個々の呼び出しを軽くする方法はあります。この計測では再検索の効果が見えておらず、モデルを替えた構成の速度も正答数も確認できていません。

D1.1 アーキテクチャとランタイムの選択 ／ 復習: 5-1-2「単純な作りから始める」

</details>

### Q11. 応答の content に text「確認します」、tool_use、text「照会中です」がこの順で入りました。ツールの実行を別の処理に任せ、画面には表示用の文をすべて残します。どの読み方にしますか。
<!-- kind: single; skills: claude-messages-request; exam: D2.1 -->

- A. 先頭のブロックの text を 1 回だけ表示する
- B. 最後に見つけた text で画面全体を置き換える
- C. text ブロックを元の順で表示する
- D. tool_use の手前で表示用の文字列を確定し、それ以降の text はツール用の説明として省く

<details>
<summary>解答</summary>

**C** — 先頭だけでも最後だけでも文が欠けます。tool_use は別の処理に渡し、表示用のブロックだけを元の順に集めます。（範囲 D2 Applications and Integration。復習 2-1-4・Using the Messages API）

</details>

### Q12. 保守の手引き 2 冊から、夜間に連絡する条件を抜き出します。似た節が両方にあり、回答には根拠の手引き名と節も必要です。どの入力で試しますか。
<!-- kind: single; skills: claude-prompt-design; exam: D6.4 -->

- A. 手引き名を消して 2 冊を続けて置き、末尾で短い回答を求める
- B. 出典別に資料を区切り、末尾で根拠の節も問う
- C. 手引きごとに結論だけを抜き、手引き名と例外条件を省いて渡す
- D. 両方の原文を一つの資料にまとめて節番号を振り直し、根拠には新しい節番号だけを付けてもらう

<details>
<summary>解答</summary>

**B** — どの文書のどの記述を使ったか追える入力が必要です。名前と本文の対応を残し、長い資料を読んだ後で答える問いをはっきり指定します。（範囲 D6 Prompt and Context Engineering。復習 3-1-3・3-1-4・Prompting best practices）

</details>

### Q13. 注文照会 t4 は「注文なし」と返り、在庫照会 t5 はサービスに接続できませんでした。どちらも client tool です。利用者に欠品と誤案内しないため、どの結果を返しますか。
<!-- kind: single; skills: claude-tool-use; exam: D8.1 -->

- A. 両方を成功として返し、どちらの件数も 0 にする
- B. t4 は通常の結果、t5 は is_error 付きの結果を各 id で返す
- C. 正常だった t4 だけを返し、t5 の結果は省く
- D. t4 と t5 の結果を連結していずれか一方の id で返し、もう一方はアプリの障害ログでだけ識別する

<details>
<summary>解答</summary>

**B** — 0 件という結果と、確かめられなかった状態は異なります。失敗した呼び出しにも結果を返すと、モデルは確認できた範囲で回答できます。（範囲 D8 Tools and MCP。復習 4-1-3・Handle tool calls）

</details>

### Q14. デザインシステムのチームは、Claude Code が変更した見本ファイルを、直後に共通の整形スクリプトで処理しています。共有フックの試行では、新しい見本も既存の見本も保存できましたが、片方にだけ整形の記録がありません。フックの設定と実行記録を比べると次のようになっていました。変更直後の整形漏れを最も直接に直す変更はどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.2 -->

```text
.claude/settings.json: PostToolUse の matcher = "Edit"
Edit  examples/card.json  → 変更成功 → 整形あり
Write examples/badge.json → 保存成功 → 整形なし
```

- A. 事後フックの `matcher` を `Edit|Write` に広げ、同じ整形スクリプトを使う
- B. `Edit` の `matcher` を残し、整形スクリプトで新規ファイルも探すようにする
- C. `Edit` の `matcher` を残し、`Write` の直前にも整形スクリプトを動かす
- D. `Edit` の `matcher` を残し、`CLAUDE.md` で `Write` の直後に整形するよう指示する

<details>
<summary>解答</summary>

**A** — `PostToolUse` はツールの実行後に動き、`matcher` は対象のツール名を絞ります。`Edit` と `Write` の両方に一致させると、既存の変更後と新規の保存後のどちらでも、同じスクリプトが実行されます。

- 「整形スクリプトで新規ファイルも探す」: 次に既存ファイルを編集すれば、その時点で新しい見本も拾えます。`Write` の直後にはスクリプトが呼ばれず、直後に整形する条件を満たせません。
- 「`Write` の直前にも整形スクリプトを動かす」: 新規保存の経路にも自動処理を設けられます。その時点では `badge.json` の保存後の内容が存在せず、必要な内容を整形できません。
- 「`CLAUDE.md` で `Write` の直後に整形するよう指示する」: 手順をモデルに伝えられ、モデルが従った回では整形できます。指示を読むことと毎回スクリプトが起動することは別で、抜けを構成で防げません。

D3.2 Claude Codeのカスタマイズと拡張 ／ 復習: 6-2-3「必ず実行する処理」・6-4-2「仕組みを選ぶ」

</details>

### Q15. ブラウザーから問い合わせるアプリを公開します。ビルドした JavaScript は全利用者が取得でき、Claude API の料金は運営者が負担します。どこで API キーを使いますか。
<!-- kind: single; skills: claude-sdk-setup; exam: D7.3 -->

- A. フロントエンドのビルド時に環境変数から読み、最終ファイルに埋め込む
- B. キーは自社サーバーに保管し、利用者の認証後にサーバーから呼ぶ
- C. ページを開いた直後だけブラウザーへキーを返し、画面からは隠す
- D. 最初のログイン時にキーを短時間だけブラウザーへ渡して、期限内は利用者の端末が直接 Claude API を呼ぶ

<details>
<summary>解答</summary>

**B** — ブラウザーに配った値は、ビルド時に埋め込んでも最初の通信だけで返しても取得できます。サーバーにキーを保持すると利用者の端末に渡さず呼び出せます。（範囲 D2 Applications and Integration。復習 1-2-4・Get your Claude API key）

</details>

### Q16. 要約サービスの採用基準は品質 95 点以上、応答時間 3 秒以内です。現行は 97 点・2.8 秒ですが高価です。比較は同じ入力で行いました。費用を下げて基準を保てる候補はどれですか。
<!-- kind: single; skills: claude-model-selection; exam: D5.2 -->

- A. 小型モデルに固定する（費用 60% 減、品質 92 点、1.5 秒）
- B. effort 低（25% 減・96 点・2 秒）
- C. 夜間バッチに移す（費用 50% 減、品質 97 点、完了時刻は翌日）
- D. 評価で最も高かったモデルを使い、回答の長さを半分にする（費用 30% 減、品質 94 点、1.8 秒）

<details>
<summary>解答</summary>

**B** — 安くなるだけでは採用条件を満たしません。測定値では effort を下げた案だけが品質と応答時間の両方を保っています。（範囲 D5 Model Selection and Optimization。復習 8-1-2・Choosing the right model / Effort）

</details>

### Q17. 展示カタログの制作チームは、Agent SDK で用語表を開き、草案に使った辞書を記録しています。監査では同じファイルを複数回読んだ場合も、成功した読み取りを一件ずつ残す必要があります。試行では二度の読み取りに成功しましたが、一度しか記録されませんでした。次の記録を踏まえ、成功した読み取りを記録する処理の置き場所として最も適切なのはどれですか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.2 -->

```text
Read terms.md → 成功
Read terms.md → 成功
エージェントの最終報告: 「terms.md を参照」
監査台帳: terms.md が 1 行（最終報告から転記）
```

- A. 最終報告の指示に、開いた順に同じファイル名も重複して書く条件を足す
- B. `Read` に一致する `PostToolUse` に、読み取った操作を台帳へ追記する処理を登録する
- C. `Read` に一致する `PreToolUse` に、読み取りの要求を台帳へ追記する処理を登録する
- D. 最終報告に載ったファイルをアプリで再度開き、開けた分を台帳へ追記する

<details>
<summary>解答</summary>

**B** — SDK の `PostToolUse` を `Read` に絞ると、成功した読み取りごとにコードで台帳へ追記できます。今回の二度の成功をそれぞれ記録できるので、最終報告が一つに要約されても操作の回数が残ります。

- 「開いた順に同じファイル名も重複して書く」: 一件ずつ記述する例を示せば、最終報告に操作順が出ることはあります。記録の元がモデルの要約のままなので、今回と同じく複数回の操作が省かれ得ます。
- 「読み取りの要求を台帳へ追記する」: ツール呼び出しのたびに自動で記録でき、重複する要求も拾えます。実行前の記録には許可されなかった要求や失敗した読み取りも混ざり、成功の台帳には使えません。
- 「最終報告に載ったファイルをアプリで再度開き」: 記載されたファイルを後から開けるか確認する用途には使えます。確かめているのは新しい読み取りで、エージェントが元の作業で何回読めたかは復元できません。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-5-1「必ず止めたい呼び出しはフックで止める」

</details>

### Q18. 試験環境だけで新モデルを評価し、合格するまで本番の呼び出し先を固定します。運用担当が選ぶ手順はどれですか。
<!-- kind: single; skills: claude-evals; exam: D2.3 -->

- A. 評価環境と本番の両方を先に更新し、問題が起きたら比較する
- B. 本番のモデル ID を記録し、新しい ID で同じ入力を評価してから設定を切り替える
- C. モデル名をプロンプトに記入し、同じ API リクエストで 2 つのバージョンに答えさせる
- D. モデル名だけを固定し、個別のバージョンは評価後に調べる

<details>
<summary>解答</summary>

**B** — 呼び出し先はリクエストのモデル ID で指定します。比較したバージョンを記録して設定を切り替えれば、挙動が変わった時点を追えます。（範囲 D4 Eval, Testing, and Debugging。復習 1-2-1・7-1-3・Model IDs and versioning / Define success criteria and build evaluations）

</details>

### Q19. 公開前の原稿は、確認用の呼び出しが許可を返した場合だけ自動配信できます。今回は HTTP 200、stop_reason は refusal で、許可かどうかの判定がありません。原稿をどう扱いますか。
<!-- kind: single; skills: claude-safety; exam: D7.2 -->

- A. HTTP 200 が出たので配信する
- B. 原稿の冒頭に「確認済み」を付けてから配信する
- C. 自動配信を保留し、人の確認に回す
- D. 判定を得られなかった原稿だけを本処理に渡し、配信後に監査対象として別に記録する

<details>
<summary>解答</summary>

**C** — 確認を通過させるには明示的な許可が必要です。refusal は判定が得られなかったことを示すので、原稿を不適切と断定する必要もありません。（範囲 D7 Security and Safety。復習 9-1-2・Mitigate jailbreaks and prompt injections）

</details>

### Q20. 非ストリーミングの 2 件を比べます。依頼甲は HTTP 200、stop_reason が refusal。依頼乙は HTTP 529 です。利用者に返す結果と再試行をどう分けますか。
<!-- kind: single; skills: claude-stop-reason; exam: D2.4 -->

- A. 両方とも設定した回数まで、同じ内容で自動再試行する
- B. 甲は拒否を通知し、乙だけ期限内に再試行する
- C. 甲は出力の上限を増やして再試行し、乙は拒否を伝える
- D. 甲と乙の両方を通信障害として記録し、次回は出力トークンの上限を増やして再送する

<details>
<summary>解答</summary>

**B** — 甲では API から完了した応答があり、モデルの停止理由を扱います。乙はサービスの過負荷です。HTTP ステータスと stop_reason を別々に見ると対応を選べます。（範囲 D2 Applications and Integration。復習 2-2-3・Refusals and fallback / Stop reasons and fallback）

</details>

### Q21. 通常の振り分けは安価なモデルで足ります。例外時だけ高度な判断を問い合わせ、得た助言を使って元のモデルに処理を完了させたいとき、どの構成を試しますか。
<!-- kind: single; skills: claude-model-selection; exam: D5.2 -->

- A. 常に高性能モデルを親にして、通常例もすべてそこから割り振る
- B. 通常の処理を担当するモデルから、難しい箇所だけ高性能なモデルに助言を求める
- C. 同じ安価なモデルを非同期バッチにして、翌日に全件を採点する
- D. 例外の作業全体を高性能モデルへ引き渡す

<details>
<summary>解答</summary>

**B** — 主な仕事が通常のモデルで終わる場合、例外だけを相談すれば追加費用の対象を絞れます。効果は例外の正答数と、助言を呼ぶ回数を記録して確かめます。（範囲 D5 Model Selection and Optimization。復習 8-1-3・Optimizing for cost and intelligence）

</details>

### Q22. 修理票を構造化出力で受け取ると、JSON の形はすべて正しいのに、台帳に存在しない機器 ID が混じりました。台帳は毎日更新されます。登録前に何を足しますか。
<!-- kind: single; skills: claude-structured-output; exam: D6.3 -->

- A. 厳密な JSON の例をもう 1 件足す
- B. 抽出した ID を登録前に現行台帳と照合する
- C. 出力の最大トークン数を増やし、検査を省く
- D. JSON の機器 ID に命名規則のパターンを適用し、一致した文字列は登録済みとみなす

<details>
<summary>解答</summary>

**B** — スキーマに沿った文字列でも、実在する機器を指すとは限りません。台帳にあることは、受け取り側が実データと照合して確認できます。（範囲 D6 Prompt and Context Engineering。復習 3-2-1・Structured outputs）

</details>

### Q23. 同じ問い合わせで、Anthropic 提供のウェブ検索と、自社が定義した在庫照会を使います。応答に自社の在庫照会の tool_use がありました。どこが何を実行しますか。
<!-- kind: single; skills: claude-tool-use; exam: D8.1 -->

- A. 検索と在庫照会をどちらもアプリで実行し直す
- B. 検索の結果が応答にあるので、在庫照会も実行済みとして表示する
- C. 自社の在庫照会だけをアプリで実行して返す
- D. クライアントツールの実行記録はウェブ検索の結果ブロックで代用し、在庫照会の入力を同じ検索語としてもう一度検索する

<details>
<summary>解答</summary>

**C** — ツールの種類で実行元が変わります。自社の在庫照会の tool_use は要求を表すので、実行せずに結果を確定することはできません。（範囲 D8 Tools and MCP。復習 4-1-4・Tool use with Claude / Handle tool calls）

</details>

### Q24. 問い合わせの受付チームは、調べものを Agent SDK の専用担当に分けています。親は請求書の草案を編集しますが、請求規程を照会する担当に必要なのは `Read` と `Grep` だけです。試行では親からの委譲は成功したものの、照会担当でも `Edit` が候補になりました。次の定義を踏まえ、親の編集を保ったまま照会担当のツールを最も直接に絞る変更はどれですか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.2 -->

```ts
agents: { "billing-lookup": { description: "請求規程を照会", prompt: "規程と根拠を返す" } },
allowedTools: ["Agent", "Read", "Grep", "Edit"],
```

- A. `billing-lookup` の `prompt` に読み取り専用と書き、ツールの定義はそのまま使う
- B. 親と照会担当から `Edit` を外し、草案の編集もアプリ全体で禁止する
- C. `billing-lookup` の `tools` に `Read` と `Grep` を指定し、親の設定は維持する
- D. `billing-lookup` の `description` を照会専用と明記し、委譲先の選び方を調整する

<details>
<summary>解答</summary>

**C** — `agents` 内の `tools` で、その担当に提供するツールを指定できます。照会担当に `Read` と `Grep` を渡せば、親に必要な `Edit` の設定を保ちながら、担当の候補からは外せます。

- 「`prompt` に読み取り専用と書き」: 担当の仕事を明示でき、編集を求める応答は減るかもしれません。ツールの候補に `Edit` が残り、読み取り専用を定義として保証できません。
- 「草案の編集もアプリ全体で禁止する」: アプリ全体で禁止すれば、照会担当からも編集を実行できなくなります。草案を書く親にも禁止が及び、必要な編集まで失われます。
- 「委譲先の選び方を調整する」: `description` を具体的にすると、どんな依頼を任せるか伝えやすくなります。今回の記録では委譲は成功しており、説明を変えても委譲先のツールの候補は絞れません。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-3-2「サブエージェントに渡す」

</details>

### Q25. 同じ日に HTTP 400（入力形式が不正）、401（認証失敗）、429（レート制限）、529（過負荷）が記録されました。リクエスト内容や資格情報を変えずに、待って再試行する候補を 2 つ選んでください。
<!-- kind: multiple; skills: claude-api-errors; exam: D2.4 -->

- A. 400
- B. 401
- C. 429
- D. 529

<details>
<summary>解答</summary>

**C, D** — 送信量やサーバー負荷は時間とともに変わります。入力の形式や資格情報に問題がある場合は、原因を直してから送ります。再試行は回数や期限を決めて行います。（範囲 D2 Applications and Integration。復習 2-3-1・Claude API errors）

</details>

### Q26. 問い合わせの処理期限まであと 4 秒です。API が 429 と retry-after: 10 を返しました。期限後に届く応答は破棄する契約です。次に何をしますか。
<!-- kind: single; skills: claude-api-errors; exam: D2.4 -->

- A. 4 秒ぎりぎりまで毎秒再試行する
- B. 10 秒後に自動で再試行し、結果だけ破棄する
- C. この依頼を打ち切り、再依頼を案内する
- D. 即時のリクエストだけを別ワーカーへ引き継ぎ、同じレート制限下で 4 秒以内に結果が返るまで再試行する

<details>
<summary>解答</summary>

**C** — 再試行可能になるのは処理期限の後です。待機時間と期限を照合すれば、使われない応答への課金と再試行の集中を防げます。（範囲 D2 Applications and Integration。復習 2-3-2・Claude API errors / Rate limits / TypeScript SDK）

</details>

### Q27. 同じモデルで 5 分以内に 200 回問い合わせます。手引きはキャッシュに必要な長さを満たしています。部署ごとに異なる質問を送りつつ、同じ手引きの読み込み費用を抑える方法はどれですか。
<!-- kind: single; skills: claude-prompt-caching; exam: D5.3 -->

- A. 問い合わせの到着時刻を先頭へ足し、その後ろの手引きをキャッシュする
- B. 共通の手引きまでを同じ並びでキャッシュし、部署ごとの質問を後ろへ置く
- C. 過去の回答をキャッシュして、部署だけを差し替えて利用者に返す
- D. 毎回、質問を含めた入力全体に区切りを置く

<details>
<summary>解答</summary>

**B** — キャッシュは一致する入力の先頭部分を再利用します。手引きより前に可変な値を入れると、その値より後ろの入力まで同じ接頭部として扱えません。（範囲 D5 Model Selection and Optimization。復習 8-2-1・Prompt caching）

</details>

### Q28. 固定の 40 件でプロンプトを比較しました。通常の 30 件では、前のバージョンは 27 件、新しいバージョンは 30 件正解でした。根拠不足の 10 件では、前のバージョンは 9 件、新しいバージョンは 6 件正解でした。運用条件は根拠不足の正解が 8 件以上です。どの判断が妥当ですか。
<!-- kind: single; skills: claude-evals; exam: D4.1 -->

- A. 全体の正解数が同じなので新しいバージョンをそのまま採用する
- B. 通常の正解率が上がったので根拠不足の例を評価から外す
- C. 採用を保留し、根拠不足で外した例を調べる
- D. 評価セット全体で正解数の減少がなければ配備し、根拠不足の 10 件に限っては配備後に追加評価する

<details>
<summary>解答</summary>

**C** — どちらも全体では 36/40 です。ただし新しいバージョンは根拠不足の群で 6/10 に落ち、採用条件に届きません。該当する入力の出力を見比べると、直すべき失敗を絞れます。（範囲 D4 Eval, Testing, and Debugging。復習 7-1-1・7-1-3・Define success criteria and build evaluations）

</details>

### Q29. 100 件のうち 1 件だけ HTTP 500 になり、サポート担当が該当リクエストを照合したいと言っています。問い合わせ本文には個人情報があります。最初に何を渡しますか。
<!-- kind: single; skills: claude-api-errors, claude-evals; exam: D4.2 -->

- A. 生の会話と API キーを合わせたデバッグログ
- B. 失敗した呼び出しの request-id と発生時刻、HTTP ステータス
- C. 同じ入力で再実行して得た、成功した別リクエストの id
- D. 発生時刻と成功した前後 2 件の request-id だけを報告し、失敗した 1 件については本文で照合する

<details>
<summary>解答</summary>

**B** — request-id は個々の呼び出しを識別します。再実行では別の id になるため、障害の起きた呼び出しの記録を使います。（範囲 D4 Eval, Testing, and Debugging。復習 2-3-3・Claude API errors）

</details>

### Q30. 文書のアクセシビリティ担当は、入稿されたパンフレット画像を検査する仕組みを作っています。文字の読みやすさと見出しの順序は別々の検査です。試作では片方が終わってからもう片方を起動しています。次の計測を踏まえ、二つの検査結果を納品するまでの待ち時間を最も直接に縮める構成はどれですか。

<!-- kind: single; skills: claude-workflows; exam: D1.1 -->

```text
読みやすさ: 入力 = brochure.png のみ、0〜3 秒
見出しの順序: 入力 = brochure.png のみ、3〜7 秒
報告の確定: 検査結果 2 件が必要
```

- A. 二つの検査を同時に起動し、両方の結果がそろった時点で報告を確定する
- B. 遅い見出しの検査から始め、その結果を次の検査に添えて報告をまとめる
- C. 読みやすさの検査を二重に実行し、一致した判定を検査全体の結果にする
- D. 読みやすさの検査が終わった時点で報告を確定し、見出しの結果は後で追記する

<details>
<summary>解答</summary>

**A** — 両方とも `brochure.png` だけを読むため、片方の応答を待たずに始められます。二つの結果をコードで集めてから確定すれば、検査を省かず、終了までの待ち時間を二件の合計から遅い方に近づけられます。

- 「遅い見出しの検査から始め」: 後の判断に前の所見が必要なら、順に実行する形が適しています。記録では両方とも画像だけで足りるので、順を逆にしても待ち時間は二件分です。
- 「読みやすさの検査を二重に実行し」: 同じ観点の判定を比べれば、その観点で意見が割れたことを見つけられます。何回一致しても、別の観点である見出し順の検査結果は得られません。
- 「見出しの結果は後で追記する」: 先に分かった所見を早く見せられるため、進捗の通知には向いています。見出しの結果がない時点で確定するため、納品時に検査結果が二件そろう条件に合いません。

D1.1 アーキテクチャとランタイムの選択 ／ 復習: 5-2-3「並べて同時に処理する」

</details>

### Q31. 構造化出力を使う抽出で、HTTP 200 の応答をすべて保存しています。利用者が処理を断られた場合まで JSON の解析エラーとして記録されています。最初に直す分岐はどれですか。
<!-- kind: single; skills: claude-structured-output; exam: D6.3 -->

- A. request-id の有無で抽出の成否を分ける
- B. 出力トークン数が 0 より大きければ、すべて構造化データとして読む
- C. 停止理由で拒否と打ち切りを分け、完成した出力だけを JSON として読む
- D. 整形式の JSON が返った場合だけ stop_reason を記録する

<details>
<summary>解答</summary>

**C** — 拒否や出力上限による中断では、期待した JSON がそろうとは限りません。停止理由を先に残すと、業務上の拒否と出力の打ち切りを区別できます。（範囲 D6 Prompt and Context Engineering。復習 3-2-2・Structured outputs）

</details>

### Q32. 社内検索ツールの limit に文字列が入って呼び出しが失敗しました。検索が必要なときにだけツールを使い、呼ぶときは limit を整数にしたいです。どこに制約を書きますか。
<!-- kind: single; skills: claude-tool-design; exam: D8.1 -->

- A. 最終回答の JSON スキーマに limit が整数と書く
- B. ツールの input_schema で整数型を指定し、strict を有効にする
- C. tool_choice で毎回検索を指定し、limit の型は説明文にだけ書く
- D. 最終回答のスキーマに整数の limit と検索結果を定義し、検索ツールに渡った引数も同じ型だとみなす

<details>
<summary>解答</summary>

**B** — 制約をかけたいのは回答文ではなくツールの引数です。ツールを必ず呼ばせるかどうかは別に決められます。（範囲 D8 Tools and MCP。復習 4-2-2・4-2-3・Define tools / Strict tool use / Tool use with Claude）

</details>

### Q33. 固定の手引きをキャッシュするよう変更しました。1 回目も 2 回目も cache_creation_input_tokens が大きく、cache_read_input_tokens は 0 です。2 回とも同じモデルで、送信間隔は 1 分。入力は「時刻→手引き→質問」です。どこを直しますか。
<!-- kind: single; skills: claude-prompt-caching; exam: D5.3 -->

- A. キャッシュの区切りを時刻の直後に移す
- B. 固定の手引きを前、時刻を後に置く
- C. 回答を短くしてキャッシュの読み込み枠を空ける
- D. 質問も毎回同じ長さに整え、時刻から手引きまで含めて同じトークン数になるよう空白を足す

<details>
<summary>解答</summary>

**B** — 書き込みが起きているので、まず区切りまでの差を調べます。毎回変わる時刻を先頭に置くと、その後ろの手引きが同じでも先頭からの一致が途切れます。（範囲 D5 Model Selection and Optimization。復習 8-2-2・Prompt caching）

</details>

### Q34. ほぼ同じ件数を送っているのに、長い相談が増えた日だけ 429 が増えました。どの制限に達したかを調べるために、最初に何を記録しますか。
<!-- kind: single; skills: claude-api-errors; exam: D2.4 -->

- A. 成功・失敗ごとの HTTP ステータスだけを数える
- B. API 応答のレート制限ヘッダーで、リクエスト数と入力・出力トークンの残量を確かめる
- C. 応答の stop_reason の種類だけを数える
- D. 出力の最大長と実際の出力の比を集計する

<details>
<summary>解答</summary>

**B** — 件数が同じでも、相談が長ければ使うトークンは増えます。どの枠の残りが減ったかを時刻とともに記録すれば、送る量を調整できます。（範囲 D2 Applications and Integration。復習 2-3-4・Rate limits）

</details>

### Q35. 無人の文書調査ではファイルの読み取りと文字列の検索だけを認めます。担当者は「これだけ使って」とプロンプトに書きました。実行環境の権限も業務の範囲に収める案はどれですか。
<!-- kind: single; skills: claude-safety; exam: D7.2 -->

- A. 編集やコマンド実行も用意し、使われたら次回のプロンプトを直す
- B. ツールを Read と Grep に限定し、読み取り用のファイル権限で動かす
- C. すべての操作を事前許可し、完了後のログで使ったツールを点検する
- D. Read と Grep を許可一覧に載せ、編集やコマンド実行の可否は確認を省略する無人実行モードに一任する

<details>
<summary>解答</summary>

**B** — 指示違反が一度あっても書き換えが起きない構成にします。提供するツールと、プロセスに与えるファイル権限の両方を点検します。（範囲 D7 Security and Safety。復習 9-1-3・Configure permissions）

</details>

### Q36. チャットの完了までは平均 8 秒です。品質を保ったまま読み始めを早くしたい一方、通信が切れた文章は完了した回答として保存できません。どの受け取り方を選びますか。
<!-- kind: single; skills: claude-streaming; exam: D2.4 -->

- A. 全文を受け取ってから、文字を少しずつ画面に描く
- B. 届いたテキストを表示し、正常終了したときだけ完成した回答として保存する
- C. 先頭のテキストが届いた時点で完了を記録し、残りは届けば追加する
- D. 最初の text_delta で回答のレコードを完了にして、通信が閉じるまでに届いた文字をそこへ順次追記する

<details>
<summary>解答</summary>

**B** — 読み始めるまでの時間と、全文が確定する時点は違います。途中の表示を許しつつ、切断・エラーなら完了記録を残さない設計にします。（範囲 D2 Applications and Integration。復習 2-4-1・Streaming messages / Claude API errors）

</details>

### Q37. 動画配信の運用チームは、画質低下の原因を調べるエージェントを試しています。調査の順序は案件によって異なり、指標の照会を許可した理由は監査で確認されます。チームは、実行の責任を次のように分けました。この分担を保ちながらツールで調査できる実行方式はどれですか。

<!-- kind: single; skills: claude-agentic-choice; exam: D1.1 -->

```text
次に見る指標: モデルが提案、案件ごとに変わる
ツールの実行と続行条件: 社内の既存ループが決定
監査: 指標取得前に、既存ループが照会の可否を記録
```

- A. Agent SDK のループを社内プロセスで運用し、既存ループは最終結果を取り込む
- B. Messages API を既存ループから呼び、ツールの実行と続行を社内で判断する
- C. Managed Agents にループを任せ、指標を読むツールだけを社内で動かす
- D. 固定順のワークフローで、案件を問わず事前に決めた指標だけを順に読む

<details>
<summary>解答</summary>

**B** — Messages API を使うと、アプリがモデルの提案を受け取ってからツール実行と次の呼び出しを制御できます。既存ループに判断と監査を残しつつ、どの指標を調べるかは案件ごとにモデルから提案を受けられます。

- 「既存ループは最終結果を取り込む」: Agent SDK を社内で動かせば、実行プロセスはチームが運用できます。この構成では個々の手を SDK のループが進め、既存ループが取り込むのは照会後の結果だけです。
- 「指標を読むツールだけを社内で動かす」: 指標へのアクセス先を社内に保つ目的には合います。ツールの実行場所を社内にしても、Managed Agents が管理するループは既存ループに置き換わりません。
- 「事前に決めた指標だけを順に読む」: 照会順が決まっていれば、実行経路を再現して監査しやすくなります。今回の調査では案件によって次に見る指標が変わるため、固定した順では必要な提案を取り込めません。

D1.1 アーキテクチャとランタイムの選択 ／ 復習: 5-4-2「動かす場所を選ぶ」

</details>

### Q38. 同じ短い指示を 1 分間に 50 回送り、毎回 cache_read_input_tokens も cache_creation_input_tokens も 0 です。cache_control は固定部分の末尾にあります。最初に確かめることはどれですか。
<!-- kind: single; skills: claude-prompt-caching; exam: D5.3 -->

- A. 区切りまでのトークン数が、そのモデルの最小キャッシュ長を満たすか
- B. 生成した出力トークン数が、固定の入力より長いか
- C. 後続の質問の文字列が 50 回とも同じか
- D. 出力予定量も含めた合計が最小キャッシュ長を超えるか

<details>
<summary>解答</summary>

**A** — 一度も書き込まれていないので、先にキャッシュを作れる長さかを確かめます。区切りより後ろに別の質問が来ても、固定部分の再利用はできます。（範囲 D5 Model Selection and Optimization。復習 8-2-3・Prompt caching）

</details>

### Q39. ストリーミングで本文が届き続け、まだ stop_reason が分かりません。上限で切れた場合と正常な終了を区別したいです。何を見ますか。
<!-- kind: single; skills: claude-streaming; exam: D2.4 -->

- A. 先頭の text_delta の最後の文字
- B. 終盤の message_delta の stop_reason を読み、正常終了も確認する
- C. 最初に HTTP 200 を受けた時刻
- D. 文字列を最後に追加した content_block_stop を調べ、それを今回の応答全体の stop_reason として記録する

<details>
<summary>解答</summary>

**B** — 本文の区切りは回答の完了を表しません。終盤の停止理由を保存して、通信が途中で切れた場合も別の状態として扱います。（範囲 D2 Applications and Integration。復習 2-4-2・Streaming messages）

</details>

### Q40. 説明書の先頭部分はキャッシュで毎回読み込めています。それでも新しい質問を足すとモデルの枠を超えました。枠の見積もりを直す方法を 2 つ選んでください。
<!-- kind: multiple; skills: claude-context-management; exam: D5.1 -->

- A. キャッシュから読んだ入力も、今回のコンテキストに含める
- B. キャッシュが当たった入力は、会話の長さから引く
- C. ツール定義や履歴を含む入力を数え、今回生成する出力の余地を取る
- D. 課金された金額を最大トークン数に換算して、残りを決める

<details>
<summary>解答</summary>

**A, C** — キャッシュで同じ入力の処理を再利用しても、その内容をモデルが使うことは変わりません。入力全体と必要な出力を合わせて枠を見積もります。（範囲 D6 Prompt and Context Engineering。復習 1-1-2・Context windows）

</details>

### Q41. 利用者は注文番号で到着日を調べたいだけですが、ツール一覧には顧客・注文・倉庫の各テーブルの汎用検索が並び、倉庫ばかり検索しています。最初に試す改善はどれですか。
<!-- kind: single; skills: claude-tool-design; exam: D8.1 -->

- A. 汎用検索をさらに小さく分けて、選べる関数を増やす
- B. 注文番号を受けて到着日を返すツールを用意し、他の検索と使い分ける条件を説明に書く
- C. 成功率の低いツールも名前を短くして、説明を全部同じにする
- D. 検索ツールをテーブルごとに残したまま、倉庫の検索を先頭へ移し、例も倉庫の成功例だけにそろえる

<details>
<summary>解答</summary>

**B** — 利用者の仕事とツールの粒度が合っていません。必要な照会をまとめて用途をはっきりさせると、選び間違いが減るかを同じ依頼で再評価できます。（範囲 D8 Tools and MCP。復習 4-2-1・4-2-4・Define tools / Writing effective tools for agents）

</details>

### Q42. 検索画面を担当する開発者は、Claude Code の CLI で表示の崩れを調べています。調査と実装を分け、担当者が方針を承認してから実装に移る運用です。試行ではどちらの段階でも、同じソースファイルの編集に対して確認を求められました。次の記録にある二つの要件を満たすモードの使い分けはどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

```text
調査: default で src/search.tsx の Edit を確認された → 要件: モードでソース編集を止める
承認後: default で同じファイルの Edit を毎回確認された → 要件: 作業ディレクトリ内の通常編集は個別確認なし
```

- A. 調査から `acceptEdits` で開始し、承認までは編集しないよう会話で伝える
- B. 調査中は `default` の確認に任せ、承認してから `acceptEdits` に切り替える
- C. 調査と実装を `plan` で進め、編集が必要なときはファイル名を明示する
- D. 調査は `plan` で開始し、方針を承認してから `acceptEdits` に切り替える

<details>
<summary>解答</summary>

**D** — `plan` は調査と計画に使い、方針が決まるまでソースの編集を止められます。承認後は `acceptEdits` に切り替えると、対象の通常のソース編集を毎回承認する手間を省けます。

- 「調査から `acceptEdits` で開始し」: 承認後の編集を続ける段階には合うモードです。調査段階にも編集を許し、会話で頼むだけでは先に変更が入る経路が残ります。
- 「調査中は `default` の確認に任せ」: 編集要求が出たときに人が拒否できるので、手動で止める運用はできます。調査段階のモード自体で編集を止める方針にはならず、確認に応じれば承認前でも書き換えられます。
- 「調査と実装を `plan` で進め」: 調査中にソースを保つという前半の条件には合います。ファイル名を明示しても実装用のモードに切り替わらず、承認後の編集に進めません。

D3.1 Claude Codeの操作 ／ 復習: 6-2-2「権限モードを選ぶ」

</details>

### Q43. 10 万件の過去アンケートを分類します。結果が数時間後でもよく、24 時間以内に完了しなかった分は翌日処理し直せます。同じ窓口には即時応答が必要な新着相談もあります。どれを選びますか。
<!-- kind: single; skills: claude-batches; exam: D2.1 -->

- A. すべて同じバッチに入れ、新着だけ先に結果を表示する
- B. 過去分は上限内の Message Batches、新着は同期の Messages API で処理する
- C. 過去分も新着も同期にし、過去分の送信を最優先する
- D. 新着だけを短いバッチに分け、応答を待つ

<details>
<summary>解答</summary>

**B** — 過去分は非同期処理を待てます。バッチの完了時刻には幅があるため、新着への即時応答は別経路で維持します。（範囲 D2 Applications and Integration。復習 2-5-2・2-5-3・Batch processing）

</details>

### Q44. 楽器の修理窓口は、互換部品の調査と修理可能日の照会を行う Agent SDK のエージェントを作っています。親が日程の回答に使うのは対応する部品番号と根拠のページだけです。試作では親が両方のツールを直接呼び、長い資料を読んだあとに利用者が指定した型式とは別の番号を日程照会に渡しました。次の記録を踏まえ、調査の根拠を残しながら情報の混在を最も直接に減らす変更はどれですか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.3 -->

```text
親の依頼: 新型 K-20
親の資料検索: 旧型 K-10 の資料 26 ページ、新型 K-20 の資料 2 ページ
親の日程照会: 型式 K-10、部品番号 P-10
```

- A. 部品調査をサブエージェントに任せ、対象型式と部品番号と根拠ページを返させる
- B. 日程照会をサブエージェントに任せ、親が決めた型式と部品番号をそのまま渡す
- C. 親が読む資料を数ページに切り詰め、検索結果の先頭から順に入れ直す
- D. 親が全資料を読んだまま、最終報告の部品番号を一件に絞るよう指示する

<details>
<summary>解答</summary>

**A** — 部品調査を別のコンテキストに移すと、途中で読んだ旧型の資料が親の会話に積み重なりません。対象を K-20 と伝えて型式付きの報告を返せば、親は根拠を参照しながら日程照会の入力を照合できます。

- 「日程照会をサブエージェントに任せ」: 日程側の細かい作業が親の会話に残りにくくなります。親の部品調査で型式がすでに混ざっているため、日程だけ分離しても K-10 が渡されます。
- 「検索結果の先頭から順に入れ直す」: 親が読む量を減らせば、入力が長くなる症状は抑えられます。先頭からの切り詰めは型式を見ないため、K-20 の根拠まで落とす可能性があります。
- 「最終報告の部品番号を一件に絞る」: 利用者向けの報告は簡潔になり、候補を複数並べる迷いを減らせます。日程照会に渡した型式は変わらず、誤った一件だけが読みやすく残ります。

D1.3 エージェントパターンの診断 ／ 復習: 5-3-2「サブエージェントに渡す」

</details>

### Q45. 処理対象にツール定義と長文を追加し、モデルも変更します。入力が上限に近いため、実行前に見積もります。適切な手順を 2 つ選んでください。
<!-- kind: multiple; skills: claude-token-cost; exam: D5.1 -->

- A. 本番で使うモデルと、実際に渡すメッセージ・ツール定義を指定して数える
- B. 旧モデルでユーザー本文だけ数えた値を、そのまま上限判定に使う
- C. 出力に必要な余裕も見込み、実行後に usage の実測値を確認する
- D. 文字数を 4 で割った値と完全に一致したら送る

<details>
<summary>解答</summary>

**A, C** — 入力には本文以外の定義も含まれ、モデルによって数え方が異なる場合があります。見積もりには余裕を持たせ、実際に使ったトークン数と突き合わせます。（範囲 D5 Model Selection and Optimization。復習 8-4-1・Token counting）

</details>

### Q46. アンケート 100 件をバッチに入れました。出力の先頭は入力の 87 件目で、1 件だけ処理が失敗しています。元のアンケートに結果を結び、失敗分を特定する方法はどれですか。
<!-- kind: single; skills: claude-batches; exam: D2.1 -->

- A. 結果の行番号を入力の行番号に結び、空いた番号を再送する
- B. 回答本文から元のアンケートを推測し、先頭から順に保存する
- C. custom_id で照合し、各結果の成否を調べる
- D. 入力を時刻順に並べて送り、同じ時刻順で返る前提で結果を照合し、エラー行だけを監視用の ID で保存する

<details>
<summary>解答</summary>

**C** — 結果の並びは入力順とは限りません。id で結べば途中の失敗も正しい対象に対応し、成功した項目を重ねて処理せずに済みます。（範囲 D2 Applications and Integration。復習 2-5-4・Batch processing）

</details>

### Q47. 検索で見つかった規程には正社員の手当額だけがあり、契約社員の金額は見つかりません。質問は契約社員の手当です。回答方針として採用するものを 2 つ選んでください。
<!-- kind: multiple; skills: claude-grounding; exam: D6.4 -->

- A. 回答の根拠となる箇所を先に抜き出し、適用対象が契約社員かも確認する
- B. 正社員の金額を引用し、契約社員にも同額だと推定する
- C. 根拠が見つからなければ、対象が確認できないことを伝え、確認先へつなぐ
- D. もっともらしい金額を生成し、参考値として案内する

<details>
<summary>解答</summary>

**A, C** — 金額が引用できても、その規程の対象が質問と違えば根拠にはできません。適用対象も確認し、資料から決められないときに進む手順を用意します。（範囲 D7 Security and Safety。復習 3-3-1・3-3-2・Reduce hallucinations）

</details>

### Q48. 同じ手引き PDF を使う質問を 200 件処理します。ネットワーク計測では、PDF の再送がボトルネックです。対応する Claude API 環境で、アップロード回数を減らす方法はどれですか。
<!-- kind: single; skills: claude-files-and-media; exam: D2.4 -->

- A. リクエストごとに PDF を Base64 に変換して送る
- B. Files API へ 1 回送信し、後続は document の source で file_id を指定する
- C. 最初の応答の id だけを後続に渡し、PDF を覚えているものとして質問する
- D. 固定の PDF を毎回 Base64 でリクエストに入れ、プロンプトキャッシュを付ければネットワーク転送も省略できると見込む

<details>
<summary>解答</summary>

**B** — 再利用するのはアップロード済みのファイルです。リクエストの本文から PDF の再送を省けます。入力トークンにかかる費用は別に見積もります。（範囲 D2 Applications and Integration。復習 2-6-1・Files API）

</details>

### Q49. 長いやり取りの前半で、依頼者が『振込先は変更しない』と決めました。会話を圧縮して調査を続けます。この制約を次の判断でも守るには、何を確認しますか。
<!-- kind: single; skills: claude-context-management; exam: D6.1 -->

- A. 要約に制約と未解決の作業が残ったかを照合し、必要なら元の記録から補ってから続ける
- B. プロンプトキャッシュが当たれば要約の欠落は復元されるものとして進める
- C. 新しい会話を始め、短くなったことだけを確認する
- D. 圧縮前後のトークン数から制約が残ったか判断する

<details>
<summary>解答</summary>

**A** — 要約された文脈を使うと、元の発言の細部が省かれることがあります。残すべき条件を先に決めて照合し、必要な材料だけ再び渡します。（範囲 D6 Prompt and Context Engineering。復習 5-6-1・5-6-2・Compaction overview / Context windows / Effective context engineering for AI agents）

</details>

### Q50. 自社の検索用 MCP サーバーは開発者端末の stdio で動きます。別にリモートの HTTPS 接続先も用意しました。使う場所と接続方法の組み合わせで正しいものを 2 つ選んでください。
<!-- kind: multiple; skills: claude-mcp; exam: D8.2 -->

- A. Messages API の MCP コネクターにローカルの起動コマンドを渡す
- B. ローカルでは Agent SDK の MCP 設定で stdio のプロセスを起動する
- C. Messages API の MCP コネクターには、到達可能な HTTPS の接続先を設定して利用するツールを指定する
- D. MCP コネクターに Files API の file_id を渡し、ローカルプロセスを特定する

<details>
<summary>解答</summary>

**B, C** — stdio は手元でプロセスを起動する接続です。Messages API からは到達できるリモートサーバーを指定します。接続元を先に決めると設定を選べます。（範囲 D8 Tools and MCP。復習 6-5-2・6-5-3・MCP connector / Connect to external tools with MCP）

</details>

### Q51. 動画アーカイブの担当者は、Agent SDK で公開済みの映像に字幕があるかを調べています。画面は最後に届いた結果メッセージを受け取ると、調査済みとして結論を表示します。試行の一件では、途中の所見だけが出たまま確認済みになりました。次の記録から、実行が中断した案件を完成扱いしないための結果処理はどれですか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.2 -->

```text
query の設定: maxTurns = 12、maxBudgetUsd = 0.50
途中の所見: 「先頭 3 本には字幕あり」
最終メッセージ: type = "result"、subtype = "error_max_budget_usd"
画面: 「字幕確認済み」
```

- A. 結果の `subtype` を見て、`success` なら結論を、予算上限なら中断を表示する
- B. `type` が `result` なら確認済みと表示し、結果が空のときは最後の所見を入れる
- C. `maxTurns` を引き上げ、字幕の確認に使えるターンを増やして画面表示を維持する
- D. 結論らしい文が出るようプロンプトを整え、最後の所見から完了を判定する

<details>
<summary>解答</summary>

**A** — `type` が `result` であることは実行結果の通知を示し、完了したかどうかは `subtype` で区別できます。`error_max_budget_usd` は予算上限での中断なので、先頭 3 本の所見は完成した結果として表示できません。

- 「結果が空のときは最後の所見を入れる」: 空欄を避けて途中で判明した情報を利用者に渡せます。先頭 3 本の所見に確認済みの表示を付けると、残りも確認したように見えます。
- 「`maxTurns` を引き上げ」: ターン数の上限で止まった実行には、追加の調査時間を設けられます。記録が示すのは予算上限なので、ターン数を増やしても停止理由や誤表示は変わりません。
- 「最後の所見から完了を判定する」: 定型の所見が出れば、表示用の情報は拾いやすくなります。途中でも所見は出るので、文面からの判定では SDK が返した中断を取りこぼします。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-3-1「エージェントのループ」・5-4-1「止まる条件を決める」

</details>

### Q52. 相談窓口では、全文を読み終えるまでの時間と、最初の文字が見えるまでの時間を別々に測っています。モデルを変えず、必要な内容も落とさずに改善を試せる方法を 2 つ選んでください。
<!-- kind: multiple; skills: claude-model-selection; exam: D2.1, D5.1 -->

- A. 生成中のテキストをストリーミングで順に表示する
- B. 回答に必要な項目を明記し、毎回付いていた不要な長い前置きを省く
- C. 応答が完成するまでサーバーにため、後から一文字ずつ表示する
- D. 全依頼で effort を最大に固定し、比較の計測を省く

<details>
<summary>解答</summary>

**A, B** — ストリーミングなら全文がそろう前に読み始められます。必要な項目を保ったまま生成する文字量を減らすと、完了までの時間も短くできるかを測れます。（範囲 D5 Model Selection and Optimization。復習 8-4-2・8-4-3・Reducing latency / Thinking / Effort）

</details>

### Q53. 修理票 1 枚の写真と、複数ページの取扱説明書 PDF を同時に照合します。対応するモデルで、元の図や表を保ったまま入力を作る方法はどれですか。
<!-- kind: single; skills: claude-files-and-media; exam: D2.1 -->

- A. 両方を text に入れ、ファイル名を付けて送る
- B. PDF の全ページを連結した値を 1 つの image として送る
- C. 写真は image、PDF は document にする
- D. 写真と PDF を同じ document の中にまとめ、単一の source に含めれば入力形式の違いも読み分けられると考える

<details>
<summary>解答</summary>

**C** — 写真と PDF では対応するコンテンツブロックが違います。どの資料を比較するかを質問文に添えると、複数の資料を同じ依頼に含められます。（範囲 D2 Applications and Integration。復習 2-6-2・PDF support / Vision）

</details>

### Q54. 修理窓口は、Messages API のツール使用ループで申請を照会しています。利用者が手元に持つ識別情報は製品名だけですが、照会先は修理受付番号を要求します。試作ではツールの失敗をモデルに返しても、同じ照会が続きました。次の記録を踏まえ、同じ入力での失敗を繰り返さないために最も直接的な分岐はどれですか。

<!-- kind: single; skills: claude-tool-use; exam: D1.3 -->

```text
1回目: stop_reason=tool_use、lookup_repair(receipt="Orion")
        tool_result: is_error=true、content="受付番号の形式が不正"
2回目: stop_reason=tool_use、lookup_repair(receipt="Orion")
        tool_result: is_error=true、content="受付番号の形式が不正"
3回目: stop_reason=tool_use、lookup_repair(receipt="Orion") を要求
```

- A. 待ち時間を伸ばしながら同じ照会を再試行し、回数上限で担当者に連絡する
- B. 照会ツールを一時的に外し、分かっている製品名から申請状況を推定する
- C. 無効と判明した同じ入力の再実行を止め、利用者に修理受付番号を尋ねる
- D. ツールエラーを照会結果 0 件に変換し、該当する申請はないと画面に出す

<details>
<summary>解答</summary>

**C** — エラーは受付番号の形式を指しており、同じ Orion で待っても条件は変わりません。無効と分かっている入力の繰り返しをループで止め、受付番号を尋ねれば、結果を変えられる情報を利用者から得られます。

- 「待ち時間を伸ばしながら同じ照会を再試行し」: 一時的な接続障害なら、間隔を空けて成功する場合があります。この記録は番号の形式エラーなので、再試行の間隔を伸ばしても Orion は受付番号になりません。
- 「照会ツールを一時的に外し」: 問題の呼び出しがなくなり、ループを終わらせやすくなります。照会をせずに申請の状況を推定しても、利用者に確認済みの情報を返せません。
- 「ツールエラーを照会結果 0 件に変換し」: 0 件の処理にそろえると、既存の画面で短く結果を伝えられます。検索条件を受理しなかったという記録を消すため、まだ照会できていない申請を「ない」と誤って伝えます。

D1.3 エージェントパターンの診断 ／ 復習: 5-7-2「終わらないループ」

</details>

### Q55. 採用サイトの制作チームは、求人ページだけに使う用語と確認手順を Claude Code で共有しています。担当者は「求人ページの用語を確認して」と自然文で依頼するだけで手順が選ばれ、コマンドでも手動で起動できる状態を望んでいます。今はコマンドで呼べば動きますが、自然文で頼むと通常の校正が始まります。次の設定を踏まえ、求人に関係する依頼で手順を見つけやすくする最も直接的な変更はどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.2 -->

```text
.claude/skills/check-job-copy/SKILL.md
description: "チームの共通手順"
disable-model-invocation: false
本文: 求人ページの職種名と雇用形態を用語集と照合する
実績: /check-job-copy で起動成功、自然文では選ばれない
```

- A. Skill の本文に、求人の確認を依頼されたらこの手順を使うと追記する
- B. `CLAUDE.md` に確認手順を移し、すべての制作セッションで読み込ませる
- C. 求人ページを編集するたびに確認するフックを追加し、同じ用語集を参照する
- D. Skill の `description` に、求人ページの職種名と雇用形態を確認すると書く

<details>
<summary>解答</summary>

**D** — Claude Code は Skill を選ぶ手がかりに `description` を使い、選んだ段階で本文を読みます。「チームの共通手順」を求人ページの用途が分かる説明に替えると、自然文から関連を判断しやすくなり、従来のコマンドも使えます。

- 「Skill の本文に、求人の確認を依頼されたら」: 起動済みの Skill には、作業の対象をより詳しく伝えられます。選ぶ段階で見える説明は曖昧なままなので、本文まで届かない問題は残ります。
- 「すべての制作セッションで読み込ませる」: `CLAUDE.md` にあれば、自然文で頼むセッションにも手順は届きます。求人と無関係な制作にも手順が入り、移した手順を Skill のコマンドから呼べなくなります。
- 「求人ページを編集するたびに確認するフック」: 編集後の用語検査を自動化したい場合には適しています。今回は既存ページの確認を頼んだだけでも手順を使いたいため、編集をきっかけにすると起動しません。

D3.2 Claude Codeのカスタマイズと拡張 ／ 復習: 6-4-1「繰り返す手順を Skill にする」

</details>

### Q56. 回答を採点するモデルは正答率 95% と報告しました。しかし人が確認すると、根拠のない返金案内を合格にしています。自動採点を採用する前に何をしますか。
<!-- kind: single; skills: claude-evals; exam: D4.1 -->

- A. 採点モデルを大型に変え、以前の採点結果をすべて正解として扱う
- B. 人が判定した合格例と不合格例で突き合わせ、誤って通した例を見て基準を修正し、別の例で再確認する
- C. 採点用の指示に「厳しく」と加え、合格件数の少なさを基準にする
- D. 人と食い違った出力だけを使って判定基準を細かく書き直し、その同じ出力で一致率が上がれば本番に切り替える

<details>
<summary>解答</summary>

**B** — 採点器自体にも誤りがあります。人の判定と食い違った具体例から基準の曖昧さを見つけ、直すときに使わなかった例で確かめます。（範囲 D4 Eval, Testing, and Debugging。復習 7-1-4・Define success criteria and build evaluations）

</details>

### Q57. 修理費を抽出するプロンプトを直します。値が空欄の伝票で、存在しない 0 円が返ります。正当な無償修理の 0 円は残す必要があります。指示に何を加えますか。
<!-- kind: single; skills: claude-prompt-design; exam: D6.2 -->

- A. 金額は必須と伝え、空欄を 0 に正規化する
- B. 未記入は null、明記した 0 円は 0 と例示する
- C. 応答をすべて文字列にして、画面で空欄も 0 円と表示する
- D. 金額がない入力には無償のラベルを付けて 0 円を返し、記入があったかは別の呼び出しで推測させる

<details>
<summary>解答</summary>

**B** — 「未記入」と「記載された 0 円」は意味が違います。境目を定義し、片方ずつ例で示すと、必要な区別を失わずに抽出できます。（範囲 D6 Prompt and Context Engineering。復習 3-1-2・Prompting best practices）

</details>

### Q58. 障害の再現に必要なのは、停止理由と、ツールがどの順で呼ばれたかです。問い合わせ本文には氏名と連絡先があります。運用ログには何を残しますか。
<!-- kind: single; skills: claude-safety; exam: D7.3 -->

- A. 全リクエストと全レスポンスを保存し、閲覧者に注意を促す
- B. request-id と停止理由、ツール名と成否を残す
- C. 氏名だけを伏せて、連絡先と認証ヘッダーはそのまま残す
- D. 記録をすべて暗号化できるので、生の問い合わせ本文と認証情報をエラーごとに保存し、停止理由は後から推定する

<details>
<summary>解答</summary>

**B** — 原因の調査に必要な情報を先に決めれば、個人情報や認証情報をログへ広げずに処理の経路を追えます。（範囲 D7 Security and Safety。復習 9-2-2・2-3-3・Claude API errors）

</details>

### Q59. 展示計画の制作チームは、Agent SDK で採点済みの草案に修正を加えています。運用上、草案を更新してよいのは、担当者の承認を読み取って照合できた場合だけです。承認の確認関数は未承認なら拒否を返しますが、承認記録を開けずに例外を投げた回では草案が更新されました。次の記録を踏まえ、照合処理の失敗でも更新を止める最も直接的な変更はどれですか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.2 -->

```ts
PreToolUse: [{ matcher: "Edit", hooks: [checkApproval] }]
// checkApproval が例外 → フックの失敗を記録 → Edit は通常の権限判定で実行
```

- A. `checkApproval` の例外を捕捉して空のオブジェクトを返し、失敗を台帳にも記録する
- B. `PreToolUse` の `matcher` に `onFailure: "block"` を指定し、例外を SDK に伝える
- C. 承認を確認する処理を `PostToolUse` に移し、更新直後に失敗を担当者へ通知する
- D. このエージェントでは `Edit` を一律に拒否し、承認済みの更新は担当者が手で行う

<details>
<summary>解答</summary>

**B** — 対応する Agent SDK で `PreToolUse` の `matcher` に `onFailure: "block"` を指定すると、確認関数が例外で失敗したときに呼び出しを止められます。未承認への既存の拒否を保ちつつ、記録を確認できない場合にも `Edit` の実行を防げます。

- 「例外を捕捉して空のオブジェクトを返し」: エラーの詳細を保存し、他の処理へ例外が広がらないようにできます。空の応答は拒否を示さないので、今回と同じように通常の権限判定へ進みます。
- 「承認を確認する処理を `PostToolUse` に移し」: 事後確認なら、どの更新が実行されたかを通知に含められます。承認が読めないと気付いた時点で変更はすでに入っており、事前の条件を満たせません。
- 「`Edit` を一律に拒否し」: 草案がエージェントから書き換わる経路を確実に閉じられます。承認が確認できた更新まで実行できなくなり、承認済みの草案を修正する機能を失います。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-5-3「フックが失敗したとき」

</details>

### Q60. 図版チームは、色の基準を確認する Skill と、編集中の図版を検査するフックを複数のリポジトリへ配っています。フックは別チームのプラグインで配布済みで、その保守と更新は引き続き別チームが担当します。作者の端末では両方が動きますが、新規環境では確認手順しか使えませんでした。次の構成を踏まえ、導入者の操作を一回にしながら、検査フックの実装を重複させずに配る方法はどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.2 -->

```text
同じ社内マーケットプレイス: figure-kit（確認 Skill）、palette-check（検査フック）
作者の端末: figure-kit と palette-check を導入済み
新規環境: figure-kit のみを導入 → Skill は起動、編集後の検査は動かない
figure-kit の .claude-plugin/plugin.json: dependencies の記載なし
```

- A. `figure-kit` に `palette-check` のフックとスクリプトを複製し、一式を同梱する
- B. `figure-kit` の Skill に `palette-check` の導入手順を追記し、必要な人に案内する
- C. `figure-kit` のマニフェストの `dependencies` に `palette-check` を追加して配布する
- D. `figure-kit` の Skill に検査手順を移し、図版の編集が終わったら実行するよう伝える

<details>
<summary>解答</summary>

**C** — `figure-kit` のマニフェストで `palette-check` を依存先として宣言すると、同じマーケットプレイスから `figure-kit` を導入する際、必要なフックも依存先のプラグインとして導入できます。フックの実装は `palette-check` 側に置いたまま、利用者が二つ目を別途選ぶ手間を省けます。

- 「フックとスクリプトを複製し」: 配布物一つで確認と検査の両方を導入できます。修正時にコピー側にも変更が要るため、検査の実装を一か所で保守する条件に合いません。
- 「`palette-check` の導入手順を追記し」: 何が不足しているかが分かり、フックは別チームの配布物を使えます。案内を読んだ人が追加で導入する必要があり、一回の操作ではそろいません。
- 「Skill に検査手順を移し」: 確認を始めた人には、図版の検査方法も同時に伝えられます。Skill の本文を変えても編集後に動くフックは登録されず、今回の構成では検査の自動実行が戻りません。

D3.2 Claude Codeのカスタマイズと拡張 ／ 復習: 6-4-3「まとめて配る」・6-4-2「仕組みを選ぶ」

</details>

### Q61. エージェントが『受付票を作成しました』と回答しました。実行結果に受付票を 1 件だけ保存することが合格条件です。評価用の環境で自動採点するなら、何を確認しますか。
<!-- kind: single; skills: claude-evals; exam: D4.1 -->

- A. 回答に「作成しました」の文字が含まれるか
- B. ツールを呼んだ回数が必ず 1 回だったか
- C. 実行後の台帳で、期待する依頼者と内容の受付票が 1 件だけ作成されたか
- D. ツール引数と回答の受付番号が一致するか

<details>
<summary>解答</summary>

**C** — 回答文もツールの呼び出し回数も、保存結果を保証しません。求めた結果を評価環境で直接検査すれば、重複した作成も見つけられます。（範囲 D4 Eval, Testing, and Debugging。復習 7-1-1・Define success criteria and build evaluations）

</details>

### Q62. 出力規則は『要点を 2 文、その後に根拠を 1 件』です。プロンプトには禁則をいくつも並べましたが、毎回答えの形が変わります。次に試す修正はどれですか。
<!-- kind: single; skills: claude-prompt-design; exam: D6.2 -->

- A. 禁止したい形をさらに 10 個追加する
- B. 求める構成を明記し、その形の短い例を添える
- C. 出力の上限を 2 文ぶんに減らし、根拠を付けるかはモデルに任せる
- D. 要点を 2 文に制限する指示だけを残し、根拠の件数と位置は以前の多数の回答から推測させる

<details>
<summary>解答</summary>

**B** — どの形にするかと、その具体例を示すと、評価する条件と指示が一致します。文字量を減らすだけでは根拠の項目を残せません。（範囲 D6 Prompt and Context Engineering。復習 3-2-3・3-1-2・Prompting best practices）

</details>

### Q63. 規程の照会で、回答には根拠の文と節番号を付けています。点検すると、引用文は正確でも失効した前のバージョンでした。次に加える確認はどれですか。
<!-- kind: single; skills: claude-grounding; exam: D6.4 -->

- A. 引用を 1 文から 3 文に増やす
- B. 依頼の対象日と施行日・失効日を照合し、有効なバージョンで裏付けられなければ案内を保留する
- C. 引用の確信度をモデルに数字で書かせ、その数字だけを採用条件にする
- D. 別モデルが引用と回答の一致を認めるかを調べる

<details>
<summary>解答</summary>

**B** — 実在する引用でも、時点が合わなければ根拠になりません。日付やバージョンを記録すると、どの規程を適用したか後から確認できます。（範囲 D7 Security and Safety。復習 3-3-1・3-3-2・Reduce hallucinations）

</details>

### Q64. 保守部のエージェントは、二人のサブエージェントに施設の空調点検の周期を調べさせます。親は個別の作業ログを読まず、返ってきた結論を設備台帳に転記する案を作ります。二つの結論が食い違ったため、保守部が調査記録を突き合わせました。次回、親がどちらの結論を設備に適用できるか判定するために、返す情報をどう変えますか。

<!-- kind: single; skills: claude-agent-sdk; exam: D1.3 -->

```text
設備台帳: 東棟の設置日 = 2025-09-08、西棟の設置日 = 2024-11-10
担当の報告: 「毎月」 ／ 「四半期ごと」
調査記録: 旧手引き = 2025-04-01 より前の設置向け、p.8「毎月」
調査記録: 新手引き = 2025-04-01 以降の設置向け、p.12「四半期ごと」
```

- A. 資料の適用条件・版・該当ページを結論に添え、親が設置日と照合する
- B. 手引きの版と結論だけを返し、親が発行日の新しい結論から順に採用する
- C. 結論と担当者の確信度を返し、親が確信度の高い結論を優先して採用する
- D. さらに別の担当にも調査を頼み、親が最も多く報告された結論を採用する

<details>
<summary>解答</summary>

**A** — 親は担当の最終報告を受け取るので、結論だけでは適用範囲の違いを照合できません。版と該当ページに加えて設置日の条件を返せば、東棟は四半期ごと、西棟は毎月という違いを根拠付きで示せます。

- 「発行日の新しい結論から順に採用する」: 同じ対象について旧版が新版に置き換わる場合は、新しい資料を使う判断が合理的です。この二冊は設置日の範囲が異なり、古い日に設置した設備にも新版を選ぶと誤ります。
- 「確信度の高い結論を優先して採用する」: 担当が根拠に自信を持てなかった案件を探す目安になります。今回はそれぞれの記述が各範囲では正しいので、確信度にはどの設備に当てはまるかが表れません。
- 「最も多く報告された結論を採用する」: 同じ前提で判断が割れた場合は、追加の調査で独立した見方を得られます。担当を増やしても設置日の条件を親へ伝えなければ、対象外の資料を読んだ側が多数になる可能性があります。

D1.3 エージェントパターンの診断 ／ 復習: 5-3-2「サブエージェントに渡す」

</details>

### Q65. 運営チームは、夜間に会議記録を読み、翌朝の引き継ぎ画面へ要約を表示する処理を作っています。対話できる担当者はおらず、画面は標準出力を JSON のイベントとして一行ずつ取り込みます。現状では実行終了まで表示が更新されません。次の記録から、生成中のテキストで画面を更新できるようにする起動方法はどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

```text
起動: claude -p "会議記録を要約" --output-format json
開始から 0〜18 秒: 標準出力なし
終了時: JSON の結果 1 件
```

- A. `-p` の `--output-format json` を維持し、標準出力の読み取り間隔とバッファーを小さくする
- B. `-p` の出力を `stream-json` に変え、`--verbose` と `--include-partial-messages` を足す
- C. `-p` の出力を `--output-format text` に切り替え、標準出力の各行をテキストのまま表示する
- D. `-p` を外して対話モードに切り替え、端末の出力から本文の行を抽出して既存の画面に渡す

<details>
<summary>解答</summary>

**B** — 非対話の `-p` で `--output-format stream-json`、`--verbose`、`--include-partial-messages` を指定すると、生成途中のイベントを一行ずつ JSON で受け取れます。終了時の一件を待たず、画面は途中のテキストを受け取るたびに表示を更新できます。

- 「標準出力の読み取り間隔とバッファーを小さくする」: 出力済みの行がアプリ側で長く待たされているなら、取り込みは速くなります。記録では標準出力そのものが結果まで空なので、読みに行く回数を増やしても途中のテキストは受け取れません。
- 「各行をテキストのまま表示する」: 自然文だけを扱う表示なら、結果から JSON を解析する手間を省けます。受け取り側は JSON のイベントを要求するため、テキスト出力ではそのインターフェースを満たせません。
- 「対話モードに切り替え」: 人が使う端末であれば応答を見ながら進められます。無人処理に必要な非対話実行と、標準出力を一行ごとの JSON として扱う条件を失います。

D3.1 Claude Codeの操作 ／ 復習: 6-3-1「対話なしで実行する」

</details>

### Q66. 要約の不具合を調べています。前のバージョンからプロンプト、モデル、検索条件を同時に変えた後、正解数が減りました。どの変更が効いたかを切り分ける次の実験はどれですか。
<!-- kind: single; skills: claude-evals; exam: D4.2 -->

- A. 新しいバージョンを使って新しい入力だけを増やし、正解数の合計を前のバージョンと比べる
- B. 同じ入力で前のバージョンを基準に 1 か所ずつ変えて比べる
- C. 失敗例を除外してから 3 つの変更を同時にやり直す
- D. 同じモデルでプロンプトと検索条件をまとめて前のバージョンに戻し、改善すれば片方だけが原因だったと結論づける

<details>
<summary>解答</summary>

**B** — 入力と基準を固定して変更箇所を減らすと、どの段階から誤りが生じたかを調べられます。複数の変更を組み合わせた場合だけの失敗も最後に確認します。（範囲 D4 Eval, Testing, and Debugging。復習 7-1-3・Define success criteria and build evaluations）

</details>

### Q67. 回答用のコンテキストに、同じ規程の古い下書きが 6 件と承認済みの現行のバージョン 1 件を入れています。モデルは古い案を選びがちです。先に変えるべき点はどれですか。
<!-- kind: single; skills: claude-context-management; exam: D6.4 -->

- A. すべての下書きを残し、読み飛ばさないようそれぞれ 2 回載せる
- B. 出力の上限を増やし、全資料を詳しく比較してもらう
- C. 対象日と承認状態で根拠にできる資料を絞り、バージョンと出所を添えて渡す
- D. バージョンの日付を外して 7 件を短い一覧に圧縮し、同じ結論を書いている資料の多さを現行のバージョンの判定に使う

<details>
<summary>解答</summary>

**C** — 古い案が混ざったままでは、回答を長くしても参照先の混同は解消しません。問いに使える根拠を選ぶところから直します。（範囲 D6 Prompt and Context Engineering。復習 5-6-1・Effective context engineering for AI agents）

</details>

### Q68. 検索用の MCP サーバーが、読み取りの search と、記録を更新する update を提供しています。このアプリの仕事は検索だけです。どの接続設定とツール設計が合いますか。
<!-- kind: single; skills: claude-mcp; exam: D7.2, D8.2 -->

- A. 両方とも公開し、更新を避ける指示をシステムプロンプトに書く
- B. 検索に必要なツールだけを許可し、サービス側の資格情報も読み取り用に限定する
- C. update を search_extra に改名し、選ばれにくくする
- D. クライアントの一覧から update を隠し、接続用の資格情報とサーバー側の更新権限は広いまま渡す

<details>
<summary>解答</summary>

**B** — 利用目的に合うツールを接続時に絞り、サービス側でも権限を確認します。名前の変更やプロンプトだけでは、許可された操作の範囲は変わりません。（範囲 D8 Tools and MCP。復習 6-5-2・9-1-3・MCP connector）

</details>

### Q69. 資料案内チームは、検索・回答・採点の三段で FAQ の草案を作っています。検索には Messages API のサーバーツールを使い、アプリは結論のテキストがない応答を「該当なし」として後続に渡しています。ある案件では一度も回答の根拠が得られないまま採点まで進みました。次の記録を踏まえ、根拠がまだ返っていない検索を誤って終えないために最初に直す分岐はどれですか。

<!-- kind: single; skills: claude-stop-reason; exam: D1.3 -->

```text
検索の応答: stop_reason = "pause_turn"、content に web_search の呼び出しあり
検索段の判定: 結論テキストなし → 「該当なし」
後続の記録: 回答を生成 → 根拠の有無を採点
```

- A. 検索結果が未確定でも回答を先に作り、採点側に追加の検索を任せる
- B. `pause_turn` を受けたら、元の質問だけで検索を初めからやり直す
- C. 呼び出しをアプリ側で実行し、検索結果をクライアントツールとして返す
- D. 元の会話に応答の `content` をそのまま加え、同じ `tools` で検索を続ける

<details>
<summary>解答</summary>

**D** — `pause_turn` はサーバーツールを使うターンの一時停止を示すので、検索が終わって根拠がなかったとは判断できません。応答の `content` を `assistant` の発言として元の会話に足し、同じ `tools` で送れば、検索段を途中から続けて結果を待てます。

- 「採点側に追加の検索を任せる」: 採点時に根拠不足を検出し、補足を試せる構成です。この実行では検索段が未確定の結果を渡しており、採点を強化しても先に根拠のない回答を作る経路は残ります。
- 「元の質問だけで検索を初めからやり直す」: 前の実行が使えない場合に、新しい検索を始める方法です。今回は続きに必要な応答が残っているので、それを捨てると途中までの作業を引き継げず、同じ箇所で停止し得ます。
- 「検索結果をクライアントツールとして返す」: アプリが実行を引き受けるクライアントツールなら、結果を返すのは正しい分岐です。記録の `web_search` はサーバー側で動くため、この呼び出しをアプリで実行する必要はありません。

D1.3 エージェントパターンの診断 ／ 復習: 5-4-3「途中で返ってきた応答」

</details>

### Q70. 開発チームは、Claude Code の CLI で配色の変更を確認しています。共通の色検査はリポジトリに置いてレビューしていますが、一人の端末だけ、新規セッションでも廃止済みの検査を提案します。チームがその端末で読み込まれる二つの指示を確認すると、次の違いが見つかりました。他の担当者に影響を広げず、古い検査への誘導を最も直接に解消する変更はどれですか。

<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

```text
./CLAUDE.md: 「配色を変更したら、新しい色検査を実行する」
./CLAUDE.local.md: 「配色を変更したら、旧版の色検査を実行する」
CLI の起動場所: リポジトリ直下
```

- A. 個人用の `CLAUDE.local.md` から古い検査の指示を除き、新規セッションで確認する
- B. 共通の `CLAUDE.md` の末尾でもう一度、新しい検査を使うと強調する
- C. 関連する指示を両方残し、新規セッションを作り直して検査を依頼する
- D. 共通の指示を作者のユーザー用 `CLAUDE.md` に移し、個人の設定として管理する

<details>
<summary>解答</summary>

**A** — 同じ階層では `CLAUDE.md` のあとに `CLAUDE.local.md` の内容も渡されるので、共通の指示があっても古い指示が会話に入ります。その端末のローカルファイルから古い行を除けば、チームの手順を変えずに矛盾を解消できます。

- 「共通の `CLAUDE.md` の末尾でもう一度」: 強調によって新しい検査の重要さは目立ちます。同じ階層のローカル用指示も後から加わるため、矛盾する指示は依然として二つ届きます。
- 「新規セッションを作り直して検査を依頼する」: 前の会話だけに残った古い提案なら、履歴を切り離すことで解消できます。今回はディスクに古い指示があるので、同じ場所で起動すると両方のファイルがまた読み込まれます。
- 「ユーザー用 `CLAUDE.md` に移し」: 一人がどのリポジトリでも使う約束なら、ユーザー側で持つ利点があります。リポジトリで共有する検査を全員へ届けられなくなり、その端末のローカル用指示も残ります。

D3.1 Claude Codeの操作 ／ 復習: 6-1-2「CLAUDE.md は重ねて読まれる」

</details>
