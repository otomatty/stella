---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-pick, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-type-reuse-utility-types-omit, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-shorthand-property-names]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `const card: Pick<Member, "id" | "fullName"> = { id: 7, fullName: "山田", pin: "4821" };` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-pick -->

`type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };` があります。

- A. そのまま通り、`pin` も `card` に入る
- B. `pin` は `Pick` で取り出した項目に無いので、コンパイルエラーになる
- C. `phone` と `joinedOn` が足りないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**B** — `Pick<Member, "id" | "fullName">` は、`id` と `fullName` の 2 つだけを持つ型です。ほかの項目は型に含まれないので、`pin` を書くと `Object literal may only specify known properties` のエラーになります。`phone` と `joinedOn` は取り出していないので、書かなくても足りないとは言われません。

</details>

### Q2. `console.log(toCard(yamada));` は何を出力しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-omit -->

`type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };` と `const yamada: Member = { id: 7, fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月" };` があります。`function toCard(member: Member): Omit<Member, "pin"> { return { ...member }; }` と書きました。

- A. `pin` を含む 5 つの項目がそのまま出力される
- B. `pin` を除いた 4 つの項目が出力される
- C. 戻り値の型と合わないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**A** — `Omit<Member, "pin">` は型から `pin` を除くだけで、実行時の値は変えません。`{ ...member }` は 5 つの項目をすべて写すので、型検査は通りますが、`pin` は出力に残ります。値から `pin` を除くには、残す項目を 1 つずつ書いた新しいオブジェクトを返します。

</details>

### Q3. `register(form, 7)` はどんな値を返しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-restore-omitted -->

`type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };` と `const form = { fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月" };` があります。`function register(draft: Omit<Member, "id">, id: number): Member { return { ...draft, id }; }` と書きました。

- A. 申込の 4 つの項目に `id: 7` が足された値を返し、型検査も通る
- B. `draft` に `id` が無いので、コンパイルエラーになる
- C. `id` は `undefined` のまま、4 つの項目だけを返す

<details>
<summary>解答</summary>

**A** — `{ ...draft, id }` は、`draft` の項目を写したあとに、引数の `id` (`id: id` の省略形) を足します。これで `Member` の 5 つの項目がそろうので、戻り値の型 `Member` に合います。`return draft;` のように足さずに返したときは、`id` が足りないエラーになります。

</details>
