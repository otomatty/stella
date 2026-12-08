---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-type-reuse-utility-types-pick, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-object-properties-of-objects]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `applyEdit(yamada, { id: 9 })` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-partial-pick -->

`type Member = { id: number; fullName: string; mail: string; pin: string; phone: string; joinedOn: string };` と `type Edit = Partial<Pick<Member, "fullName" | "mail">>;` があります。`function applyEdit(member: Member, edit: Edit): Member { return { ...member, ...edit }; }` を `applyEdit(yamada, { id: 9 })` で呼びます。

- A. 通って、返す値の `id` が 9 になる
- B. 通るが、`id` は `Edit` に無いので、無視されて変わらない
- C. `id` は `Edit` に含まれないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**C** — `Edit` は `Pick` で取り出した `fullName` と `mail` だけを、`Partial` で省略できるようにした型です。`id` は取り出していないので、渡すと `Object literal may only specify known properties` のエラーになります。更新できる項目を `Pick` で決めておくと、番号や暗証番号を書き換える呼び出しを型が止めてくれます。

</details>

### Q2. `const s: Stocked = { title: "月の本" };` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-intersection-add -->

`type Book = { id: number; title: string; author: string; pages: number };` と `type Stocked = Pick<Book, "title"> & { copies: number };` があります。

- A. 通り、`copies` は `undefined` になる
- B. `Pick` は `title` だけを求めるので、そのまま通る
- C. `copies` が足りないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**C** — `&` でつないだ型は、両方の項目がそろった型です。`Stocked` は `title` と `copies` の 2 つを持つので、`copies` を書かないと `Property 'copies' is missing` のエラーになります。`{ title: "月の本", copies: 3 }` のように両方を書きます。

</details>
