---
sourceRefs: [SRC-claude-code-permission-order-20261126, SRC-claude-code-permission-rules-20261031, SRC-claude-code-settings-20261031, SRC-claude-code-permission-modes-20261126, SRC-claude-code-hooks-guide-20261031, SRC-claude-code-memory-20261031]
---
# レッスン6-2 権限

## このレッスンの目標

- [ ] 権限のルールが重なったときの結果を判定し、作業に合うモードを選べます。
- [ ] 必ず実行したい処理を、フックで決められます。

## 6-2-1 拒否が先に決まる

> **権限のルールは拒否・確認・許可の順に判定され、拒否が最優先です。**

チームでは公開用のコマンドをまとめて止めています。担当者は、試験用の公開だけ許可するルールを自分の設定に足しました。

| 設定ファイル | ルールの種類 | 一致する条件 |
| --- | --- | --- |
| `.claude/settings.json` | `deny`（拒否） | `Bash(npm run publish-*)` |
| `.claude/settings.local.json` | `allow`（許可） | `Bash(npm run publish-preview)` |

一覧の項目は設定ファイルをまたいで足されます。`npm run publish-preview` は両方に一致しますが、`deny` が先に決まるので実行は拒否されます。次に調べるのは、`ask`（確認）、`allow`（許可）の順です。たとえば、拒否に一致せず確認と許可の両方に一致した操作は、人の確認に進みます。

ルールの条件の細かさで順序は変わりません。どの設定に書いた拒否も、別の場所の許可や権限モードで取り消すことはできません。`deny` に `Bash` のようにツール名だけを書くと、Claude の候補からそのツール自体が外れます。

## 6-2-2 権限モードを選ぶ

> **権限モードは、作業の危険度に合わせて選びます。**

権限モードは、各操作でどこまで人の確認を求めるかを決めます。調査、実装、自動実行で同じモードを使う必要はありません。

| モード | どう動くか | 選ぶ場面 |
| --- | --- | --- |
| `default`（Manual） | 編集や多くのコマンドの前に確認する | 初めて触るリポジトリで一つずつ確認する |
| `acceptEdits` | 編集や一部のファイル操作を確認なしで行う | 方針を確認したうえで、編集を繰り返す |
| `plan` | ソースを編集せずに調査して計画を作る | 実装前に影響を調べる |
| `auto` | 別のモデルが操作を分類し、通すかを審査する | 確認の回数を減らしつつ、操作の審査を続ける |
| `dontAsk` | 確認が必要な操作を拒否する | CLI で人が待機しない検査を行う |
| `bypassPermissions` | 通常の権限確認を省く | 他の作業から隔離したコンテナーや VM の中でだけ使う |

CLI の起動時は `--permission-mode` で指定できます。設定ファイルで既定を選ぶ項目は `permissions.defaultMode` です。共有とローカルのプロジェクト設定に書いた `auto` と `bypassPermissions` は、既定のモードにはなりません。`bypassPermissions` を使う場合は、起動時に有効にします。

`auto` ではモデルが操作を審査します。発生を必ず防ぎたい操作は、前に学んだ拒否のルールか、ツールの実行前に止めるフックで制限します。

## 6-2-3 必ず実行する処理

> **必ず実行したい処理は、CLAUDE.md の指示ではなくフックで決めます。**

フックは、Claude Code が決まった時点で必ず動かす、自分で書いたコマンドです。Claude が実行を選ぶかどうかに頼らず、決めた処理を必ず行えます。CLAUDE.md に書いた禁止を確実に守らせたいときも、フックを使います。

| 時点(イベント) | 動くとき | 使い方の例 |
| --- | --- | --- |
| `PreToolUse` | ツールを使う前 | 守りたいファイルの書き換えや、危ないコマンドを止める |
| `PostToolUse` | ツールを使ったあと | 書き換えたファイルを Prettier で整える |
| `Notification` | Claude Code が知らせを出すとき | 入力を待っているときに、デスクトップに通知する |
| `SessionStart` | 会話の始まりと再開 | 作業に要る情報を会話に入れる |

フックは、イベントの情報を JSON で標準入力から受け取り、終了コードで次の動きを伝えます。

- **終了コード 2**: 止める。標準エラーに書いた理由が、Claude に伝わります(Claude は理由を見て、やり方を変えられます)。
- **終了コード 0**: 反対しない。`PreToolUse` で 0 を返しても許可したことにはならず、ふつうの権限の確認に進みます。

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write" }]
      }
    ]
  }
}
```

フックは設定ファイルに書きます。プロジェクトの `.claude/settings.json` に書けば、リポジトリを使う全員に効きます。

## もっと知りたい人へ

- [権限のルールが一致したときの順序（英語）](https://code.claude.com/docs/en/permissions#manage-permissions)
- [作業に合わせた権限モードの選び方（英語）](https://code.claude.com/docs/en/permission-modes#available-modes)
- [Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide) — フックでできること、イベント、入出力(英語)

知識問題で、このレッスンの内容を確かめます。
