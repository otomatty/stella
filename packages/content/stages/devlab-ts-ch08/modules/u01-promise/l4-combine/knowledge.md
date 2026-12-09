---
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-race-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 冊数はどの順に並びますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-all -->

```ts
const central = new Promise<number>((resolve) => {
  setTimeout(() => resolve(7), 300);
});
const branch = Promise.resolve(4);
Promise.all([central, branch]).then((counts) => {
  console.log(JSON.stringify(counts));
});
```

- A. `[7, 4]`
- B. `[4, 7]`
- C. `[4, 4]`

<details>
<summary>解答</summary>

**A** — 分館の 4 が先に届きます。配列の位置は渡した順で決まり、中央の 7 が先頭に入ります。

</details>

### Q2. 最初に失敗が届くと何を記録しますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-race -->

```ts
const central = new Promise<string>((resolve) => {
  setTimeout(() => resolve("中央で受取"), 300);
});
const branch = Promise.reject(new Error("分館は閉館"));
Promise.race([central, branch]).then(
  (place) => console.log(place),
  () => console.log("照会失敗"),
);
```

- A. 「中央で受取」だけ
- B. 「照会失敗」だけ
- C. 両方の結果を一度ずつ

<details>
<summary>解答</summary>

**B** — 分館の失敗が先に決まります。後から中央の返事が届いても、まとめた約束の結果は変わりません。

</details>
