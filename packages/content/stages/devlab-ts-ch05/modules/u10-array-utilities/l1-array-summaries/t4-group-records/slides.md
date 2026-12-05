---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-statements-for-of, SRC-mdn-js-nullish-coalescing-assignment-20261205, SRC-mdn-js-string-function, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-array-map-20261203]
id: 10-1-4
title: 同じキーの記録をまとめる
takeaway: "部屋番号をキーにして、同じ部屋の閲覧席の記録を一つの配列に集めます。"
introduces: []
requires: [??=]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-1-4 同じキーの記録をまとめる

<!-- ノート: 図書室で、部屋ごとの閲覧席を調べます。 -->

---

# 部屋ごとに席の一覧が必要になる

部屋 21 の窓側、部屋 34 の入口側、部屋 21 の奥と、記録が交互に届きます。
部屋 21 の席をまとめて確認したいとき、どんな形にしておくとよいでしょうか。

<!-- ノート: 同じ部屋の記録が、元の配列では離れています。部屋番号を指定すれば、まとめて読める形を作ります。 -->

---

# 覚えること

部屋番号をキーにして、同じ部屋の閲覧席の記録を一つの配列に集めます。

<!-- ノート: 部屋番号をキーにしたオブジェクトを用意します。一つのキーに、一つの配列を持たせます。 -->

---

# 最初の記録で部屋の配列を用意する

```ts
type SeatLog = { roomCode: number; seatLabel: string };
function roomSeats(logs: readonly SeatLog[]): { [room: string]: SeatLog[] } {
  const rooms: { [room: string]: SeatLog[] } = {};
  for (const log of logs) {
    (rooms[String(log.roomCode)] ??= []).push(log); // 初回に配列を作る
  }
  return rooms;
}
const logs = [
  { roomCode: 21, seatLabel: "窓側" },
  { roomCode: 34, seatLabel: "入口側" },
  { roomCode: 21, seatLabel: "奥" },
];
console.log(roomSeats(logs)["21"]?.map((s) => s.seatLabel)); // => ["窓側", "奥"]
```

<!-- ノート: 番号を文字列にしてキーにします。21 が初めて現れたときは空の配列を作り、二度目は同じ配列に足します。 -->

---

# 部屋番号で記録を引く

| キー | その配列の席 |
| --- | --- |
| `"21"` | 窓側、奥 |
| `"34"` | 入口側 |

記録の件数だけが必要なら、部屋ごとに数を持ち、各記録を読むたびに 1 を足せます。

参考資料は[サバイバルTypeScriptのインデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)、[for-of 文](https://typescriptbook.jp/reference/statements/for-of)、[MDN の ??=](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)です。説明とコード例は教材用に作成しています。

<!-- ノート: 並べるのは新しく作った部屋ごとの配列です。入力の席を読み取って格納するので、元の記録や配列の並びは変わりません。 -->

---

<!-- _class: summary -->
# まとめ

部屋番号をキーにして、同じ部屋の閲覧席の記録を一つの配列に集めます。

<!-- ノート: 部屋番号をキーにして、同じ部屋の閲覧席の記録を一つの配列に集めます。 -->
