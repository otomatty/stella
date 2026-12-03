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

### Q7. ネット書店の開発チームは、注文履歴の画面を編集したあとに書式を検査するフックを試しています。担当者の端末では検査が走ります。CI は毎回まっさらな環境でリポジトリを取得するため、下のファイル一覧に差がありました。検査のコマンドを各環境で別々に管理せず、CI でも同じ検査を走らせる変更はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t5-where-config-reaches; exam: D2.3 -->

```text
フックの登録先: .claude/settings.local.json
フックが実行するファイル: scripts/check-order-format.sh
担当者の端末: 設定ファイルとスクリプトの両方あり
CI が取得したファイル: どちらもなし
```

- A. 検査スクリプトだけを Git に入れ、フックの登録は端末の設定に残す
- B. フックの登録を `.claude/settings.json` に移し、スクリプトとともに Git に入れる
- C. CI の依頼文に検査コマンドを書き、フックの登録とスクリプトは端末で管理する
- D. 共有設定にフックを登録し、スクリプトは担当者の端末に置いたままにする

<details>
<summary>解答</summary>

**B** — 端末用の設定もスクリプトも、今回 CI が取得したファイルにはありません。共有設定に登録を移し、参照するスクリプトも同じリポジトリに入れれば、同じ版の設定と実行ファイルが両方に届きます。

- 「検査スクリプトだけを Git に入れ」: 検査コードは CI からも呼べるようになります。編集後に呼び出すフックの登録が CI に届きません。
- 「CI の依頼文に検査コマンドを書き」: 実行してほしい操作は依頼として伝わります。依頼ではフックによる実行を保証できず、参照するスクリプトもありません。
- 「共有設定にフックを登録し」: これで CI にフックの設定は届きます。設定が指すファイルが CI にないため、検査は走りません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-1-5「設定が届く範囲」・6-1-4「共有する設定の置き場所」

</details>

### Q8. ネット書店は、返品と配送を別々のリポジトリで開発しています。管理者は組織の権限方針を一か所で更新し、どちらのリポジトリのクラウドセッションにも反映したいと考えています。配送の担当者が端末とクラウドの両方で作業を始めると、配送プロジェクトの設定は両方に届きましたが、組織の権限方針はクラウドに届きませんでした。リポジトリごとの更新を増やさず、クラウドに方針を届ける変更はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t5-where-config-reaches; exam: D2.3 -->

```text
管理者の配布記録: 配送・返品の開発端末へ管理設定を配布済み
配送のクラウドセッション: 配送の .claude/settings.json を取得済み
組織のサーバーで管理する設定: 権限方針の登録なし
```

- A. 配送の `.claude/settings.json` に組織の権限方針を複製する
- B. クラウドの依頼文に組織の権限方針を記し、作業のたびに渡す
- C. 配送と返品の端末へ、現在の管理設定ファイルを再配布する
- D. 組織のサーバーで管理する設定に、共通の権限方針を登録する

<details>
<summary>解答</summary>

**D** — 端末に配った管理設定は、クラウドがリポジトリを取得しても届きません。組織のサーバーで管理する設定に登録すれば、組織が対象のクラウドセッションへ一か所から方針を届けられます。

- 「配送の `.claude/settings.json` に組織の権限方針を複製する」: 配送のクラウドはその共有設定を取得できます。返品にも届けるには別の更新が必要で、方針を一か所で管理できません。
- 「クラウドの依頼文に組織の権限方針を記し」: 担当者の意図は Claude に伝わります。依頼文は実行可否を決める権限設定にはなりません。
- 「現在の管理設定ファイルを再配布する」: 端末間で方針の版をそろえる場合には役立ちます。端末への再配布はクラウドセッションへの配布経路を作りません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-1-5「設定が届く範囲」

</details>
