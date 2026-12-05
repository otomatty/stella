---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-return-20261119, SRC-mdn-js-destructuring-20261205]
id: 6-2-1
title: 残りを配列で受ける
takeaway: "仮引数を [先頭, ...残り] の形で書くと、先頭の値とそれ以降の配列を取り出せます。"
introduces: []
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-1 残りを配列で受ける

<!-- ノート: 町の図書室で、受付券を呼び出す順に並べます。 -->

---

# 次の券と待ち一覧を分けて表示する

受付券が A、B、C の順に並んでいます。次に呼ぶ券は一枚で、それより後ろは待ち一覧に載せます。

<!-- ノート: 受付では次に呼ぶ券を一枚表示し、残りは待ち一覧に表示します。 -->

---

# 覚えること

仮引数を [先頭, ...残り] の形で書くと、先頭の値とそれ以降の配列を取り出せます。

<!-- ノート: 仮引数の角かっこでは、先頭を受け取る変数を書いてから、残りの変数に ... を付けます。 -->

---

# 先頭以降の券を別の配列に集める

```ts
function queue(
  [next, ...waiting]: readonly string[],
): { next: string | undefined; waiting: string[] } {
  return { next, waiting }; // 呼ぶ券と待ち一覧を分ける
}
console.log(queue(["A", "B", "C"])); // => { next: "A", waiting: ["B", "C"] }
console.log(queue([])); // => { next: undefined, waiting: [] }
```

<!-- ノート: この関数に渡す引数は配列一つです。...waiting はその配列の二番目以降を、新しい配列にまとめます。 -->

---

# 空の待ち列も確かめる

| 呼び出し | `next` | `waiting` |
| --- | --- | --- |
| `queue(["A", "B", "C"])` | A | `["B", "C"]` |
| `queue([])` | `undefined` | `[]` |

券が一枚だけのときも、待ち一覧は空配列になります。

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)、[サバイバルTypeScriptの「配列の分割代入」](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 先頭の券がなければ next は undefined です。残りを集める waiting は、件数が 0 でも配列です。 -->

---

<!-- _class: summary -->
# まとめ

仮引数を [先頭, ...残り] の形で書くと、先頭の値とそれ以降の配列を取り出せます。

<!-- ノート: 仮引数を [先頭, ...残り] の形で書くと、先頭の値とそれ以降の配列を取り出せます。 -->
