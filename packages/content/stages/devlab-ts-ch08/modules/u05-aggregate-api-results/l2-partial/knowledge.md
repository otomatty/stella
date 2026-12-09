---
sourceRefs: [SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-array-push, SRC-mdn-js-array-entries-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 取れた分だけを使うと、何が残りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-failure-policy -->

```ts
const outcomes = await Promise.allSettled([
  Promise.resolve("月の花子"),
  Promise.reject(new Error("会員を取得できません")),
  Promise.resolve("森の次郎"),
]);
const available: string[] = [];
for (const item of outcomes) {
  if (item.status === "fulfilled") available.push(item.value);
}
console.log(available);
```

- A. `["月の花子", "取得失敗", "森の次郎"]`
- B. `["森の次郎", "月の花子"]`
- C. `["月の花子", "森の次郎"]`

<details>
<summary>解答</summary>

**C** — 失敗の位置は結果に含まれますが、ここで追加するのは成功の値だけです。

</details>

### Q2. 取得できなかった会員番号はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-by-position -->

```ts
const ids = [7, 4, 8, 3];
const outcomes = await Promise.allSettled([
  Promise.resolve("会員7"),
  Promise.reject(new Error("会員を取得できません")),
  Promise.resolve("会員8"),
  Promise.reject(new Error("会員を取得できません")),
]);
const missing: number[] = [];
for (const [index, item] of outcomes.entries()) {
  const id = ids[index];
  if (id !== undefined && item.status === "rejected") missing.push(id);
}
console.log(missing);
```

- A. `[4, 3]`
- B. `[1, 3]`
- C. `[7, 8]`

<details>
<summary>解答</summary>

**A** — 失敗した位置は 1 と 3 です。元の配列の同じ位置にある会員番号 4 と 3 を追加します。

</details>
