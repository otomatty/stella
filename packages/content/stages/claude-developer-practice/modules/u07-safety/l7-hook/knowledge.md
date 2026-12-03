---
title: 保存済みの帳票を編集前に守る
sourceRefs: [SRC-claude-sdk-hooks-20261118, SRC-claude-sdk-hook-callbacks-20261126, SRC-claude-code-sdk-permissions-20261031]
---

## 知識問題

### Q1. 経理チームは Agent SDK で、作業用の帳票だけを自動で直すエージェントを運用しています。保管済みの帳票は参照できますが上書きできない決まりで、エージェントには帳票の閲覧と編集に必要なツールだけを渡しています。帳票の文面に誘導されて保管済みの帳票が上書きされたため、設定と実行記録を確認しました。作業用の自動編集を保ったまま、保管済みの帳票への編集を確実に止める変更はどれですか。
<!-- kind: single; skills: claude-safety, claude-agent-sdk; exam: D7.2 -->

```text
allowedTools: ["Read", "Edit"]
canUseTool: 保管済みの帳票への Edit を拒否する判定
実行記録: Edit の対象=保管済み/11月帳票.md → 自動承認 → 書き換え完了
canUseTool: この呼び出しでは記録なし
```

- A. 許可設定を保ち、canUseTool に保管済みの帳票のパスをまとめた拒否一覧を追加する
- B. PostToolUse で編集先を検査し、保管済みの帳票だった場合に変更前の版へ戻す
- C. Edit を disallowedTools で取り除き、作業用の帳票も修正案の表示までにする
- D. PreToolUse で Edit の対象を検査し、保管済みの帳票なら拒否する

<details>
<summary>解答</summary>

**D** — Edit が許可ルールで自動承認されると、この呼び出しは canUseTool に届きません。PreToolUse で対象を検査し、保管済みの帳票には `permissionDecision: "deny"` を返せば、許可ルールへ進む前に止まります。作業用の編集は従来の許可設定で続けられます。

- 「canUseTool に保管済みの帳票のパスをまとめた拒否一覧を追加する」: 編集先を拒否一覧で検査する発想は、判定が呼ばれる場合には有効です。この Edit は先に自動承認されているので、一覧を充実させても検査まで届きません。
- 「PostToolUse で編集先を検査し」: 実行の記録や復旧処理を自動化する用途には合います。PostToolUse に届く時点で上書きが起きており、事前に防ぐという条件を満たせません。
- 「Edit を disallowedTools で取り除き」: 編集ツールを取り除けば、この経路による上書きは止まります。作業用の帳票を自動で直すためにも同じ Edit が必要なので、通常の編集も止まります。

D7.2 決定論的なガードレールと最小権限 ／ 復習: 5-5-1「必ず止めたい呼び出しはフックで止める」・9-1-3「権限を絞る」

</details>
