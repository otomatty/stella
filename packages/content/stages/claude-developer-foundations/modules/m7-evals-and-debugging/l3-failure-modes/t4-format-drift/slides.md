---
sourceRefs: [SRC-claude-docs-structured-outputs-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-claude-docs-output-consistency-20261126, SRC-claude-docs-handle-tool-calls-20261031, SRC-claude-docs-stop-reasons-20261031]
id: 7-3-4
title: 形が崩れてくる
takeaway: "出力の形が崩れるなら、構造化出力で必要な形を指定します。"
introduces: [フォーマットのドリフト]
requires: [構造化出力, JSON スキーマ, stop_reason]
header: "Claude Developer資格対策"
---
<!-- _class: lead -->
# 形が崩れてくる
7-3-4
<!-- ノート: 同じ依頼の出力をプログラムで読むと、一部だけ読み取れない場面です。 -->
---
# 集計に取り込めない応答がある
配送記録から配送番号と状態を抜き出します。応答によって項目名が変わったり、前置きが付いたりします。
<!-- ノート: 文章では意味が通っても、決められた項目名で読む集計処理は失敗します。 -->
---
# 形をスキーマで決める
出力の形が崩れるなら、構造化出力で必要な形を指定します。
<!-- ノート: フォーマットのドリフトとは、期待する出力の形から応答が外れることです。プログラムで読むなら、3-2-1 の構造化出力を使います。 -->
---
# 集計で使う項目を固定する
| 必須の項目 | スキーマで指定する形 |
| --- | --- |
| `deliveryId` | 文字列 |
| `status` | `shipped` または `pending` |
<!-- ノート: 読む側と同じ項目名と型を指定します。応答が完了したかは stop_reason で確認してから中身を読みます。 -->
---
<!-- _class: summary -->
# まとめ
出力の形が崩れるなら、構造化出力で必要な形を指定します。
<!-- ノート: 出力の形が崩れるなら、構造化出力で必要な形を指定します。 -->
