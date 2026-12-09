---
id: 2-1-1
title: 同じ値を 1 件にして数える
takeaway: "Set に配列を渡すと同じ値が 1 件になり、size と元の件数を比べると重複を確かめられます。"
introduces: [Set, 集合]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-builtin-api-set, SRC-mdn-js-set-size-20261209, SRC-mdn-js-array-length-20261204]
---

<!-- _class: lead -->
# 2-1-1 同じ値を 1 件にして数える

<!-- ノート: 設備の希望に、同じ項目が何回か届きます。 -->

---

# 設備の種類数を知りたい

設備の希望に、同じ項目が何回か届きます。
必要な設備の種類数を知りたいと思います。

<!-- ノート: 重なった希望をまとめ、重複があったことも確かめるには、どう書けばよいでしょうか。 -->

---

# 覚えること

Set に配列を渡すと同じ値が 1 件になり、size と元の件数を比べると重複を確かめられます。

<!-- ノート: Set に配列を渡すと同じ値が 1 件になり、size と元の件数を比べると重複を確かめられます。 -->

---

# 配列を Set に渡す

```ts
const requests = ["画面", "机", "画面"];
const fixtureCodes = new Set<string>(requests);
console.log(requests.length, fixtureCodes.size); // 3 2
```

`Set` は同じ値を重ねずに持つ入れ物です。配列を渡すと、重なった値は 1 件になります。`size` が Set の件数です。

<!-- ノート: 「画面」の札は 2 枚目から枠を増やしません。件数は 3 から 2 になります。 -->

---

# 重複があったかを確かめる

```ts
const requests = ["画面", "机", "画面"];
const fixtureCodes = new Set<string>(requests);
const repeated = fixtureCodes.size < requests.length;
console.log(repeated); // true
```

Set の `size` が元の配列の `length` より少なければ、重複がありました。

<!-- ノート: 件数の 2 と 3 を比べるだけで、重複を確かめられます。 -->

---

<!-- _class: summary -->
# まとめ

Set に配列を渡すと同じ値が 1 件になり、size と元の件数を比べると重複を確かめられます。

<!-- ノート: Set に配列を渡すと同じ値が 1 件になり、size と元の件数を比べると重複を確かめられます。 -->
