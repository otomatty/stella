---
id: 1-3-1
title: 組を選び直して別の Map にする
takeaway: "Map を組の配列に広げ、filter や map で選び直して、new Map に渡すと別の Map を作れます。"
introduces: []
requires: [Map]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-mdn-js-spread-syntax-20261209, SRC-mdn-js-map-constructor-20261209]
---

<!-- _class: lead -->
# 1-3-1 組を選び直して別の Map にする

<!-- ノート: 条件や計算を組に当てて別の表を作る場面です。 -->

---

# 元の表から別の表を作りたい

定員が 8 人以上の部屋だけの表を作ります。
机の配置を変えた場合の、定員を 2 倍にした表も作ります。

<!-- ノート: 元の表を残して別の Map を作る書き方を問います。 -->

---

# 覚えること

Map を組の配列に広げ、filter や map で選び直して、new Map に渡すと別の Map を作れます。

- `[...map]` で、組の配列に広げます。
- `filter` で組を選び、`map` で組を作り直します。
- 組の配列を `new Map` に渡して、別の Map にします。

<!-- ノート: 元の Map は変わりません。map で返す組にはタプルの型を書きます。 -->

---

# 組を選んで別の Map にする

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const kept = [...capacityByRoom].filter((entry) => entry[1] >= 8);
const large = new Map(kept);
console.log(large.size, capacityByRoom.size); // 1 2
```

B2 だけの表ができます。

<!-- ノート: filter で組を選びます。 -->

---

# 組を作り直して別の Map にする

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const grown = [...capacityByRoom].map(([room, seats]): [string, number] => {
  return [room, seats * 2];
});
console.log(new Map(grown).get("B2")); // 20
```

返す組にはタプルの型を書きます。

<!-- ノート: map で組を作り直します。 -->

---

<!-- _class: summary -->
# まとめ

Map を組の配列に広げ、filter や map で選び直して、new Map に渡すと別の Map を作れます。

<!-- ノート: Map を組の配列に広げ、filter や map で選び直して、new Map に渡すと別の Map を作れます。 -->
