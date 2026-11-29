---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations]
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

# 同じ名前なら省略して書ける

```ts
// 閲覧席が四席ある場合の一覧を表示する
console.log(emptySeats(4));
// => ["空き", "空き", "空き", "空き"]
// 配列の長さを同じ名前の変数で用意する
const length = 4;
// length: length を省略して、四席ぶんを表示する
console.log(Array.from({ length }, () => "空き"));
// => ["空き", "空き", "空き", "空き"]
```

`{ length }` は `{ length: length }` と同じです。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: プロパティ名と変数名が両方 length なら、省略記法で一回だけ書けます。seats という引数名の場合は、プロパティ名と違うので length コロン seats と書きます。 -->

---

<!-- _class: summary -->
# まとめ

Array.from に長さと関数を渡すと、決まった長さの配列を作れます。

<!-- ノート: Array.from に長さと関数を渡すと、決まった長さの配列を作れます。 -->
