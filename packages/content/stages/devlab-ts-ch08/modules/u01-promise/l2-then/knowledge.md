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

### Q2. 最後にどの記録が出ますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-return-throw -->

```ts
const loanNumber = Promise.resolve("不明");
loanNumber.then(() => {
  throw new Error("確認が必要");
}).then(
  () => console.log("手続きへ"),
  () => console.log("要確認"),
);
```

- A. 「要確認」だけ
- B. 「手続きへ」だけ
- C. 「手続きへ」「要確認」の順

<details>
<summary>解答</summary>

**A** — `then` に渡した関数が例外を投げると、その `then` が返した約束は失敗になります。次の `then` の失敗用の関数が実行されます。

</details>
