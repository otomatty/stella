---
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-array-map-20261203, SRC-mdn-js-promise-all-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 一覧はどの形になりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-shape-one -->

```ts
const reply = Promise.resolve([{ title: "夜の図鑑" }, { title: "橋の地図" }]);
const loans = await reply;
console.log(loans.map((loan) => loan.title));
```

- A. `["夜の図鑑", "橋の地図"]`
- B. `["橋の地図", "夜の図鑑"]`
- C. `["夜の図鑑", "夜の図鑑"]`

<details>
<summary>解答</summary>

**A** — 一覧を待ってから、元の並びで一件ずつ題名を取り出します。

</details>

### Q2. 会員名はどの順に並びますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-at-once -->

```ts
const moon = new Promise<string>((resolve) => {
  setTimeout(() => resolve("月の花子"), 300);
});
const river = Promise.resolve("川の太郎");
console.log(await Promise.all([moon, river]));
```

- A. `["川の太郎", "月の花子"]`
- B. `["月の花子", "川の太郎"]`
- C. `["川の太郎", "川の太郎"]`

<details>
<summary>解答</summary>

**B** — 川の太郎が先に届きます。結果は渡した順なので、月の花子が先頭です。

</details>
