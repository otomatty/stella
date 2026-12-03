---
title: 自分だけの設定を足す
sourceRefs: [SRC-claude-code-settings-20261031]
---
## 知識問題

### Q1. チームはリポジトリの .claude/settings.json で権限とフックを共有しています。自分の端末だけで、検証用のローカルサーバーへの接続を許可したいです。チームの設定は変えず、コミットにも入れたくありません。どこに書きますか。
<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

- A. リポジトリの .claude/settings.json に追記し、レビューで説明する
- B. このプロジェクトの .claude/settings.local.json に書く
- C. ~/.claude/settings.json に書き、全プロジェクトで許可する

<details>
<summary>解答</summary>

**B** — .claude/settings.local.json は、このプロジェクトで自分だけに効く設定です。Claude Code が作ると Git の無視の対象になるので、チームの設定もコミットも変わりません。手で作るときは、先に .gitignore に足します。 迷いやすいのは、ユーザー設定に書く案です。チームの設定は変わりませんが、ほかのプロジェクトでも同じ接続が許可されます。自分のどのプロジェクトでも使いたい設定なら、ユーザー設定が合います。 基礎の復習は「共有する設定の置き場所」です。

</details>
