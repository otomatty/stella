---
sourceRefs: [SRC-claude-docs-context-windows-20261031, SRC-claude-docs-context-overflow-20261031, SRC-claude-docs-sampling-removal-20261126, SRC-claude-docs-eval-reliability-20261126]
---
## 知識問題

### Q1. コンテキストウィンドウに数えるものをすべて選んでください。
<!-- kind: multiple; skills: claude-context-management; topic: t2-context-window -->

- A. system
- B. ツールの定義
- C. その回に作る出力
- D. プロンプトキャッシュで読み込んだ前半

<details>
<summary>解答</summary>

**A, B, C, D** — キャッシュで変わるのは料金で、枠の使い方は変わりません。

</details>

### Q2. 入力だけでコンテキストウィンドウを超えるリクエストを送ると、どうなりますか？
<!-- kind: single; skills: claude-context-management; topic: t2-context-window -->

- A. 400 の invalid_request_error になる
- B. 古いやり取りが自動で消されて処理される
- C. stop_reason が end_turn の空の応答が返る

<details>
<summary>解答</summary>

**A** — 入力と max_tokens の合計だけが超えるときは、最近のモデルでは受け付け、出力の途中で枠に届くと model_context_window_exceeded で止まります。

</details>

### Q3. 返品窓口のチャットは、同じ質問を 3 回試すと、そのうち 1 回だけ返送先を案内しませんでした。利用者に毎回必要な情報を届けられるかを、どのように測りますか？
<!-- kind: single; skills: claude-model-selection; topic: t3-outputs-vary -->

- A. 同じケースを繰り返し、1 回でも案内できればそのケースを合格とする
- B. 同じケースを繰り返し、全回で必要な項目を正しく案内したケースの割合を出す
- C. 返送先を案内できた回の文章を正解とし、文面が一字一句同じかを比べる

<details>
<summary>解答</summary>

**B** — 毎回必要になる項目を合格条件にすると、案内が時々抜けるケースを区別できます。

</details>

### Q4. API をバージョン 2026-10-21 に替えたところ、以前の設定にある temperature: 0 を送る処理が 400 を返しました。一貫した動作を確認するには、どうしますか？
<!-- kind: single; skills: claude-model-selection; topic: t3-outputs-vary -->

- A. temperature を外し、同じ入力を複数回試して必要な条件を満たすか確認する
- B. temperature を既定の 1 に替え、最初の成功で切り替えを決める
- C. temperature の代わりに top_p を付け、リクエストを送り直す

<details>
<summary>解答</summary>

**A** — この API バージョンでは、値にかかわらず生成時のこれらの設定を付けると 400 になります。出力を繰り返し確かめて、条件を満たすか判断します。

</details>
