---
title: 後片付けとまとめ 確認クイズ
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-return-20261209, SRC-mdn-js-array-push, SRC-mdn-js-aggregateerror-20261209, SRC-mdn-js-aggregateerror-constructor-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-throw-20261201]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q8. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-finally -->

```ts
const log: string[] = [];
function readCapacity(): number {
  try {
    return 6;
  } finally {
    log.push("受付終了");
  }
}
console.log(readCapacity(), log.length);
```

- A. undefined 1
- B. 6 0
- C. 6 1

<details>
<summary>解答</summary>

**C** — `try` で `return` しても、戻る前に `finally` が動きます。値は 6 のまま返り、記録も 1 件増えます。

</details>

### Q9. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-aggregate -->

```ts
const failures = [new Error("10 分"), new Error("150 分")];
const bundle = new AggregateError(failures, "予約を確認してください");
console.log(bundle.errors.length);
```

- A. 1
- B. 2
- C. 0

<details>
<summary>解答</summary>

**B** — `AggregateError` の `errors` には、渡した失敗の配列がそのまま入ります。2 件渡したので長さは 2 です。

</details>

