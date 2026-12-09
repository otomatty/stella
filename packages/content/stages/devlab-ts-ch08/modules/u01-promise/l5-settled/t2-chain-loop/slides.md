---
id: 1-5-2
title: 関数の列を順番に then でつなぐ
takeaway: "for で手続きを一つずつ then につなぎ、最後の Promise から結果を受け取ります。"
introduces: []
requires: [Promise, Promise.resolve, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-using-promises-20261209, SRC-mdn-js-promise-then-20261208, SRC-mdn-js-promise-resolve-20261208]
---

<!-- _class: lead -->
# 1-5-2 関数の列を順番に then でつなぐ

<!-- ノート: 貸出の手続きを、決まった順に 1 つずつ通したい。 -->

---

# 順番の決まった列

貸出の手続きを、決まった順に 1 つずつ通したい。手続きの数は決まっていない。

<!-- ノート: 関数の配列を、前から順に Promise でつなぐには、どう書けばよいでしょうか。 -->

---

# 覚えること

for で手続きを一つずつ then につなぎ、最後の Promise から結果を受け取ります。

<!-- ノート: for で手続きを一つずつ then につなぎ、最後の Promise から結果を受け取ります。 -->

---

# 手続きの列をつなぐ

```ts
const steps: ((copies: number) => number)[] = [
  (copies) => copies + 1,
  (copies) => copies * 2,
];
const start = 3;
let current = Promise.resolve(start);
for (const step of steps) {
  current = current.then(step);
}
current.then((copies) => console.log(copies)); // 8
```

3 冊から始めて、1 冊足してから 2 倍にすると、8 冊になります。問20も `for` 文でつなげます。

<!-- ノート: ループの一周ごとに、直前の票の続きを登録します。 -->

---

<!-- _class: summary -->
# まとめ

for で手続きを一つずつ then につなぎ、最後の Promise から結果を受け取ります。

<!-- ノート: for で手続きを一つずつ then につなぎ、最後の Promise から結果を受け取ります。 -->
