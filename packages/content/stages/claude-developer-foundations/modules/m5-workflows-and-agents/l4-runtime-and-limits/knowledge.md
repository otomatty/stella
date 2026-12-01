---
sourceRefs: [SRC-claude-code-agent-loop-control-20261031, SRC-claude-managed-agents-20261118, SRC-claude-managed-agent-environment-20261126, SRC-claude-managed-agent-permission-policies-20261126, SRC-claude-docs-server-tools-20261126, SRC-claude-docs-stop-reasons-20261031]
---
## 知識問題

### Q1. 棚卸しの実行が error_max_budget_usd で終わりました。倉庫のうち一つを読み終えています。画面と実行記録をどう扱いますか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-stop-conditions -->

- A. 読めた倉庫の数字を最終結果として出し、次回の上限を上げる
- B. 予算で中断と表示し、セッション ID・費用・ターン数を控える
- C. 残りの集計を同じ予算で自動的にやり直し、完了した実行だけを記録する

<details>
<summary>解答</summary>

**B** — 予算に達した結果に result はありません。中断を明示し、共通の項目で実行を追えるようにします。

</details>

### Q2. 親と二つの作業役が集計する処理で、使える金額が決まっています。応答が届いた時点で費用が上限を少し超えました。設定をどう見直しますか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-stop-conditions -->

- A. 最大ターン数だけを下げ、毎回の費用は同じと見積もる
- B. 同じ予算を設定して、依頼に「最後の応答は短く」と書き足す
- C. 応答と停止までにかかる作業役の費用を見込み、予算の設定額に余裕を取る

<details>
<summary>解答</summary>

**C** — 応答を受け取ってから予算と照合するので、その応答の費用が加わります。動いていた作業役の停止までの費用も見込みます。

</details>

### Q3. 夜間に資料を照合し、担当者が画面を閉じたあとも進捗を受け取りたいです。照合ツールだけは自社の基盤で動かす必要があります。どの構成が合いますか？
<!-- kind: single; skills: claude-agentic-choice; topic: t2-choose-runtime -->

- A. 自社基盤のサンドボックスを使う Managed Agents にし、会話とツール結果の送信を前提にする
- B. 既定のクラウド環境を使い、ツールの説明文に「自社基盤で実行」と書く
- C. Agent SDK を担当者の端末で動かし、端末が閉じたあとの処理をチャットの再開に任せる

<details>
<summary>解答</summary>

**A** — サンドボックスの実行場所を自社基盤にできます。ループは Anthropic が運用し、会話とツール結果もそこに届きます。

</details>

### Q4. Managed Agents が台帳を更新する組み込みツールを使います。更新のたびに担当者が内容を見て判断するにはどう設定しますか？
<!-- kind: single; skills: claude-agentic-choice; topic: t2-choose-runtime -->

- A. auto にして、サーバーが安全と判断した更新はそのまま実行する
- B. 対象ツールを always_ask にして、担当者の確認を待つ
- C. always_allow にして、実行が済んだあとにイベントを担当者へ送る

<details>
<summary>解答</summary>

**B** — always_ask は対象ツールを呼ぶたびに承認を待ちます。auto ではサーバーが呼び出しごとに判断します。

</details>

### Q5. 規程を検索するアプリで、回答のないまま完了と表示されました。どう続けますか？
<!-- kind: single; skills: claude-stop-reason; topic: t3-paused-turn -->

| 発言 | 内容 |
| --- | --- |
| user | 対象の規程から適用条件を調べて |
| assistant | `server_tool_use` を含む応答、停止理由は `pause_turn` |
| アプリ | 完了と表示 |

- A. assistant のテキストだけを履歴に残し、user の発言で「続きを」と頼む
- B. アプリでサーバーツールを実行し、結果を user の発言で返す
- C. assistant の内容を変えずに履歴に足し、同じ tools で新しい user の発言を加えずに送る

<details>
<summary>解答</summary>

**C** — pause_turn ではサーバー側の処理の途中です。応答のブロックとツール定義を保って、同じターンの続きを受け取ります。

</details>

### Q6. 続きを要求すると何度も一時停止します。この実行に何を足しますか？
<!-- kind: single; skills: claude-stop-reason; topic: t3-paused-turn -->

| リクエスト | 停止理由 |
| --- | --- |
| 初回 | `pause_turn` |
| 続行 1 | `pause_turn` |
| 続行 2 | `pause_turn` |

- A. 続行の上限を数える。上限内では各回の assistant の内容を順に残し、到達時は中断と記録する
- B. 前の assistant の内容を毎回消し、いちばん新しい応答だけで続ける
- C. 続行を重ねるたびに tools を一つ減らし、停止が起きなくなるまで送る

<details>
<summary>解答</summary>

**A** — 続行にも上限を置けば、同じ理由が返り続けても打ち切れます。続行の履歴には、各回の応答が必要です。

</details>
