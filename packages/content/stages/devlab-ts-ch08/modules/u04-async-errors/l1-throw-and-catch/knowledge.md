---
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-async-function-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-error-cause-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. どちらの文が記録されますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-return-await -->

```ts
async function getHold(): Promise<string> {
  throw new Error("受付終了");
}

async function forwardHold(): Promise<string> {
  try {
    return getHold();
  } catch {
    return "棚に戻す";
  }
}

try {
  console.log(await forwardHold());
} catch {
  console.log("窓口で確認");
}
```

- A. 棚に戻すと記録する
- B. 受付終了と記録する
- C. 窓口で確認と記録する

<details>
<summary>解答</summary>

**C** — 内側は約束をそのまま返します。外側の await が失敗を受け、外側の catch が「窓口で確認」を記録します。

</details>

### Q2. この手続きの結果から読める項目はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-outcome -->

```ts
type Outcome<T> =
  | { ok: true; value: T }
  | { ok: false; message: string };

async function holdOutcome(): Promise<Outcome<number>> {
  return { ok: false, message: "受付終了" };
}

const outcome = await holdOutcome();
if (outcome.ok) {
  console.log(outcome.value);
} else {
  console.log(outcome.message);
}
```

- A. 失敗の文の「受付終了」
- B. 成功したときの予約番号
- C. 外へ投げた例外の理由

<details>
<summary>解答</summary>

**A** — ok が false の形には失敗の文があります。手続きはその形の値を返し、呼び出し側は else で message を読みます。

</details>

### Q3. 最後の行ではどの文が記録されますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t3-throw-in-async -->

```ts
async function checkReturn() {
  const original = new Error("貸出票なし");
  throw new Error("返却手続き", { cause: original });
}

try {
  await checkReturn();
} catch (error) {
  if (error instanceof Error && error.cause instanceof Error) {
    console.log(error.cause.message);
  }
}
```

- A. 外側の「返却手続き」
- B. 元の「貸出票なし」
- C. 代わりの「不明なエラー」

<details>
<summary>解答</summary>

**B** — async 関数の外に出た例外で約束が失敗します。catch で、そのエラーの cause に残した元の文を読んでいます。

</details>
