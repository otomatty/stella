---
title: 失敗を渡す 確認クイズ
sourceRefs: [SRC-mdn-js-error-cause-20261204, SRC-mdn-js-error-constructor-20261205, SRC-typescriptbook-statements-unknown, SRC-mdn-js-instanceof-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-string-function]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q6. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-cause-chain -->

```ts
const inner = new Error("A1 を読めません");
const outer = new Error("予約に失敗しました", { cause: inner });
console.log(outer.cause === inner);
```

- A. true
- B. false
- C. undefined

<details>
<summary>解答</summary>

**A** — `cause` に渡した値がそのまま `outer.cause` に入るので、同じ物として比べると真です。

</details>

### Q7. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-return-outcome -->

```ts
function tryRead(read: () => number): { value: number } | { error: unknown } {
  try {
    return { value: read() };
  } catch (error) {
    return { error };
  }
}
const outcome = tryRead(() => {
  throw new Error("失敗");
});
console.log("value" in outcome);
```

- A. true
- B. 例外が外へ出る
- C. false

<details>
<summary>解答</summary>

**C** — 失敗は `catch` で受けて `{ error }` として返すので例外は外へ出ません。結果に `value` は無いため、`in` は偽です。

</details>

