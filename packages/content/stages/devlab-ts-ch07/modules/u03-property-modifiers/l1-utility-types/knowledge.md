---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-type-reuse-utility-types-required, SRC-mdn-js-nullish-coalescing-20261203, SRC-typescriptbook-type-reuse-utility-types-readonly, SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-functions-pass-by-value, SRC-mdn-js-object-freeze-20261207]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `planFor({ lamp: true })` はどんな値を返しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-partial -->

`type SeatPlan = { seat: number; lamp: boolean; hours: number };` と `const STANDARD_PLAN: SeatPlan = { seat: 1, lamp: false, hours: 1 };` があります。`function planFor(patch: Partial<SeatPlan>): SeatPlan { return { ...STANDARD_PLAN, ...patch }; }` を `planFor({ lamp: true })` で呼びます。

- A. `{ seat: 1, lamp: true, hours: 1 }`
- B. `{ lamp: true }`
- C. `seat` と `hours` が足りないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**A** — `Partial<SeatPlan>` はすべての項目が省略できる型なので、`lamp` だけを渡せます。`{ ...STANDARD_PLAN, ...patch }` は後ろの `patch` が優先されるので、`lamp` だけが `true` に変わり、残りは標準の設定のままです。

</details>

### Q2. `const full: Required<Contact> = { fullName: "山田", mail: "a@x.jp" };` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-required -->

`type Contact = { fullName: string; mail?: string; phone?: string };` があります。

- A. そのまま通り、`phone` は `undefined` になる
- B. `phone` が足りないので、コンパイルエラーになる
- C. `phone` に自動で `"なし"` が入る

<details>
<summary>解答</summary>

**B** — `Required<Contact>` は `mail` と `phone` の `?` を取り除いた型です。3 つの項目がすべてそろっていないと、`Property 'phone' is missing` のエラーになります。値を自動で補うことはないので、`?? "なし"` のように自分で書いて補います。

</details>

### Q3. `renew` の中の `card.days = 21;` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-readonly -->

`type LoanCard = { title: string; days: number };` があり、`function renew(card: Readonly<LoanCard>): LoanCard { card.days = 21; return { ...card, days: 21 }; }` と書きました。

- A. 実行したときにエラーが起き、止まる
- B. コンパイルエラーになる
- C. 通って、呼び出し側の元のカードの `days` も 21 になる

<details>
<summary>解答</summary>

**B** — `Readonly<LoanCard>` は項目をすべて読み取り専用にするので、`card.days = 21` は `Cannot assign to 'days' because it is a read-only property` というコンパイルエラーになります。この行を消して `{ ...card, days: 21 }` だけにすると、元のカードを残したまま新しいカードを返せます。

</details>

### Q4. 最後の `console.log(board.days)` は何を出力しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t4-freeze -->

`type Rules = { days: number; limit: number };` と `const RULES: Rules = { days: 14, limit: 5 };` があります。`const board = Object.freeze({ ...RULES });` で凍結したあと、`const loose: Rules = board;` に入れ、`try { loose.days = 21; } catch {}` で書き換えを試し、`console.log(board.days);` を実行します。

- A. `14`
- B. `21`
- C. `undefined`

<details>
<summary>解答</summary>

**A** — `Object.freeze` で凍結した値は、実行時にも書き換えられません。`Rules` 型の変数に入れると型の上では書き込めてしまいますが、実行時の書き換えは止まる (厳格モードでは `TypeError` になり、`catch` が受け取る) ので、`board.days` は `14` のままです。`Readonly` を付けるだけでは型の検査にしか働かず、同じ書き換えが実行時に通ってしまいます。

</details>
