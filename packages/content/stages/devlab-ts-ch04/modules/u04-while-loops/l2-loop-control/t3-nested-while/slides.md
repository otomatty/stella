---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-length-20261204]
id: 4-2-3
title: 外側の反復ごとに集計し直す
takeaway: "部屋が変わるたびに、内側の while で調べた棚の数を 0 から数え直します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-3 外側の反復ごとに集計し直す

<!-- ノート: 町の図書室で、未整理の部屋を 1 室ずつ回って棚を点検します。 -->

---

# 部屋ごとの点検件数を残す

資料室には棚が 3 本、児童室には 2 本あります。
部屋を移るたびに棚を順に点検し、その部屋の件数を記録します。

<!-- ノート: 児童室に入った直後に、その部屋で点検した棚はいくつあるでしょうか。 -->

---

# 覚えること

部屋が変わるたびに、内側の while で調べた棚の数を 0 から数え直します。

<!-- ノート: 外側の while で次の部屋を選びます。内側の while に進む前に 0 を入れておくと、その部屋の棚だけを数えられます。 -->

---

# 部屋の中で棚の集計を始める

```ts
const shelvesByRoom = [3, 2];
const checkedByRoom: number[] = [];
let room = 0;
while (room < shelvesByRoom.length) {
  const shelves = shelvesByRoom[room] ?? 0;
  let checked = 0; // 部屋を選ぶたびに初期化する
  while (checked < shelves) {
    checked++; // この部屋の棚を 1 本点検したと数える
  }
  checkedByRoom.push(checked);
  room++;
}
console.log(checkedByRoom); // => [3, 2]
```

<!-- ノート: この例では配列の各要素に部屋の棚の数を入れています。添字の値が undefined なら、?? 0 で棚 0 本として扱います。資料室では 0 から 3、児童室では 0 から 2 まで数えます。 -->

---

# 2 室目の開始値を確かめる

児童室が選ばれ、内側の `while` に入る直前の `checked` はいくつですか？

- A. 資料室で点検した 3
- B. 児童室の棚の数の 2
- C. 児童室で数え始める 0

参考資料は[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは C です。A の 3 は前の部屋の結果です。B の 2 は今回の上限で、shelves に入ります。C のとおり、checked は今回の部屋で点検した本数なので 0 から始まります。 -->

---

<!-- _class: summary -->
# まとめ

部屋が変わるたびに、内側の while で調べた棚の数を 0 から数え直します。

<!-- ノート: 部屋が変わるたびに、内側の while で調べた棚の数を 0 から数え直します。 -->
