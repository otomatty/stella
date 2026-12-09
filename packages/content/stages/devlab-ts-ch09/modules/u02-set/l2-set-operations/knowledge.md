---
title: 候補を合わせる・選ぶ 確認クイズ
sourceRefs: [SRC-typescriptbook-builtin-api-set, SRC-mdn-js-spread-syntax-20261209, SRC-mdn-js-set-has-20261209, SRC-mdn-js-array-filter]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-union -->

```ts
const am = ["R1"];
const pm = ["R1", "R2"];
console.log([...new Set([...am, ...pm])].length);
```

- A. 3
- B. 2
- C. 1

<details>
<summary>解答</summary>

**B** — つないだ配列は `R1`・`R1`・`R2` の 3 件ですが、Set に渡すと R1 は 1 件になります。残るのは R1 と R2 の 2 件です。

</details>

### Q2. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-membership-filter -->

```ts
const left = new Set<string>(["A", "B", "C"]);
const right = new Set<string>(["B", "C", "D"]);
console.log([...left].filter((code) => !right.has(code)));
```

- A. ["A"]
- B. ["D"]
- C. ["A", "D"]

<details>
<summary>解答</summary>

**A** — 左を 1 つずつ見て、右に入っていないものだけを残します。右にしかない D は左を見ていないので出ません。

</details>
