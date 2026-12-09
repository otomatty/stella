---
sourceRefs: [SRC-mdn-js-promise-then-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 新しい約束から届く値は何ですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-then -->

```ts
const slip = Promise.resolve("月の本");
const label = slip.then((title) => title + "を返却");
label.then((text) => console.log(text));
```

- A. 「月の本」
- B. 「月の本を返却」
- C. 「を返却」

<details>
<summary>解答</summary>

**B** — 届いた題名に「を返却」を足した文字列を、関数が返します。その文字列が新しい約束から届きます。

</details>

### Q2. 次の約束から届く値は何ですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-return-throw -->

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
