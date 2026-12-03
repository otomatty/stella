---
sourceRefs: [SRC-claude-code-headless-20261118, SRC-claude-code-headless-unattended-20261126, SRC-claude-code-cli-reference-20261126, SRC-claude-code-sessions-20261126, SRC-claude-code-best-practices-20261126, SRC-claude-code-sdk-result-message-20261203, SRC-claude-code-checkpointing-20261126]
---
## 知識問題

### Q1. 夜間の CI で npm test とファイルの読み取りを許可し、その他の確認が必要な操作を止めたいです。どの構成を選びますか？
<!-- kind: single; skills: claude-code-config; topic: t1-non-interactive -->

- A. -p にして、CLAUDE.md に「テストだけ」と書く
- B. -p と dontAsk を指定し、Bash(npm test) と Read を事前に許可する
- C. -p と auto を指定し、確認が必要な操作が来るたびにモデルに判断させる

<details>
<summary>解答</summary>

**B** — dontAsk は、事前の許可がなく確認が必要な操作を拒否します。テストに要る許可を実行時に指定できます。

</details>

### Q2. 通常の -p で、初めて取得したリポジトリを CI から確認します。フックと MCP を自動で読み込む必要はありません。起動時の動作をどこで変えますか？
<!-- kind: single; skills: claude-code-config; topic: t1-non-interactive -->

- A. --output-format text を指定して、起動時の出力を減らす
- B. 最初の依頼に「フックも MCP も使わない」と書く
- C. --bare を指定し、フックや MCP などの自動読み込みを省く

<details>
<summary>解答</summary>

**C** — 通常の -p は信頼の確認を表示せず、リポジトリのフックや MCP を動かします。--bare を指定すると、それらの自動読み込みを省きます。

</details>

### Q3. 返品の集計スクリプトは Claude Code の処理が終わってから回答と推定費用を保存します。1 回の実行から両方の項目を読むには、どの出力を指定しますか？
<!-- kind: single; skills: claude-code-config; topic: t3-output-for-scripts -->

- A. `--output-format text` を指定し、出力の末尾を費用として読む
- B. `--output-format json` を指定し、`result` と `total_cost_usd` を読む
- C. `--output-format stream-json` を指定し、最初の行だけを結果として読む

<details>
<summary>解答</summary>

**B** — `json` は実行の結果をまとめて返します。`result` には回答の本文が、`total_cost_usd` には米ドルでの推定費用が入ります。

</details>

### Q4. 書店の担当者は、返品通知の文面と配送遅延の調査を同じリポジトリで進めています。新しい文面の作業を始めるつもりで端末から直近の会話を開いたところ、Claude は配送の調査を続けました。記録にある配送の調査は明日再開する予定で、文面の作業にはその調査の会話を引き継ぐ必要がありません。今開いている会話から、文面の作業だけを始める操作はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t2-clear-or-resume; exam: D3.1 -->

```text
起動コマンド: claude -c
開いたセッション: 配送遅延の調査
保存した再現条件: 配送指定日が未入力の注文
次の作業: 返品受付メールの件名を新しく考える
```

- A. `/compact` で配送調査を要約し、短くなった会話で件名を考える
- B. `/resume` で配送遅延の会話を選び直し、その会話で件名を考える
- C. 現在の会話で、配送遅延の話を無視するよう指示してから件名を考える
- D. `/clear` で新しい会話を始め、配送遅延の会話は後から選び直す

<details>
<summary>解答</summary>

**D** — `claude -c` は直近の会話を開くため、今回の起動では配送調査が続きました。`/clear` で別の作業を始めても前のセッションは保存され、必要になった日に `/resume` で選べます。

- 「`/compact` で配送調査を要約し」: 同じ調査を続けるときは履歴を短くできます。配送調査の要約も引き継ぐため、新しい仕事と会話を分けられません。
- 「配送遅延の会話を選び直し」: 配送調査を再開する段階なら、保存した再現条件を参照できます。今は返品の件名を新しく考えるため、開くべき履歴が異なります。
- 「配送遅延の話を無視するよう指示し」: 作業を切り替える意図は伝わります。同じ会話を使うため、配送調査のやり取りは文脈に残ります。

D3.1 Claude Codeの操作 ／ 復習: 6-3-2「作業の区切りで会話を分ける」

</details>

### Q5. 書店のチームは、返品集計の確認結果を Claude Code から夜間レポートに取り込んでいます。取り込み処理は、結果のあとに通知が続くと、最後の行を見て終了理由を取り違えます。試行では、返品明細を最後まで確認できなかった実行が「確認済み」になりました。通知の件数が変わっても、予算上限による終了を見逃さずに分類する処理はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t3-output-for-scripts; exam: D3.1 -->

```text
出力形式: stream-json
途中の結果行: type=result, subtype=error_max_budget_usd, total_cost_usd=2.00
最後の行: 結果とは別の通知
今の取り込み: 最後の行だけを判定し、予算上限の記録がなければ「確認済み」
```

- A. Claude Code への依頼に終了理由を書くよう加え、最後の行を判定する
- B. `type` が `result` の行を探し、`subtype` が示す終了理由で分類する
- C. `type` が `result` の行を探し、費用が記録されていれば「確認済み」にする
- D. 出力の末尾から2行目を結果として読み、そこに書かれた終了理由で分類する

<details>
<summary>解答</summary>

**B** — `stream-json` では結果のあとにも通知が届くことがあるので、行の位置で決めずに `type: result` を探します。その行の `subtype` が `error_max_budget_usd` なので、今回は予算上限による終了として記録します。

- 「依頼に終了理由を書くよう加え」: 作業で何が起きたかを回答本文に残す方針としては使えます。この出力では最後の行が結果の行ではなく、終了理由を見落とします。
- 「費用が記録されていれば」: 費用は実行結果と一緒に集計できます。この記録では費用があっても予算上限で終わっているため、費用の有無で成功は判定できません。
- 「出力の末尾から2行目を結果として読み」: 今回の記録では、その位置に終了理由があります。結果のあとに続く通知の数が変わっても、行の位置だけでは結果を見つけられません。

D3.1 Claude Codeの操作 ／ 復習: 6-3-3「スクリプトで出力を読む」

</details>
