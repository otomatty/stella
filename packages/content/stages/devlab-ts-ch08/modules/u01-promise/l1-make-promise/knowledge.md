---
title: Promise を作って受け取る 確認クイズ
sourceRefs: [SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-reject-20261208, SRC-mdn-js-promise-then-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. この約束はどんな結果になりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-resolve-reject -->

```ts
const slip = Promise.resolve(new Error("貸出中です"));
```

- A. 成功し、値として Error が届く
- B. 失敗し、理由として Error が届く
- C. 成功し、値として文字列が届く

<details>
<summary>解答</summary>

**A** — `Promise.resolve` はここでは `Error` を成功の値として包みます。失敗の理由として包むには `Promise.reject` に渡します。

</details>

### Q2. 新しい約束から届く値は何ですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-then -->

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
