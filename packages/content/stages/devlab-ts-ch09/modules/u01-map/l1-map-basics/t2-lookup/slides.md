---
id: 1-1-2
title: キーから値や登録の有無を調べる
takeaway: "get はキーの値か undefined を返し、has はキーが登録されているかを真偽値で返します。"
introduces: [Map.get, Map.has]
requires: [Map, キー]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-mdn-js-map-get-20261209, SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-has-20261209]
---

<!-- _class: lead -->
# 1-1-2 キーから値や登録の有無を調べる

<!-- ノート: 部屋の定員と登録の有無を調べる場面です。 -->

---

# 定員と登録の有無を調べたい

指定された部屋の定員を、台帳で調べます。
その部屋が登録済みかも知りたいと考えます。

<!-- ノート: 番号から定員と登録の有無をどう調べるかを問います。 -->

---

# 覚えること

get はキーの値か undefined を返し、has はキーが登録されているかを真偽値で返します。

- `get(キー)` は、登録された値を返します。
- 登録がなければ `undefined` で、`?? 0` で値を補えます。
- `has(キー)` は、登録の有無を `true` か `false` で返します。

<!-- ノート: 値が 0 でも、登録があれば has は true です。 -->

---

# get で値を引く

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
console.log(capacityByRoom.get("B2")); // 10
console.log(capacityByRoom.get("C3")); // undefined
```

登録のないキーは `undefined` です。

<!-- ノート: get の結果は値か undefined です。 -->

---

# ?? と has

```ts
const capacityByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
console.log(capacityByRoom.get("C3") ?? 0); // 0
console.log(capacityByRoom.has("C3")); // false
```

`has` は登録の有無を調べます。

<!-- ノート: ?? で補い、has で有無を確かめます。 -->

---

<!-- _class: summary -->
# まとめ

get はキーの値か undefined を返し、has はキーが登録されているかを真偽値で返します。

<!-- ノート: get はキーの値か undefined を返し、has はキーが登録されているかを真偽値で返します。 -->
