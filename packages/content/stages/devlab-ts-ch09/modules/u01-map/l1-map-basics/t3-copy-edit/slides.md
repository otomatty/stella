---
id: 1-1-3
title: コピーに対して登録内容を変える
takeaway: "Map は new Map で複製してから、set で値を上書き・追加し、delete でキーを取り除きます。"
introduces: [Map.set, Map.delete]
requires: [Map]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-constructor-20261209, SRC-mdn-js-map-set-20261209, SRC-mdn-js-map-delete-20261209]
---

<!-- _class: lead -->
# 1-1-3 コピーに対して登録内容を変える

<!-- ノート: 元の表を残して案を作る場面です。 -->

---

# 今の表を残して案を作りたい

現行の部屋一覧は残したままにします。
定員を変え、部屋を取り除いた改修後の案を別に作ります。

<!-- ノート: 元を残して変更するにはどう書くかを問います。 -->

---

# 覚えること

Map は new Map で複製してから、set で値を上書き・追加し、delete でキーを取り除きます。

- `new Map(元の Map)` で、同じ内容の別の Map を作ります。
- `set(キー, 値)` は、値の上書きと組の追加をします。
- `delete(キー)` は、キーの組を取り除きます。

<!-- ノート: 変えるのは複製だけで、元の Map は変わりません。 -->

---

# 複製して set する

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const revised = new Map(capacityByRoom);
revised.set("A1", 8);
console.log(revised.get("A1"), capacityByRoom.get("A1")); // 8 6
```

複製の A1 は 8、元は 6 のままです。

<!-- ノート: set は上書きと追加です。 -->

---

# delete で取り除く

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const revised = new Map(capacityByRoom);
console.log(revised.delete("B2")); // true
console.log(revised.has("B2"), capacityByRoom.has("B2")); // false true
```

元の台帳に B2 は残ります。

<!-- ノート: delete の戻り値は true か false です。 -->

---

<!-- _class: summary -->
# まとめ

Map は new Map で複製してから、set で値を上書き・追加し、delete でキーを取り除きます。

<!-- ノート: Map は new Map で複製してから、set で値を上書き・追加し、delete でキーを取り除きます。 -->
