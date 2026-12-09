---
title: エラーの種類 確認クイズ
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-throw-20261201, SRC-typescriptbook-statements-never, SRC-mdn-js-typeerror-20261209, SRC-mdn-js-rangeerror-20261204, SRC-mdn-js-error-name-20261204, SRC-mdn-js-json-parse-20261204, SRC-mdn-js-syntaxerror-20261204, SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-object-oriented-class-instanceof-operator]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 150 分を渡したとき、最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-reject-input -->

```ts
function pickMinutes(minutes: number): number {
  if (minutes < 30 || minutes > 120) {
    throw new RangeError("30〜120分で指定します");
  }
  return minutes;
}
try {
  pickMinutes(150);
} catch (error) {
  console.log(error instanceof RangeError);
}
```

- A. true
- B. false
- C. 150

<details>
<summary>解答</summary>

**A** — 範囲外の数を弾くので `RangeError` が投げられ、`catch` の `error` はその `RangeError` です。

</details>

### Q2. 壊れた JSON を読むと、`catch` では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-selective-catch -->

```ts
try {
  JSON.parse("{");
} catch (error) {
  console.log(error instanceof Error ? error.name : "不明");
}
```

- A. TypeError
- B. SyntaxError
- C. RangeError

<details>
<summary>解答</summary>

**B** — 書き方が壊れた JSON を `JSON.parse` に渡すと `SyntaxError` が投げられます。`catch` の `error` は `Error` なので、その `name` の `SyntaxError` が記録されます。

</details>

