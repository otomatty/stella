---
id: 2-3-2
title: 見た項目を記録して次の判断に使う
takeaway: "見た項目を Set に記録し、has で前に見たかを調べて、飛ばす・止める・残すを切り替えます。"
introduces: []
requires: [Set.has, Set.add]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-builtin-api-set, SRC-mdn-js-set-has-20261209, SRC-mdn-js-set-add-20261209, SRC-mdn-js-continue-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-for-of-20261209, SRC-mdn-js-set-20261209]
---

<!-- _class: lead -->
# 2-3-2 見た項目を記録して次の判断に使う

<!-- ノート: 予約票を前から読み、同じ設備を何度も処理せずに進めたい。 -->

---

# 同じ項目を何度も処理したくない

予約票が前から順に届きます。
同じ設備や予約番号を、何度も処理せずに進めたいと思います。

<!-- ノート: いまの項目を前に見たかを、どう覚えておけばよいでしょうか。 -->

---

# 覚えること

見た項目を Set に記録し、has で前に見たかを調べて、飛ばす・止める・残すを切り替えます。

<!-- ノート: 見た項目を Set に記録し、has で前に見たかを調べて、飛ばす・止める・残すを切り替えます。 -->

---

# 見た項目を記録して飛ばす

```ts
const visitedCodes = new Set<string>();
const chosenCodes: string[] = [];
for (const code of ["R2", "R1", "R2"]) {
  if (visitedCodes.has(code)) continue;
  visitedCodes.add(code);
  chosenCodes.push(code);
}
console.log(chosenCodes); // [ 'R2', 'R1' ]
```

`has` で前に見たかを調べ、見ていれば `continue` で飛ばします。初めての項目だけ `add` で記録して選びます。

<!-- ノート: 3 件目の R2 は飛ばされ、R2 と R1 が残ります。 -->

---

# 同じ判定で止める

```ts
function againCode(codes: string[]): string | undefined {
  const visited = new Set<string>();
  for (const code of codes) {
    if (visited.has(code)) return code;
    visited.add(code);
  }
  return undefined;
}
console.log(againCode(["R2", "R1", "R2"])); // R2
```

同じ `has` の判定で、2 回目に出た項目を `return` できます。最後まで見つからなければ `undefined` を返します。

<!-- ノート: 最初に再登場した項目で止まります。 -->

---

<!-- _class: summary -->
# まとめ

見た項目を Set に記録し、has で前に見たかを調べて、飛ばす・止める・残すを切り替えます。

<!-- ノート: 見た項目を Set に記録し、has で前に見たかを調べて、飛ばす・止める・残すを切り替えます。 -->
