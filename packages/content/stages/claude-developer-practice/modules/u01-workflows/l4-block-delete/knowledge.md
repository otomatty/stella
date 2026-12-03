---
title: 原本の削除を実行前に止める
sourceRefs: [SRC-claude-sdk-hooks-20261118, SRC-claude-sdk-hook-callbacks-20261126]
---

## 知識問題

### Q1. 資料室は、Agent SDK で原本を読み、作業用の複製をまとめるエージェントを動かしています。原本の削除は禁止ですが、複製をまとめる既存の処理には Bash が必要です。原本を消さないよう指示していても、実行記録には次の操作が残りました。この実行経路で原本を削除する呼び出しを最も直接に防ぐ変更はどれですか。
<!-- kind: single; skills: claude-agent-sdk, claude-safety; exam: D1.2 -->

```text
options.hooks.PreToolUse の matcher: "Write|Edit"
ツール呼び出し: Bash → originals/receipt-42.pdf を削除する操作
実行記録: 実行前のフックは対象外 → 削除成功
options.hooks.PostToolUse の matcher: "Bash" → 操作を監査ログに記録
```

- A. 原本を消さない指示を強調し、削除禁止のパスを実行時のプロンプトにも添える
- B. PreToolUse で Bash も対象にし、事前に認めた非破壊操作以外には deny を返す
- C. PostToolUse で削除された原本を検知し、監査ログと担当者への通知に残す
- D. Bash を使用できるツールから外し、資料の読み取りだけをエージェントで続ける

<details>
<summary>解答</summary>

**B** — 現在の matcher は Bash に一致せず、削除を判断する機会がありません。Bash も対象にした PreToolUse で許可済みの非破壊操作に絞り、ほかの呼び出しに permissionDecision: "deny" を返せば、複製をまとめる経路を残しながら今回の削除を実行前に止められます。

- 「削除禁止のパスを実行時のプロンプトにも添える」: 原本の場所をその都度明示すれば、モデルが対象を取り違えにくくなります。削除の呼び出しが再び出た場合、Bash はフックの対象外のままなので実行前に止まりません。
- 「PostToolUse で削除された原本を検知し」: 削除を誰かがすぐ把握でき、監査や事後対応に役立ちます。そのフックが動く時点で削除は実行済みです。
- 「Bash を使用できるツールから外し」: 問題のツールを無効にすれば、その経路での削除を止められます。同じ Bash を必要とする複製の取りまとめもできなくなります。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-5-1「必ず止めたい呼び出しはフックで止める」

</details>
