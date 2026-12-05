---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-function-declaration]
id: 4-1-1
title: 引数に既定値を書く
takeaway: "引数の右に = と既定値を書くと、呼び出しでその引数を省略できます。"
introduces: [デフォルト引数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 引数に既定値を書く

<!-- ノート: 町の図書室の端末で、手続きを受け付ける窓口を案内します。 -->

---

# ふだんは北の窓口を案内する

通常の手続きは北の窓口で受け付けます。
南の窓口へ案内する日もあります。

<!-- ノート: 通常の日は窓口を入力する手間を省きたいところです。南へ案内する日も同じ関数を使うには、どこに北と書いておけばよいでしょうか。 -->

---

# 覚えること

引数の右に = と既定値を書くと、呼び出しでその引数を省略できます。

省略したときに使う値を受け取り側で指定する書き方を、デフォルト引数と呼びます。

<!-- ノート: 関数を定義する行で、引数の名前の右に等号と値を書きます。窓口を指定しないときは、そこで決めた値を使います。 -->

---

# 通常の窓口を引数に書く

```ts
function showDesk(deskCode = "北"): string {
  return `${deskCode}窓口へ`; // 窓口の案内を作る
}
console.log(showDesk()); // => 北窓口へ
console.log(showDesk("南")); // => 南窓口へ
```

<!-- ノート: かっこの中に何も書かずに呼ぶと、deskCode に「北」が入ります。「南」を渡すと、その値を使って「南窓口へ」を返します。 -->

---

# 引数と戻り値の型を書く位置を確かめる

| 呼び出し | `deskCode` に入る値 | 戻り値 |
| --- | --- | --- |
| `showDesk()` | 北 | 北窓口へ |
| `showDesk("南")` | 南 | 南窓口へ |

型注釈も書く場合は `deskCode: string = "北"` の順です。この例では、既定値から `string` と分かるため、引数に `: string` を足すと受講環境の lint で止まります。

参考資料は[サバイバルTypeScriptの「デフォルト引数」](https://typescriptbook.jp/reference/functions/default-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: この例では、閉じかっこの右の string だけを残します。この型注釈は関数が案内を文字列で返すことを示します。 -->

---

<!-- _class: summary -->
# まとめ

引数の右に = と既定値を書くと、呼び出しでその引数を省略できます。

<!-- ノート: 引数の右にイコールと既定値を書くと、呼び出しでその引数を省略できます。 -->
