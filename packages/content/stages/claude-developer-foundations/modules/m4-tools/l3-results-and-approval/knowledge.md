---
sourceRefs: [SRC-anthropic-writing-tools-20261031, SRC-claude-docs-handle-tool-calls-20261031, SRC-claude-docs-tool-troubleshooting-20261031]
---
## 知識問題

### Q1. 備品検索は全拠点の棚情報と更新履歴を返します。利用者には今日借りられる候補を数件案内したいです。結果をどう変えますか？
<!-- kind: single; skills: claude-tool-design; topic: t1-shape-the-result -->

- A. 全項目を返したまま、最終回答を短くするよう system に書く
- B. 拠点ごとに別のツールにし、それぞれのツールがその拠点の全項目を返す
- C. 備品名・受取拠点・貸出可能数を上限つきで返し、打ち切ったら絞り方を添える

<details>
<summary>解答</summary>

**C** — 候補を選ぶ材料を残し、件数の上限を明示すると、続きが必要なときに絞り直せます。

</details>

### Q2. 修理の受付状況を調べるツールが「失敗」と返し、Claude は受付が存在しないと答えます。実際には受付番号の欄に店舗名が入っていました。どこを直しますか？
<!-- kind: single; skills: claude-tool-design; topic: t2-actionable-error -->

- A. 結果に受付番号の形式と利用者への確認方法を書き、ツールの説明にも形式・入力例・番号がない場合の扱いを足す
- B. system に「番号を正確に扱う」と書き、失敗した入力を間隔を空けて送り直す
- C. 受付状況のツールを必ず使う設定にして、エラー時の答えを短くする

<details>
<summary>解答</summary>

**A** — 受付を検索する前に入力の形式が合わず止まっています。結果に直し方があれば、Claude は番号を尋ねてから検索できます。

</details>

### Q3. 通知の宛先一覧を表示する機能と、実際に通知を送るツールがあります。送信される前に、必ず人が宛先と本文を確認できるようにするにはどうしますか？
<!-- kind: single; skills: claude-tool-use; topic: t3-approve-before-run -->

- A. system に、送信前は必ず利用者に確認するよう書く
- B. 送信の tool_use を受け取ったら、アプリが宛先と本文を表示し、承認されたときだけ送信する
- C. アプリで送信を済ませ、Claude が回答を返す前に送信内容を表示する

<details>
<summary>解答</summary>

**B** — 人が判断する間は送信関数を呼びません。拒否された場合も、アプリが実行しなかったことをツール結果にして返せます。

</details>

### Q4. Claude が、スキーマにない項目をツールの入力に作ってしまいます。適切な直し方はどれですか？
<!-- kind: single; skills: claude-evals; topic: t4-tool-misuse -->

- A. ツールの定義に strict: true を付ける
- B. ツールの名前を長くする
- C. max_tokens を小さくする

<details>
<summary>解答</summary>

**A** — strict にすると、入力が input_schema どおりになります。別のツールが呼ばれるときは、いつ使うかで説明を書き分けます。

</details>
