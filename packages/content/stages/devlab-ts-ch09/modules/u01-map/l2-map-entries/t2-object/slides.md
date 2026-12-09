---
id: 1-2-2
title: Map とオブジェクトを組で行き来する
takeaway: "Object.fromEntries で組をオブジェクトにし、Object.entries と new Map で Map に戻せます。"
introduces: [Object.fromEntries]
requires: [Map]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-object-from-entries-20261209, SRC-mdn-js-object-entries-20261203, SRC-mdn-js-map-constructor-20261209]
---

<!-- _class: lead -->
# 1-2-2 Map とオブジェクトを組で行き来する

<!-- ノート: Map とオブジェクトを行き来する場面です。 -->

---

# 定員表を受け渡して、また検索したい

定員表をオブジェクトで受け渡します。
受け取った側でも、番号から定員を引きます。

<!-- ノート: 組を保って 2 つの形を行き来する書き方を問います。 -->

---

# 覚えること

Object.fromEntries で組をオブジェクトにし、Object.entries と new Map で Map に戻せます。

- `Object.fromEntries(Map)` は、組をプロパティにしたオブジェクトを作ります。
- `Object.entries(オブジェクト)` は、組の配列を返します。
- その配列を `new Map` に渡すと、Map に戻ります。

<!-- ノート: ここでは、文字列のキーの定員表だけを扱います。 -->

---

# Map からオブジェクトへ

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const roomSheet = Object.fromEntries(capacityByRoom);
console.log(roomSheet.B2); // 10
```

A1 と B2 がプロパティになります。

<!-- ノート: fromEntries は組をオブジェクトにします。 -->

---

# オブジェクトから Map へ

```ts
const roomSheet = { A1: 6, B2: 10 };
const lookup = new Map(Object.entries(roomSheet));
console.log(lookup.get("B2")); // 10
```

組の配列を `new Map` に渡します。

<!-- ノート: entries と new Map で戻します。 -->

---

<!-- _class: summary -->
# まとめ

Object.fromEntries で組をオブジェクトにし、Object.entries と new Map で Map に戻せます。

<!-- ノート: Object.fromEntries で組をオブジェクトにし、Object.entries と new Map で Map に戻せます。 -->
