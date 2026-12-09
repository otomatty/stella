---
sourceRefs: [SRC-typescriptbook-asynchronous-async, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-await-20261209, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-then-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 受け取って表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-async-await -->

```ts
const findLoan = (): Promise<{ days: number }> =>
  Promise.resolve({ days: 3 });

async function daysWithExtension(): Promise<number> {
  const loan = await findLoan();
  return loan.days + 2;
}
daysWithExtension().then(console.log);
```

- A. 数値の 3
- B. 数値の 5
- C. 文字列の「5」

<details>
<summary>解答</summary>

**B** — `await` で貸出の情報を受け取り、`days` の 3 に 2 を足します。呼び出し側の `then` は、その数値を受け取ります。

</details>

### Q2. 西の棚を確認する処理は、いつ始まりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-sequential -->

```ts
const log: string[] = [];
const checkShelf = (label: string): Promise<void> =>
  new Promise<void>((resolve) => {
    setTimeout(() => {
      log.push(label);
      resolve();
    }, 100);
  });

async function inspectShelves(): Promise<void> {
  await checkShelf("東");
  await checkShelf("西");
  console.log(log);
}
inspectShelves();
```

- A. 東の棚の確認を呼ぶ前
- B. 東の棚の確認を呼んだ直後
- C. 東の棚の記録が付いた後

<details>
<summary>解答</summary>

**C** — 東の棚を記録したあとに `resolve()` を呼びます。最初の `await` を抜けてから、西の棚の確認を呼びます。

</details>

### Q3. 表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t3-at-once -->

```ts
const shelfCopies = (copies: number, ms: number): Promise<number> =>
  new Promise((resolve) => setTimeout(() => resolve(copies), ms));

async function inspectStock(): Promise<void> {
  const copies = await Promise.all([shelfCopies(4, 200), shelfCopies(7, 100)]);
  console.log(copies);
}
inspectStock();
```

- A. `[4, 7]`
- B. `[7, 4]`
- C. `[7, 7]`

<details>
<summary>解答</summary>

**A** — 7 冊の返事が先に届きますが、`Promise.all` の結果は渡した順です。4 冊が先頭に入ります。

</details>
