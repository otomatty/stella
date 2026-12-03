---
title: 自分だけの検証コマンドを許可する
sourceRefs: [SRC-claude-code-settings-20261031, SRC-claude-code-permission-rules-20261031]
---

## 知識問題

### Q1. 開発チームは、共通のテストを確認なしで実行できるよう Claude Code の権限を共有しています。担当者はこのリポジトリでだけ、手元に用意したプレビューを調べるコマンドを何度も実行します。次の記録どおり、そのコマンドは毎回確認を求められます。これから開くセッションでもこのコマンドだけを確認なしで実行するために、他の担当者やプロジェクトへ変更を広げずに済む設定はどれですか。
<!-- kind: single; skills: claude-code-config, claude-safety; exam: D3.1 -->

```text
共有の .claude/settings.json:
  {"permissions":{"allow":["Bash(npm test)"]}}
今回の確認画面: npm run preview:check の実行を許可しますか
このコマンドに一致する拒否・確認のルール: なし
実験用の許可ルールは Git 管理の対象外にする
```

- A. .claude/settings.json の共有の許可リストに Bash(npm run preview:check) を足す
- B. Git の対象外にした .claude/settings.local.json の許可リストにそのコマンドを足す
- C. ~/.claude/settings.json の許可リストに Bash(npm run preview:check) を足す
- D. 確認画面で今回の実行を許可し、同じコマンドを使うたびにその場で承認する

<details>
<summary>解答</summary>

**B** — .claude/settings.local.json は、このプロジェクトで作業する本人だけの設定です。そこに Bash(npm run preview:check) を許可ルールとして足すと、npm test の共有の許可に加えて、その端末のこのリポジトリでプレビューの検査を確認なしで実行できます。

- 「共有の許可リストに Bash(npm run preview:check) を足す」: 既存の npm test と同じ仕組みで、指定したコマンドだけを許可できます。共有のファイルに入れると、変更を取得した他の担当者にも許可が届きます。
- 「~/.claude/settings.json の許可リストに」: 本人の端末に置くので、チームの設定を変更せずに済みます。同じコマンドを使う他のリポジトリでも許可が効くため、今回だけの検証に範囲を絞れません。
- 「その場で承認する」: 設定を増やさず、実行のたびに内容を確かめられます。今回の承認だけでは次の実行を許可するルールが残らず、繰り返し表示される確認を解消できません。

D3.1 Claude Codeの操作 ／ 復習: 6-1-4「共有する設定の置き場所」・6-2-1「拒否が先に決まる」

</details>
