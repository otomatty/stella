---
sourceRefs: [SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-using-promises-20261209, SRC-mdn-js-promise-then-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 結果を見分ける式はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-all-settled -->

```ts
const closedBranch = Promise.reject(new Error("閉館"));
Promise.allSettled([closedBranch]).then((entries) => {
  for (const entry of entries) console.log(entry.status);
});
```

- A. `entry.status === "fulfilled"` なら失敗
- B. `entry.status === "rejected"` なら成功
- C. `entry.status === "rejected"` なら失敗

<details>
<summary>解答</summary>

**C** — `status` が `"rejected"` なら失敗です。その分岐では `reason` を読めます。成功した分岐では `value` を読めます。

</details>

### Q2. 二つの手続きが終わると、何冊になりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-chain-loop -->

```ts
const changes: ((copies: number) => number)[] = [
  (copies) => copies - 2,
  (copies) => copies * 3,
];
let current = Promise.resolve(6);
for (const change of changes) {
  current = current.then(change);
}
current.then((copies) => console.log(copies));
```

- A. 12 冊
- B. 16 冊
- C. 18 冊

<details>
<summary>解答</summary>

**A** — 最初の手続きで 6 冊から 2 冊を引きます。直前の結果の 4 冊を次の手続きに渡し、3 倍すると 12 冊です。

</details>
