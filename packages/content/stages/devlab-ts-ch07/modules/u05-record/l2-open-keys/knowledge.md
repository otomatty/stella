---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-type-reuse-utility-types-partial]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `const n: number = loans["Mio"];` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-record-string -->

`const loans: Record<string, number> = { Aki: 3 };` があります。

- A. 通り、`n` は 0 になる
- B. `loans["Mio"]` は `number | undefined` なので、コンパイルエラーになる
- C. 通り、`n` は実行するときに `undefined` になる

<details>
<summary>解答</summary>

**B** — キーが決まらない `Record<string, number>` から読んだ値は、その名前が無いかもしれないので `number | undefined` になります。`number` の変数には入れられないので、エラーです。`loans["Mio"] ?? 0` と書くと、無い名前を 0 回として読めます。

</details>

### Q2. `console.log(order.picture ?? 0, order.novel ?? 0);` は何を出力しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-partial-record -->

`type Genre = "picture" | "novel" | "guide";` があります。`const order: Partial<Record<Genre, number>> = { novel: 2 };` と書きました。

- A. `picture` と `guide` が足りないので、コンパイルエラーになる
- B. `0 2`
- C. `undefined 2`

<details>
<summary>解答</summary>

**B** — `Partial<Record<Genre, number>>` は、ジャンルを一部だけ持てる型なので、`{ novel: 2 }` は通ります。書かなかった `picture` は `undefined` ですが、`?? 0` を付けているので 0 になり、`novel` は 2 です。

</details>
