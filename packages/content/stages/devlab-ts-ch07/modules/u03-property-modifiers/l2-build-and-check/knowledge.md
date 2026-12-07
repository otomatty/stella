---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptbook-type-reuse-utility-types-required, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-never, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-type-reuse-keyof-type-operator]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `diff(first, first)` はどんな値を返しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-build-partial -->

`type SeatPlan = { seat: number; lamp: boolean; hours: number };` があり、`function diff(a: SeatPlan, b: SeatPlan): Partial<SeatPlan> { const result: Partial<SeatPlan> = {}; if (a.seat !== b.seat) result.seat = b.seat; if (a.lamp !== b.lamp) result.lamp = b.lamp; if (a.hours !== b.hours) result.hours = b.hours; return result; }` と書きました。同じ予約 `first` を 2 つ渡して呼びます。

- A. `{}`
- B. `undefined`
- C. `first` と同じ `{ seat: 1, lamp: false, hours: 1 }`

<details>
<summary>解答</summary>

**A** — 違う項目が 1 つも無いので、どの `if` も通らず、空の `Partial<SeatPlan>` の箱のまま返ります。`Partial` はすべての項目が省略できる型なので、項目が 1 つも無い `{}` も入れられます。

</details>

### Q2. `if (isFull(contact))` の真の分岐で、`contact.mail` の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-required-guard -->

`type Contact = { fullName: string; mail?: string; phone?: string };` があり、`function isFull(contact: Contact): contact is Required<Contact> { const { mail, phone } = contact; return mail !== undefined && phone !== undefined; }` と書きました。

- A. `string | undefined`
- B. `string`
- C. `undefined`

<details>
<summary>解答</summary>

**B** — 戻り値の型が `contact is Required<Contact>` なので、`isFull(contact)` が `true` の分岐では、`contact` が `Required<Contact>` として扱われ、`contact.mail` は `string` です。戻り値の型を `contact is Contact` に替えると、`mail` は `string | undefined` のままで、`string` を返す関数の `return contact.mail;` は型が合いません。

</details>

### Q3. `result[key] = STANDARD_PLAN[key];` が通らないのはなぜですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-write-by-key -->

`type SeatPlan = { seat: number; lamp: boolean; hours: number };` と `type Key = keyof SeatPlan;` があります。`function resetKeys(plan: SeatPlan, keys: Key[]): SeatPlan { const result = { ...plan }; for (const key of keys) { result[key] = STANDARD_PLAN[key]; } return result; }` の代入の行が、コンパイルエラーになります。

- A. `result` が `const` で宣言されているから
- B. `key` が `"seat"`・`"lamp"`・`"hours"` のどれか分からず、書き込める値の型が `never` になってしまうから
- C. `STANDARD_PLAN` が読み取り専用だから

<details>
<summary>解答</summary>

**B** — `key` が 3 つの項目名のどれになるかは型の上で決まらないので、`result[key]` に書き込める値は「`number` にも `boolean` にも入る値」になり、そのような値は無く、`never` になります。`const` でもオブジェクトの項目は書き換えられます。直すには、`if (key === "hours") result.hours = STANDARD_PLAN.hours;` のように、`key` で分岐して、項目ごとに 1 つずつ代入します。

</details>
