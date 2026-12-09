---
id: 1-2-1
title: キー・値・組を追加順に取り出す
takeaway: "keys・values・entries と Map 自体の for...of で、キー・値・組を追加した順に取り出せます。"
introduces: [Map.keys, Map.values, Map.entries]
requires: [Map, キー]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-mdn-js-map-keys-20261209, SRC-typescriptbook-builtin-api-map, SRC-mdn-js-spread-syntax-20261209, SRC-mdn-js-map-values-20261209, SRC-mdn-js-for-of-20261209, SRC-mdn-js-map-entries-20261209, SRC-mdn-js-map-set-20261209]
---

<!-- _class: lead -->
# 1-2-1 キー・値・組を追加順に取り出す

<!-- ノート: 番号の一覧と定員の合計と逆引きの表を作る場面です。 -->

---

# 台帳から必要な部分を取り出したい

部屋番号の一覧と、全室の定員の合計を出します。
定員から部屋番号を引く表も作ります。

<!-- ノート: 必要な部分を順に取り出す書き方を問います。 -->

---

# 覚えること

keys・values・entries と Map 自体の for...of で、キー・値・組を追加した順に取り出せます。

- `keys()` はキー、`values()` は値を追加順に返します。
- `entries()` と Map 自体の `for...of` は、`[キー, 値]` の組を渡します。
- `[...]` で広げると配列になります。

<!-- ノート: 取り出す順は、追加した順です。 -->

---

# keys と values

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
console.log([...capacityByRoom.keys()]); // ["A1", "B2"]
let total = 0;
for (const seats of capacityByRoom.values()) { total += seats; }
console.log(total); // 16
```

全室の定員の合計は 16 です。

<!-- ノート: keys と values は追加順です。 -->

---

# 組を受け取って逆引きを作る

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const roomBySeats = new Map<number, string>();
for (const [room, seats] of capacityByRoom) {
  roomBySeats.set(seats, room);
}
console.log(roomBySeats.get(6)); // A1
```

定員をキー、番号を値にします。

<!-- ノート: 組の左右を入れ替えて逆引きを作ります。 -->

---

<!-- _class: summary -->
# まとめ

keys・values・entries と Map 自体の for...of で、キー・値・組を追加した順に取り出せます。

<!-- ノート: keys・values・entries と Map 自体の for...of で、キー・値・組を追加した順に取り出せます。 -->
