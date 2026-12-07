---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptlang-handbook-typeof-types-20261201, SRC-typescriptbook-type-reuse-utility-types-return-type]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `Lender` の型の変数に入れられる関数はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-typeof-function -->

`function lendBook(bookId: number, days: number): string { … }` と `type Lender = typeof lendBook;` があります。`const stub: Lender = …` に関数を入れます。

- A. `(bookId, days) => "仮の控え"`
- B. `(bookId) => 7`
- C. `(bookId, days, extra) => "仮の控え"`

<details>
<summary>解答</summary>

**A** — `Lender` は、`number` を二つ受け取って `string` を返す関数の型です。B は戻り値が数値なのでエラー、C は引数を三つ求めるので、二つしか渡さない呼び出しの型と合わずエラーです。

</details>

### Q2. `ReturnType` で取り出した `Slip` は何の型ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-return-type -->

`function makeSlip(bookId: number, today: number) { return { bookId, dueDay: today + 14, renewed: false }; }` に戻り値の型は書いていません。`type Slip = ReturnType<typeof makeSlip>;` と書きます。

- A. `makeSlip` と同じ、`bookId` と `today` を受け取って値を返す関数の型
- B. `{ bookId: number; dueDay: number; renewed: boolean }`
- C. `number` を一つだけ返す、引数を取らない関数の型 `() => number`

<details>
<summary>解答</summary>

**B** — `ReturnType<typeof makeSlip>` は、`makeSlip` が返す値の型を取り出します。関数の型そのものは `typeof makeSlip` で、`ReturnType` はその戻り値の部分だけを取り出します。

</details>
