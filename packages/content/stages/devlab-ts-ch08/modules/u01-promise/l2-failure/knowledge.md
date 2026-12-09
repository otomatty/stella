---
title: 失敗を扱う 確認クイズ
sourceRefs: [SRC-mdn-js-promise-catch-20261209, SRC-typescriptbook-asynchronous-promise, SRC-mdn-js-promise-finally-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-catch -->

```ts
const copies = Promise.resolve(4).catch(() => 0);
copies.then((count) => console.log(count));
```

- A. 代わりの 0
- B. 数字の 4
- C. 失敗の理由

<details>
<summary>解答</summary>

**B** — 最初の約束は成功しています。`catch` に渡した関数は動かず、元の 4 が次に届きます。

</details>

### Q2. 貸出が失敗したときの記録順はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-finally -->

```ts
Promise.reject(new Error("貸出中です"))
  .finally(() => console.log("受付終了"))
  .catch(() => console.log("貸出中"));
```

- A. 「貸出中」「受付終了」の順
- B. 「受付終了」だけ
- C. 「受付終了」「貸出中」の順

<details>
<summary>解答</summary>

**C** — `finally` の記録が先に実行されます。後片付けが正常に終わるため、元の失敗が `catch` に届きます。

</details>
