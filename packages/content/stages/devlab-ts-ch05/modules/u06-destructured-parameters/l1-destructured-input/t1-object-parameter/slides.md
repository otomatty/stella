---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects]
id: 6-1-1
title: 引数からプロパティを取り出す
takeaway: "分割代入引数を使うと、受け取ったオブジェクトのプロパティを関数の入口で取り出せます。"
introduces: [分割代入引数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-1 引数からプロパティを取り出す

<!-- ノート: 町の図書室で、返却された資料の棚番号を表示します。 -->

---

# 返却先には棚番号を表示する

資料の情報が一つのオブジェクトに入っています。返却先の表示には棚番号を使います。

<!-- ノート: 貸出の記録には棚番号などが入っています。返却先を知らせる画面では、棚番号を表示します。 -->

---

# 覚えること

分割代入引数を使うと、受け取ったオブジェクトのプロパティを関数の入口で取り出せます。

<!-- ノート: 関数の引数を書く位置で分割代入する形を、分割代入引数と呼びます。波かっこに取り出すキーを書き、その右にオブジェクト全体の型を書きます。 -->

---

# 棚番号を入口で取り出す

```ts
function showShelf({ shelfCode }: { shelfCode: string }): string {
  return shelfCode; // 受け取った棚番号を返す
}
const atlas = { shelfCode: "A1" };
const guide = { shelfCode: "B2" };
console.log(showShelf(atlas)); // => A1
console.log(showShelf(guide)); // => B2
```

<!-- ノート: A1 の入ったオブジェクトを渡すと、取り出した値が shelfCode に入り、本体でその変数を読めます。 -->

---

# 同じキーから棚番号を読む

| 呼び出し | `shelfCode` に入る値 | 戻り値 |
| --- | --- | --- |
| `showShelf(atlas)` | A1 | A1 |
| `showShelf(guide)` | B2 | B2 |

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 左の波かっこは値の取り出し方、右の波かっこは受け取る値の型です。ほかにも読む項目があれば、取り出すキーをカンマで並べ、型にも各項目を書きます。 -->

---

<!-- _class: summary -->
# まとめ

分割代入引数を使うと、受け取ったオブジェクトのプロパティを関数の入口で取り出せます。

<!-- ノート: 分割代入引数を使うと、受け取ったオブジェクトのプロパティを関数の入口で取り出せます。 -->
