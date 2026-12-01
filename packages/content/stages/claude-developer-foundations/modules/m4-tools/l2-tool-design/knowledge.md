---
sourceRefs: [SRC-claude-docs-tool-choice-20261031, SRC-claude-docs-tool-use-when-20261031, SRC-claude-docs-strict-tool-use-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-anthropic-writing-tools-20261031, SRC-claude-docs-structured-combined-20261031]
---
## 知識問題

### Q1. ツールの入力の JSON が、ときどきスキーマに合いません。直し方として適切なものはどれですか？
<!-- kind: single; skills: claude-structured-output, claude-tool-design; topic: t5-format-or-strict -->

- A. リクエストに output_config.format を足す
- B. ツールの定義に strict: true を付ける
- C. system に「JSON を崩さないで」と書くだけにする

<details>
<summary>解答</summary>

**B** — output_config.format が決めるのは答えの本文の形で、ツールの入力には効きません。ツールの入力の形は strict で決めます。

</details>

### Q2. ツールを呼びながら、最後に決まった形の JSON で答えさせたいです。正しいものはどれですか？
<!-- kind: single; skills: claude-structured-output, claude-tool-use; topic: t5-format-or-strict -->

- A. 構造化出力と strict は同じリクエストで使えないので、2 回に分けて送る
- B. ツールに strict: true を付け、リクエストに output_config.format を書いて、1 つのリクエストで両方を使う
- C. ツールの input_schema に、答えの本文の形も書く

<details>
<summary>解答</summary>

**B** — 構造化出力(答えの形)と strict(ツールの入力の形)は、同じリクエストで一緒に使えます。

</details>

### Q3. ツールを使う性能に最も効くとされるものはどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t1-description -->

- A. 詳しいツールの説明
- B. 短いツールの名前
- C. ツールの数の多さ

<details>
<summary>解答</summary>

**A** — 何をし、いつ使い、何を返すかを、3〜4 文以上を目安に書きます。

</details>

### Q4. Claude がツールを呼ばずに推測で答えてしまいます。最新のモデルで適切な対応はどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t2-tool-choice -->

- A. tool_choice は auto のまま、system に「答える前に、ツールで調べてください」と書く
- B. tool_choice を none にする
- C. ツールの説明を短くする

<details>
<summary>解答</summary>

**A** — Opus 5.5・Sonnet 5.5 などでは、ツールを必ず使わせる any と tool は 400 エラーになります。

</details>

### Q5. 人数を数で受け取るツールに、文字の "2" が渡ることがあります。確実に防ぐ方法はどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t3-strict -->

- A. ツールの定義に strict: true を足す
- B. 説明に「数で渡してください」と書く
- C. tool_choice を any にする

<details>
<summary>解答</summary>

**A** — strict にすると、tool_use の input が必ず input_schema どおりになります。説明だけでは保証されません。

</details>

### Q6. 構造化出力と strict の説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: claude-tool-design; topic: t3-strict -->

- A. 構造化出力は答えの形、strict はツールの入力の形を守らせる
- B. 両方を一緒に使える
- C. strict のスキーマでは、数の範囲(minimum)を書ける

<details>
<summary>解答</summary>

**A, B** — スキーマの決まりは構造化出力と同じで、数の範囲は書けません。

</details>

### Q7. 予定の管理に、list_users・list_events・create_event の 3 つのツールを用意しています。よりよい設計はどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t4-fewer-tools -->

- A. 空いている時間を探して予定を入れる schedule_event にまとめる
- B. さらに細かく分けて 10 個のツールにする
- C. 3 つの名前を同じにする

<details>
<summary>解答</summary>

**A** — 仕事の単位でまとめると、取り違えが減り、途中の結果でコンテキストを使わずに済みます。

</details>
