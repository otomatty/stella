---
sourceRefs: [SRC-claude-sdk-hooks-20261118, SRC-claude-sdk-hook-callbacks-20261126, SRC-claude-code-sdk-permission-rules-20261031, SRC-claude-code-sdk-permissions-20261031, SRC-claude-sdk-hook-failure-20261126, SRC-claude-sdk-settings-sources-20261126]
---
## 知識問題

### Q1. 監査エージェントに帳票を読む作業を任せます。Write と Edit を呼んだ時点で必ず止めるには、どこに条件を置きますか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-sdk-hooks -->

- A. CLAUDE.md の帳票を扱う手順に、閲覧に限るという指示を足す
- B. PreToolUse に Write と Edit に対して deny を返す関数を登録する
- C. PostToolUse に Write と Edit の結果を記録する関数を登録する

<details>
<summary>解答</summary>

**B** — 実行前にハーネスが拒否を受け取るので、対象のツールは動きません。

</details>

### Q2. フックがある編集を許可しました。同じ編集がチームの拒否ルールにも一致します。この呼び出しはどうなりますか？
<!-- kind: single; skills: claude-code-config; topic: t2-decision-order -->

- A. 最初に動くフックの許可で実行される
- B. 権限モードが bypassPermissions のときに実行される
- C. 拒否ルールの判定で止まる

<details>
<summary>解答</summary>

**C** — フックが許可を返しても拒否ルールを調べます。拒否ルールは権限モードより先に評価されます。

</details>

### Q3. アプリは allowedTools で Read を自動承認しています。canUseTool に閲覧の検査を置いたところ、検査を通らずにファイルが読まれました。すべての Read を検査するにはどうしますか？
<!-- kind: single; skills: claude-agent-sdk; topic: t2-decision-order -->

- A. Read に一致する PreToolUse に検査を移す
- B. Read の説明に、読む前に検査を受けるという指示を足す
- C. canUseTool に拒否理由も返すようにして記録を詳しくする

<details>
<summary>解答</summary>

**A** — 自動承認は canUseTool より先に決まります。PreToolUse ならその前に検査できます。

</details>

### Q4. 編集前に承認記録を調べるフックが、記録を読めず例外を投げました。記録を調べられない場合にも編集を拒否するにはどうしますか？
<!-- kind: single; skills: claude-safety; topic: t3-hook-failure -->

- A. 例外を記録してから空の結果を返す
- B. フックの matcher に onFailure: "block" を指定する
- C. 編集の依頼に、記録が読めるか確認する手順をもう一度書く

<details>
<summary>解答</summary>

**B** — onFailure の設定があれば、ハーネスはフックの失敗時も対象の操作を遮断します。

</details>

### Q5. 書店の販促チームは、店頭ポスターの原稿を直すアプリを Agent SDK で作っています。アプリは承認の有無を判定でき、承認済みの原稿だけ編集し、新規作成は常に止める決まりです。試行では、承認済みの原稿まで編集できず、次の記録が残りました。決まりを守りながら承認済みの編集を通す変更はどれですか。
<!-- kind: single; skills: claude-agent-sdk; topic: t1-sdk-hooks; exam: D1.2 -->

```text
PreToolUse: matcher="Write|Edit"、checkDraft は一致した呼び出しに常に deny
権限のルール: Edit は許可、拒否と確認のルールに該当なし
原稿 P12（承認済み）: Edit → checkDraft が deny → 実行なし
原稿 P13（未承認）: Edit → checkDraft が deny → 実行なし
原稿 P14（新規）: Write → checkDraft が deny → 実行なし
```

- A. matcher を Write に絞り、Edit は既存の許可ルールに任せる
- B. 拒否理由を画面に表示し、担当者に承認済みの原稿を選び直してもらう
- C. matcher は保ち、checkDraft が承認済みの Edit にだけ allow を返すようにする
- D. checkDraft は保ち、canUseTool に承認済みの Edit を許す判定を追加する

<details>
<summary>解答</summary>

**C** — 記録では、`Edit` の許可ルールより先に `checkDraft` が承認済みの P12 を拒否しています。実行前のフックで承認済みの `Edit` にだけ `allow` を返し、未承認の `Edit` と `Write` には引き続き `deny` を返します。

- 「matcher を Write に絞り」: 新規作成の拒否は続けられます。未承認の P13 への Edit もフックを通らず、許可ルールに一致します。
- 「担当者に承認済みの原稿を選び直してもらう」: 選択間違いが原因なら、対象を見直すことで直せます。記録では承認済みの P12 も拒否されるので、選び直しても実行できません。
- 「canUseTool に承認済みの Edit を許す判定を追加する」: 承認が必要な操作をアプリで審査できます。今回はフックが先に拒否するので、その判定に届きません。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-5-1「必ず止めたい呼び出しはフックで止める」・5-5-2「許可は順に判定される」

</details>

### Q6. 書店は Agent SDK で、帳票を読むだけの照合サービスと、作業用の控えを作るサービスを運用しています。照合側では Write と Edit を実行前に拒否していますが、試験で帳票が変更されました。照合側には Bash が不要で、控えを作る側には必要です。次の記録を踏まえ、控えを作る業務を続けながら、照合側で同じ変更を実行前に防ぐ対応はどれですか。
<!-- kind: single; skills: claude-safety; topic: t1-sdk-hooks; exam: D7.2 -->

```text
照合側の PreToolUse: matcher="Write|Edit"、一致したら deny
照合側の試験: Edit → 拒否
照合側の試験: Bash → matcher の対象外 → 帳票に変更あり
控えを作る側: Bash を使用
```

- A. 照合側の拒否ルールに Bash を追加し、控えを作る側の設定は保つ
- B. 両サービスの共通設定で Bash を使えるツールから外し、同じ設定で動かす
- C. 照合側の PostToolUse で Bash の実行を記録し、帳票の変更を担当者へ知らせる
- D. 照合側の依頼に Bash を使わないと明記し、既存の Write と Edit の拒否を保つ

<details>
<summary>解答</summary>

**A** — 実行記録で変更に使われた Bash は、Write と Edit だけを対象にしたフックに一致しません。Bash が不要な照合側の拒否ルールに追加すれば、実行前に止めながら控えを作る側では引き続き使えます。

- 「両サービスの共通設定で Bash を使えるツールから外し」: 共通設定で外せば、照合側から Bash を使えなくできます。控えの作成にも必要なため、そちらの業務まで止まります。
- 「PostToolUse で Bash の実行を記録し」: 変更の経緯を調べる情報を残せます。実行が終わった後に記録するので、呼び出しを防げません。
- 「依頼に Bash を使わないと明記し」: モデルに期待する調べ方を伝えられます。Bash は候補に残り、既存のフックの対象にも入っていません。

D7.2 決定論的なガードレールと最小権限 ／ 復習: 5-5-1「必ず止めたい呼び出しはフックで止める」・5-5-2「許可は順に判定される」

</details>
