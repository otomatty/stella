---
sourceRefs: [SRC-claude-code-hooks-guide-20261031, SRC-claude-code-memory-20261031, SRC-claude-code-permission-order-20261126, SRC-claude-code-permission-rules-20261031, SRC-claude-code-settings-20261031, SRC-claude-code-permission-modes-20261126]
---
## 知識問題

### Q1. .env を絶対に書き換えさせたくありません。確実な方法はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t3-hooks -->

- A. PreToolUse のフックで、.env への書き換えを止める
- B. CLAUDE.md に「.env は書き換えない」と書く
- C. 自動メモリーに覚えさせる

<details>
<summary>解答</summary>

**A** — CLAUDE.md と自動メモリーは指示として読まれるだけで、必ず守られる設定ではありません。

</details>

### Q2. PreToolUse のフックが終了コード 2 で終わると、どうなりますか？
<!-- kind: single; skills: claude-code-config; topic: t3-hooks -->

- A. ツールの呼び出しが止まり、標準エラーの理由が Claude に伝わる
- B. ツールの呼び出しが確認なしで許可される
- C. 何も起きない

<details>
<summary>解答</summary>

**A** — 終了コード 0 は「反対しない」で、許可したことにはならず、ふつうの権限の確認に進みます。

</details>

### Q3. 共有設定は npm run publish-* を拒否しています。個人の設定で npm run publish-preview だけ許可しました。試験用の公開を頼むとどうなりますか？
<!-- kind: single; skills: claude-code-config; topic: t1-deny-first -->

- A. 許可の条件のほうが細かいので実行される
- B. 共有設定の拒否に一致するので実行されない
- C. 2 つのルールが一致するので、その場で人に確認する

<details>
<summary>解答</summary>

**B** — ルールは拒否、確認、許可の順で照合します。最初に一致した拒否が効きます。

</details>

### Q4. 受注画面の不具合を直す前に、関係するファイルと直す方針を調べます。担当者の確認まではソースを編集させたくありません。最初にどのモードを選びますか？
<!-- kind: single; skills: claude-code-config; topic: t2-permission-modes -->

- A. acceptEdits を選び、変更があれば差分で確認する
- B. auto を選び、調査だけにするよう会話で伝える
- C. plan を選び、調査と計画を先に行う

<details>
<summary>解答</summary>

**C** — plan は編集に入る前の調査と計画に使います。

</details>

### Q5. チームは auto で通常の確認を減らしています。Bash の呼び出し自体を禁止する要件が追加されました。何を設定しますか？
<!-- kind: single; skills: claude-code-config; topic: t1-deny-first -->

- A. Bash を共有する権限設定の deny に入れる
- B. auto のまま、CLAUDE.md にコマンドを控えるよう追記する
- C. Manual に替え、Bash の呼び出しをそのたびに担当者が審査する

<details>
<summary>解答</summary>

**A** — ツール名だけの拒否は、そのツールを候補から外します。auto を使っているセッションでも拒否は効きます。

</details>
