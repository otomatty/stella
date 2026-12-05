---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-string]
id: 6-2-2
title: 同じキーを別々の変数で受ける
takeaway: "分割代入でキーの右に別名を書くと、同じキーの値を引数ごとに区別できます。"
introduces: []
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-2 同じキーを別々の変数で受ける

<!-- ノート: 町の図書室で、資料の移動元と移動先の棚を札に表示します。 -->

---

# 棚の記録にはどちらも同じキーがある

移動元にも移動先にも棚の記録があります。どちらの記録でも棚を表すキーは `shelfCode` です。

<!-- ノート: 移動の案内札は、いまの棚から新しい棚へ向かう順に読みます。 -->

---

# 覚えること

分割代入でキーの右に別名を書くと、同じキーの値を引数ごとに区別できます。

<!-- ノート: 波かっこの中のコロンは、左のキーから読んだ値を右の変数に入れる指定です。型注釈は波かっこのあとに書きます。 -->

---

# 移動元と移動先に別名を付ける

```ts
function moveTag(
  { shelfCode: from }: { shelfCode: string },
  { shelfCode: to }: { shelfCode: string },
): string {
  return `${from}→${to}`; // 移動元から移動先の順に並べる
}
const kids = { shelfCode: "児" };
const archive = { shelfCode: "資" };
console.log(moveTag(kids, archive)); // => 児→資
console.log(moveTag(archive, kids)); // => 資→児
```

<!-- ノート: 一つ目の shelfCode は from、二つ目は to に入ります。呼び出す側で使うキーは両方とも shelfCode です。 -->

---

# 引数の順番で移動の向きが決まる

| 呼び出し | `from` | `to` | 戻り値 |
| --- | --- | --- | --- |
| `moveTag(kids, archive)` | 児 | 資 | 児→資 |
| `moveTag(archive, kids)` | 資 | 児 | 資→児 |

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)、[サバイバルTypeScriptの「オブジェクトの分割代入」](https://typescriptbook.jp/reference/values-types-variables/object/destructuring-assignment-from-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: 分割する引数のあとには、ほかの引数も書けます。例えば札の区切りを別に受けるなら、後ろの引数に既定値も置けます。 -->

---

<!-- _class: summary -->
# まとめ

分割代入でキーの右に別名を書くと、同じキーの値を引数ごとに区別できます。

<!-- ノート: 分割代入でキーの右に別名を書くと、同じキーの値を引数ごとに区別できます。 -->
