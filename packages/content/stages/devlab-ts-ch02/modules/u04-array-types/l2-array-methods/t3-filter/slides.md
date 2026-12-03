---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-filter]
id: 4-2-3
title: 条件に合う要素だけを残す
takeaway: "filter に真偽値を返す関数を渡すと、true を返した要素だけの新しい配列を作ります。"
introduces: ["filter"]
requires: ["アロー関数", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-3 条件に合う要素だけを残す

<!-- ノート: 町の図書室で、貸出が 10 冊以上あった日の冊数を調べます。 -->

---

# 貸出が多かった日の冊数を残したい

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
```

3 日分すべての記録から、10 冊以上の日の冊数だけを取り出したい場面です。

<!-- ノート: 日ごとの貸出冊数が並んでいます。元の記録は残して、10 冊以上という条件に合う冊数だけを別に並べます。 -->

---

# 覚えること

filter に真偽値を返す関数を渡すと、true を返した要素だけの新しい配列を作ります。

<!-- ノート: filter に、true か false を返す関数を渡します。それぞれの要素で関数を呼び、true になった要素だけを元の順番で残します。 -->

---

# 10 冊以上の要素を残す

```ts
// 貸出冊数を受け取って、10 冊以上の冊数だけを返す関数
function busyCounts(counts: readonly number[]): number[] {
  // 条件に合った要素だけの新しい配列を返す
  return counts.filter((count) => count >= 10);
}
// 10 冊以上あった日の冊数を表示する
console.log(busyCounts([12, 8, 15]));
// => [12, 15]
```

<!-- ノート: count が 10 以上なら true、それ以外なら false になります。残すのは true という値ではなく、条件に合った元の要素です。戻り値は number の配列型です。 -->

---

# 三つの要素を確かめる

`12 >= 10` は `true`、`8 >= 10` は `false`、`15 >= 10` は `true` です。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 貸出冊数を受け取って、10 冊以上の冊数だけを返す関数
function busyCounts(counts: readonly number[]): number[] {
  // 条件に合った要素だけの新しい配列を返す
  return counts.filter((count) => count >= 10);
}
// 条件に合った冊数を表示する
console.log(busyCounts(counts));
// => [12, 15]
// 元の貸出冊数が変わらないことを確かめる
console.log(counts);
// => [12, 8, 15]
```

合う要素が一つも無ければ、空の配列 `[]` になります。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 12 と 15 が残り、8 は新しい配列に入りません。元の counts には 8 も残っています。どの要素でも false になった場合は、何も入っていない配列を返します。 -->

---

<!-- _class: summary -->
# まとめ

filter に真偽値を返す関数を渡すと、true を返した要素だけの新しい配列を作ります。

<!-- ノート: filter に真偽値を返す関数を渡すと、true を返した要素だけの新しい配列を作ります。 -->
