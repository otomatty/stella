---
title: 担当者が指示したときだけ議事録を配る
sourceRefs: [SRC-claude-code-skills-20261118, SRC-claude-code-skill-config-20261126, SRC-claude-code-memory-load-20261126]
---

## 知識問題

### Q1. 運営チームは、承認済みの議事録を配る手順を、担当者がコマンドで起動できる Skill にしています。下書きの校正を頼んだとき、コマンドを入力していないのに配布手順が読み込まれ、Claude が宛先を確認し始めました。チームは配布手順の内容とコマンドを引き続き共有したいと考えています。配布手順の読み込みを、担当者が明示的にコマンドを使ったときだけに絞る変更はどれですか。
<!-- kind: single; skills: claude-code-config; exam: D3.2 -->

```text
.claude/skills/send-minutes/SKILL.md の冒頭:
  name: send-minutes
  description: 議事録を確認し、参加者に配布する
呼び出しを制限する設定: なし
依頼: 「昨日の議事録の下書きを校正して」
観測: send-minutes の本文を読み込み、宛先の確認に進んだ
```

- A. description を「公開承認済みの議事録を配るときにだけ使う」と書き換える
- B. SKILL.md の先頭の設定欄に disable-model-invocation: true を加える
- C. 配布の手順を CLAUDE.md に移し、先頭に「承認後にだけ配布」と明記する
- D. 配布用の Skill を削除し、承認後に担当者が配布の手順を会話に貼り付ける

<details>
<summary>解答</summary>

**B** — disable-model-invocation: true を指定すると、Claude が議事録という語を手がかりに自分から Skill を読み込むことを防げます。担当者が /send-minutes を直接入力して本文を読み込む経路は残ります。

- 「公開承認済みの議事録を配るときにだけ使う」: 説明を具体的にすると、校正と配布の違いを伝えやすくなります。説明を変えても Claude が Skill を選べる設定は残り、担当者のコマンド入力が読み込みの条件にはなりません。
- 「配布の手順を CLAUDE.md に移し」: チームで手順を共有し、承認が必要だと毎回伝えられます。手順自体は会話の開始時に読み込まれるので、下書きの校正に配布手順が入る問題は残ります。
- 「配布用の Skill を削除し」: 自動で呼ばれる Skill がなくなれば、校正中にその Skill の本文が読み込まれることはなくなります。担当者が承認後に /send-minutes で同じ手順を起動できる経路も失われます。

D3.2 Claude Codeのカスタマイズと拡張 ／ 復習: 6-4-1「繰り返す手順を Skill にする」

</details>
