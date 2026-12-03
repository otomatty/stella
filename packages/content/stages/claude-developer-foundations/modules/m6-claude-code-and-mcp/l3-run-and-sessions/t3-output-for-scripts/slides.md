---
sourceRefs: [SRC-claude-code-headless-20261118, SRC-claude-code-headless-unattended-20261126, SRC-claude-code-sdk-result-message-20261203]
id: 6-3-3
title: スクリプトで出力を読む
takeaway: "スクリプトや CI で結果を使うときは、-p の出力を JSON で受け取ります。"
introduces: [出力形式, --output-format]
requires: [対話なしの実行, CI, セッション]
header: "Claude Developer資格対策"
---
<!-- _class: lead -->
# スクリプトで出力を読む
<!-- ノート: -p で対話なしに実行した結果を、後続の処理に渡します。 -->
---
# 夜間の集計が止まった
CI で在庫レポートの要約を作っています。集計用のスクリプトが、出力から要約と費用を取り出せませんでした。
<!-- ノート: 人が読むと意味が分かる文章でも、スクリプトで読むには、どこに何があるかを決めておく必要があります。 -->
---
# 読む相手に合わせて出力形式を選ぶ
スクリプトや CI で結果を使うときは、-p の出力を JSON で受け取ります。

| `--output-format` の値 | 受け取る形 |
| --- | --- |
| `text`（既定） | 人が読むテキスト |
| `json` | 結果と実行情報をまとめた JSON |
| `stream-json` | 進行中に届く、1 行に 1 件の JSON |

<!-- ノート: 出力形式は結果を受け取るときの形です。完了後に集計するなら json、進み具合も処理するなら stream-json を選びます。 -->
---
# 結果の項目を読む
```sh
claude -p "在庫レポートを要約してください" --output-format json
```

- `result` は回答の本文です。
- `total_cost_usd` は米ドルでの推定費用です。
- `subtype` で、成功や予算上限による終了を見分けます。

<!-- ノート: スクリプトは subtype が success のときに result を取り出します。例えば error_max_budget_usd なら、予算上限に達したと記録します。 -->
---
# 途中の出力も行ごとに読む
`stream-json` では、各行の `type` を見て `result` の行を見つけます。
<!-- ノート: 結果の後にも通知が届くことがあります。行の位置に頼らず、種類を見て結果を取り出します。 -->
---
<!-- _class: summary -->
# まとめ
スクリプトや CI で結果を使うときは、-p の出力を JSON で受け取ります。
<!-- ノート: スクリプトや CI で結果を使うときは、-p の出力を JSON で受け取ります。 -->
