---
id: 1-2-3
title: 同じキーの現在値に足す
takeaway: "同じキーの記録が来るたびに、get で今の値を読み、足した値を同じキーに set します。"
introduces: []
requires: [Map.get, Map.set]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-mdn-js-map-get-20261209, SRC-mdn-js-map-set-20261209, SRC-typescriptbook-builtin-api-map]
---

<!-- _class: lead -->
# 1-2-3 同じキーの現在値に足す

<!-- ノート: 部屋ごとの集計の場面です。 -->

---

# 部屋ごとに記録をまとめたい

予約の記録が、部屋ごとに届きます。
利用回数と予約の時刻を、部屋ごとにまとめます。

<!-- ノート: 同じ部屋の記録に足す書き方を問います。 -->

---

# 覚えること

同じキーの記録が来るたびに、get で今の値を読み、足した値を同じキーに set します。

- `get(キー) ?? 0` で今の件数を読みます。
- 足した値を、同じキーに `set` します。
- 値が配列なら、無いときは空の配列を作って `push` します。

<!-- ノート: Map には同じキーが 1 つだけなので、足した値で置き換わります。 -->

---

# 件数に 1 を足す

```ts
const requestsByRoom = new Map<string, number>();
for (const room of ["A1", "B2", "A1"]) {
  const current = requestsByRoom.get(room) ?? 0;
  requestsByRoom.set(room, current + 1);
}
console.log(requestsByRoom.get("A1")); // 2
```

A1 は 2、B2 は 1 になります。

<!-- ノート: 今の値を読んで足し、戻します。 -->

---

# 時刻の配列をためる

```ts
const requests: [string, number][] = [["A1", 9], ["B2", 10], ["A1", 11]];
const hoursByRoom = new Map<string, number[]>();
for (const [room, hour] of requests) {
  const hours = hoursByRoom.get(room) ?? [];
  hours.push(hour);
  hoursByRoom.set(room, hours);
}
console.log(hoursByRoom.get("A1")); // [9, 11]
```

A1 の配列は 9 と 11 です。

<!-- ノート: 配列は無いときだけ作ります。 -->

---

<!-- _class: summary -->
# まとめ

同じキーの記録が来るたびに、get で今の値を読み、足した値を同じキーに set します。

<!-- ノート: 同じキーの記録が来るたびに、get で今の値を読み、足した値を同じキーに set します。 -->
