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

- A. 実行を止め、標準エラーを Claude に返す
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

### Q4. 書店の決済担当は、注文を確定できない原因を Claude Code で調べています。相談票で調査の開始は承認されました。開発者はその承認を見て編集向けのモードを開きましたが、担当者に確認すると承認の対象は下の記録のとおりでした。承認の範囲内で調査を始めるために、どのモードを選びますか？
<!-- kind: single; skills: claude-code-config; topic: t2-permission-modes; exam: D3.1 -->

```text
相談票 PAY-14
承認済み: 原因の調査と修正案の作成
承認待ち: src/checkout.ts の変更
現在のモード: acceptEdits
現在の差分: なし
```

- A. `acceptEdits` のまま調査し、編集されたら相談票と差分を照合する
- B. `auto` に切り替え、モデルに閲覧と編集の可否を審査させる
- C. `plan` に切り替え、コードを編集せずに根拠と修正案を出す
- D. `default` に切り替え、編集の確認が出たら調査の承認を使う

<details>
<summary>解答</summary>

**C** — 相談票が認めているのは原因調査と計画の作成までです。`plan` ならソースを編集せずに調査と計画を進められ、編集の判断を次の段階に残せます。

- 「差分を照合する」: 実際に何が変わったかは確かめられます。承認前に編集が走っても、事後確認では防げません。
- 「モデルに閲覧と編集の可否を審査させる」: 人への確認を減らしたいときには使えるモードです。今回必要なのはモデルによる審査ではなく、調査段階で編集を止めることです。
- 「編集の確認が出たら調査の承認を使う」: 操作ごとに人が判断できるモードです。調査の承認を編集に流用すると、相談票に記載された承認範囲を越えます。

D3.1 Claude Codeの操作 ／ 復習: 6-2-2「権限モードを選ぶ」

</details>

### Q5. 書店の開発チームは、注文サポートの原稿の校正を Claude Code の auto で進めています。共有設定は、事故が起きた整形コマンドだけを止めていました。新しい監査では、整形以外にも Bash の呼び出しが残っており、以後は用途を問わず Bash を禁止することになりました。auto での校正作業を保ったまま、監査要件を最も直接に満たす変更はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t1-deny-first; exam: D7.2 -->

```text
モード: auto
共有の permissions.deny: ["Bash(npm run format)"]
監査記録: Bash(npm run format) → 拒否
監査記録: Bash(npm test) → 実行
```

- A. `permissions.deny` の項目を `Bash` に変更し、auto の設定は保つ
- B. `permissions.deny` に `Bash(npm test)` を加え、二つの実行を止める
- C. auto を `default` に替え、Bash の呼び出しはその都度レビューする
- D. プロジェクトの `CLAUDE.md` に、Bash を使わないという約束を加える

<details>
<summary>解答</summary>

**A** — 今の拒否はコマンドを指定しており、監査記録でも整形だけが止まっています。ツール名の `Bash` を拒否に入れるとツール全体が候補から外れ、auto や別の場所の許可でも上書きできません。

- 「`Bash(npm test)` を加え」: 監査に出た二つのコマンドは止められます。新たなコマンドは個別の拒否に一致しないため、Bash 全体の禁止にはなりません。
- 「Bash の呼び出しはその都度レビューする」: 担当者が呼び出しを個別に判断する運用は取れます。auto での校正作業を保つ条件を満たさず、設定として一律に禁止することもできません。
- 「Bash を使わないという約束を加える」: チームで禁止方針を共有する文章にはなります。ツールを候補から外す権限ルールは変わりません。

D7.2 決定論的なガードレールと最小権限 ／ 復習: 6-2-1「拒否が先に決まる」・6-2-2「権限モードを選ぶ」

</details>
