---
title: 配布するプラグインの依存範囲を決める
sourceRefs: [SRC-claude-code-plugin-dependencies-20261126, SRC-claude-code-plugin-manifest-20261126]
---

## 知識問題

### Q1. 翻訳チームは、用語集を照会する Claude Code プラグインを複数のリポジトリに配っています。依存先は同じマーケットプレイスにあり、Git のタグで版を公開しています。依存先の更新後、照会に必要なツールが見つからなくなりました。次の記録を基に、2.1系の修正版を受け取りながら、2.2系は検証まで外す変更はどれですか。
<!-- kind: single; skills: claude-code-config; exam: D2.3 -->

```text
配布する .claude-plugin/plugin.json（抜粋）:
  {"name":"translation-kit","version":"1.0.0","dependencies":["glossary-data"]}
glossary-data 2.1.0 → 2.1.1: 照会が成功
glossary-data 2.2.0: 照会ツールが改名され、translation-kit からの照会が失敗
```

- A. translation-kit の version を上げて再配布し、glossary-data の登録は名前だけにする
- B. plugin.json の dependencies で、glossary-data の version を ~2.1.0 にする
- C. glossary-data は 2.1.0 だけを使うよう、plugin.json の依存バージョンを固定する
- D. 各リポジトリの CLAUDE.md に2.1系を使うよう書き、プラグインは現在の設定で配布する

<details>
<summary>解答</summary>

**B** — `.claude-plugin/plugin.json` の `dependencies` で `glossary-data` の名前と `version: "~2.1.0"` を指定します。この範囲なら2.1.1などの2.1系の修正版を受け取れ、ツール名が変わった2.2.0は依存先として選ばれません。

- 「translation-kit の version を上げて再配布し」: 新しい版として配り直すと、チームがどの版を導入したか追いやすくなります。自分のプラグインの版を変えても、名前だけで指定した依存先の範囲は変わらず、2.2.0が候補に残ります。
- 「2.1.0 だけを使うよう」: 照会に成功していた版に固定すれば、ツール名が変わった2.2.0を避けられます。2.1.1も選べなくなるため、2.1系の修正版を受け取りたい条件を満たせません。
- 「CLAUDE.md に2.1系を使うよう書き」: チームの作業指示として、どの版を選ぶべきか伝えられます。依存先の版を選ぶ際に使う制約は `plugin.json` にあるため、指示を書くだけでは2.2.0の選択を防げません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-4-3「まとめて配る」

</details>
