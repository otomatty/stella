---
id: 1-1-1
title: キーと値の組から Map を作る
takeaway: "番号と定員の組の配列を new Map に渡すと、番号で定員を引ける Map ができます。"
introduces: [Map, キー, size]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-constructor-20261209, SRC-mdn-js-map-size-20261209]
---

<!-- _class: lead -->
# 1-1-1 キーと値の組から Map を作る

<!-- ノート: 部屋番号と定員を対にして持つ形を作ります。 -->

---

# 部屋の定員を番号で引きたい

会議室の台帳には、番号 A1 は 6 人、B2 は 10 人と書いてあります。
番号と定員の組を、番号ごとに引ける形で持ちます。

<!-- ノート: 番号と定員の組を、番号ごとに引ける形でどう持つかを問います。 -->

---

# 覚えること

番号と定員の組の配列を new Map に渡すと、番号で定員を引ける Map ができます。

- `Map` は、キーと値の組を持つ入れ物です。
- 組の配列を `new Map` に渡して作ります。
- `size` は組の件数です。組を渡さないと空で、`size` は 0 です。

<!-- ノート: キーは番号、値は定員です。同じキーは 1 つだけです。 -->

---

# 組の配列から Map を作る

```ts
const rooms: [string, number][] = [
  ["A1", 6],
  ["B2", 10],
];
const capacityByRoom = new Map<string, number>(rooms);
```

`Map<string, number>` は、キーが文字列、値が数の Map です。

<!-- ノート: 配列 rooms の組を渡して Map を作ります。 -->

---

# 件数を size で読む

```ts
const capacityByRoom = new Map<string, number>([
  ["A1", 6],
  ["B2", 10],
]);
console.log(capacityByRoom.size); // 2
const empty = new Map<string, number>();
console.log(empty.size); // 0
```

空の Map の `size` は 0 です。

<!-- ノート: size は組の件数です。 -->

---

<!-- _class: summary -->
# まとめ

番号と定員の組の配列を new Map に渡すと、番号で定員を引ける Map ができます。

<!-- ノート: 番号と定員の組の配列を new Map に渡すと、番号で定員を引ける Map ができます。 -->
