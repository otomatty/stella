---
title: つなぐ・待ってから決める 確認クイズ
sourceRefs: [SRC-mdn-js-promise-then-20261208, SRC-mdn-api-window-set-timeout-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次の約束から届く値は何ですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-return-throw -->

```ts
const copies = Promise.resolve(2);
const total = copies.then((count) => Promise.resolve(count + 3));
total.then((count) => console.log(count));
```

- A. 元の冊数の `2`
- B. 追加した冊数の `3`
- C. 足し合わせた冊数の `5`

<details>
<summary>解答</summary>

**C** — `then` に渡した関数が約束を返すと、次の約束はその結果を受け取ります。この例では足し合わせた冊数が届きます。

</details>

### Q2. 返却の記録は、どの順で出ますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-new-promise -->

```ts
console.log("受付");
setTimeout(() => console.log("返却"), 300);
console.log("次へ");
```

- A. 受付、返却、次へ
- B. 返却、受付、次へ
- C. 受付、次へ、返却

<details>
<summary>解答</summary>

**C** — 返却を約 0.3 秒後に予約し、続けて「次へ」を記録します。その後で予約した関数が動きます。

</details>
