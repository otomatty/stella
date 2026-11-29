---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-from]
id: 5-2-5
title: 同じ値を並べた配列を作る
takeaway: "Array.from に長さと関数を渡すと、決まった長さの配列を作れます。"
introduces: ["Array.from"]
requires: ["アロー関数","要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-5 同じ値を並べた配列を作る

<!-- ノート: 町の図書室で、閲覧席の数だけ空き状況を用意します。 -->

---

# 席の数に合わせて一覧を作りたい

開室前の閲覧席は、すべて「空き」です。
四席なら、一覧にも「空き」を四つ並べます。
席が増えたときも、同じ文字を一つずつ書く必要があるでしょうか。

<!-- ノート: 席の数は部屋によって違います。数に合わせた長さの配列を作り、どの席にも最初は空きという文字列を入れます。 -->

---

# 覚えること

Array.from に長さと関数を渡すと、決まった長さの配列を作れます。

<!-- ノート: Array.from は、ここでは length を持つオブジェクトから配列を作るために使います。一つ目に長さ、二つ目に各要素の値を返す関数を渡します。丸かっこが空のアロー関数は、引数を受け取らずに空きという値を返します。 -->

---

# 席の数を受け取って作る

```ts
// 四席ぶんの空き状況を作って表示する
console.log(Array.from({ length: 4 }, () => "空き"));
// => ["空き", "空き", "空き", "空き"]
// 席の数を受け取って、空き状況の一覧を返す関数
function emptySeats(seats: number): string[] {
  // 席の数を長さにし、各要素を「空き」にする
  return Array.from({ length: seats }, () => "空き");
}
```

<!-- ノート: length は作る配列の長さです。関数 emptySeats では引数 seats の値を length に入れています。長さが四なら、空きを返す関数を四回呼んで四つの要素を作ります。 -->

---

# 変数で長さを指定する

```ts
// 配列の長さを変数で用意する
const size = 4;
// length に size の値を入れ、四席ぶんを表示する
console.log(Array.from({ length: size }, () => "空き"));
// => ["空き", "空き", "空き", "空き"]
```

`{ length: size }` は、`length` プロパティに変数 `size` の値を入れています。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)、[MDN: Array.from()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/from)です。説明とコード例は教材用に作成しています。

<!-- ノート: size に席の数を入れ、length コロン size と書いて配列の長さを指定します。size が四なので、空きという文字列が四つ並びます。 -->

---

<!-- _class: summary -->
# まとめ

Array.from に長さと関数を渡すと、決まった長さの配列を作れます。

<!-- ノート: Array.from に長さと関数を渡すと、決まった長さの配列を作れます。 -->
