---
sourceRefs: [SRC-claude-code-memory-20261031, SRC-claude-code-settings-20261031, SRC-claude-code-hooks-guide-20261031, SRC-claude-code-memory-load-20261126, SRC-claude-code-memory-rules-20261126, SRC-claude-code-context-window-20261126, SRC-claude-code-platforms-20261126, SRC-claude-code-cloud-sessions-20261126, SRC-claude-code-server-managed-settings-20261126]
---
## 知識問題

### Q1. チームで使うテストの走らせ方を、Claude Code に毎回伝えたいです。書く場所として適切なものはどれですか？
<!-- kind: single; skills: claude-code-config; topic: t2-claude-md-layers -->

- A. プロジェクトの CLAUDE.md
- B. 自分の ~/.claude/CLAUDE.md
- C. CLAUDE.local.md

<details>
<summary>解答</summary>

**A** — プロジェクトの CLAUDE.md はリポジトリに入れてチームで共有します。ホームの設定とローカル用ファイルにだけ書いた指示は、ほかの開発者には共有されません。

</details>

### Q2. CLAUDE.md の書き方として適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-code-config; topic: t1-claude-md, t2-claude-md-layers -->

- A. 「コミットの前に npm test を走らせる」のように、確かめられる形で書く
- B. 1 つのファイルを 200 行より短く保つ
- C. 「コードを整える」のように、広く書く
- D. 食い違う指示がないか、ときどき見直す

<details>
<summary>解答</summary>

**A, B, D** — 長いファイルはコンテキストを使い、守られにくくなります。

</details>

### Q3. 同じ設定の項目が、ユーザーの設定とプロジェクトの .claude/settings.json の両方にあります。どちらが使われますか？
<!-- kind: single; skills: claude-code-config; topic: t4-settings -->

- A. プロジェクトの .claude/settings.json
- B. ユーザーの ~/.claude/settings.json
- C. 先に読まれたほう

<details>
<summary>解答</summary>

**A** — 強い順に、管理された設定・コマンドライン・プロジェクトのローカル・共有するプロジェクト・ユーザーです。ただし permissions.allow のような一覧は足し合わされます。

</details>

### Q4. リポジトリ直下で Claude Code を起動します。組織、ユーザー、プロジェクト、プロジェクトのローカル用に約束があります。指示が読み込まれる順序はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t2-claude-md-layers -->

- A. プロジェクト、ローカル、ユーザー、組織の順で、4 つとも加わる
- B. 組織、ユーザー、プロジェクト、ローカルの順で、4 つとも加わる
- C. 組織とユーザーが先に加わり、ローカルがプロジェクトの指示を置き換える

<details>
<summary>解答</summary>

**B** — 広い範囲から順に、見つけた指示を連結します。ローカル用の指示も、プロジェクトの指示に続けて読み込みます。

</details>

### Q5. 在庫テストを触るときだけ、在庫が 0 件の場合を扱うように伝えたいです。どこに書きますか？
<!-- kind: single; skills: claude-code-config; topic: t3-path-rules -->

- A. ルートの CLAUDE.md に「テストには境界値を含める」とだけ書く
- B. 在庫テストの約束を毎回読み込むルールにして、対象のパスを文章で説明する
- C. .claude/rules/ のファイルに paths を書き、在庫テストのパスを指定する

<details>
<summary>解答</summary>

**C** — パスを指定すると、該当するファイルを扱うときにルールが読み込まれます。

</details>

### Q6. 在庫のテストだけに使うルールを読んだあと、会話を圧縮しました。まだテストを開き直していません。ルールをもう一度読み込ませるにはどうしますか？
<!-- kind: single; skills: claude-code-config; topic: t3-path-rules -->

- A. 在庫のテストファイルを再び読むか編集する
- B. パス指定を外して全ファイルの作業に適用する
- C. もう一度 /compact して、要約を短くする

<details>
<summary>解答</summary>

**A** — パス指定のあるルールは、該当するファイルを扱った時点で読み直されます。

</details>

### Q7. 自分の .claude/settings.local.json に書いた書式チェックのフックを、リポジトリを取得したチームの CI でも動かしたいです。どこを直しますか？
<!-- kind: single; skills: claude-code-config; topic: t5-where-config-reaches -->

- A. 手元のユーザー設定にも同じフックを書き、両方から読まれるようにする
- B. CI の依頼文に「手元と同じフックで確認する」と書く
- C. 共有する .claude/settings.json と、フックが参照するスクリプトを Git に入れる

<details>
<summary>解答</summary>

**C** — CI は取得した共有設定とスクリプトを使います。手元だけの設定は取得した内容に含まれません。

</details>

### Q8. 組織の権限方針は開発端末に配ってあります。ウェブで開くクラウドセッションにも組織として届けたいです。どこで設定しますか？
<!-- kind: single; skills: claude-code-config; topic: t5-where-config-reaches -->

- A. 組織のサーバーで管理する設定に方針を登録する
- B. 開発端末の設定ファイルの名前をクラウドの依頼文に書く
- C. プロジェクトごとに CLAUDE.md に権限方針を書き写す

<details>
<summary>解答</summary>

**A** — サーバーで管理する設定は、対象のクラウドセッションに届きます。端末に配ったファイルがクラウドに転送される仕組みはありません。

</details>
