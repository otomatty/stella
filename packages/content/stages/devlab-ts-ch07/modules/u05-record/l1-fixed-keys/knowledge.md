---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `const holdings: Record<Genre, number> = { picture: 12, novel: 30 };` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-record-genre -->

`type Genre = "picture" | "novel" | "guide";` があります。

- A. そのまま通り、`guide` は `undefined` になる
- B. `guide` が足りないので、コンパイルエラーになる
- C. `Record` の値に `number` は使えないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**B** — `Record<Genre, number>` は、`Genre` の 3 つのジャンルをすべてキーに持つ型です。`guide` を書かないと `Property 'guide' is missing` (`TS2741`) のエラーになります。手で書いた `{ picture: number; novel: number }` なら、ジャンルを足しても気づけません。

</details>

### Q2. `console.log(counts);` は何を出力しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-count-by-key -->

`type Genre = "picture" | "novel" | "guide";` があります。`const returned: Genre[] = ["novel", "novel", "guide"];` と `const counts: Record<Genre, number> = { picture: 0, novel: 0, guide: 0 };` を用意し、`for (const genre of returned) { counts[genre]++; }` と書きました。

- A. `{ picture: 0, novel: 2, guide: 1 }`
- B. `counts[genre]` が `undefined` かもしれないので、コンパイルエラーになる
- C. `{ novel: 2, guide: 1 }` (`picture` は出力に現れない)

<details>
<summary>解答</summary>

**A** — 3 つのジャンルを最初から 0 で用意してあるので、`counts[genre]++` は、どのジャンルでも数を 1 増やせます。キーが `Genre` の 3 つに限られ、全部そろっているので、型検査も通ります。`picture` は 1 冊も返っていなくても、最初の 0 が残ります。

</details>

### Q3. `console.log(plan.novel.length, next.novel.length);` は何を出力しますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-array-values -->

`type Genre = "picture" | "novel" | "guide";` と `type Plan = Record<Genre, string[]>;` があります。`const plan: Plan = { picture: ["うみ"], novel: ["雨の本"], guide: ["地図"] };` と、`function add(plan: Plan, genre: Genre, title: string): Plan { return { ...plan, [genre]: [...plan[genre], title] }; }` を書き、`const next = add(plan, "novel", "月の本");` と呼びました。

- A. `2 2` (元の `plan` も書き換わる)
- B. `1 2`
- C. `[genre]` の書き方が使えないので、コンパイルエラーになる

<details>
<summary>解答</summary>

**B** — `add` は、`...plan` で全部の棚を写し、`[genre]` の棚だけを今の題名に `title` を足した新しい配列に替えて返します。元の `plan.novel` は `["雨の本"]` のままなので、長さは 1 です。`next.novel` は `["雨の本", "月の本"]` で、長さは 2 です。

</details>

### Q4. `for (const key of Object.keys(plan)) { console.log(plan[key].length); }` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t4-own-key-order -->

`type Genre = "picture" | "novel" | "guide";` と `const plan: Record<Genre, string[]> = { picture: [], novel: [], guide: [] };` があります。

- A. 3 つのジャンルの題名の数が、順に出力される
- B. `key` は `string` で、`plan` のキーとして読めないので、コンパイルエラーになる
- C. 型検査は通り、実行するときにエラーになる

<details>
<summary>解答</summary>

**B** — `Object.keys` が返すのは文字列の配列なので、`key` の型は `Genre` ではなく `string` です。`plan[key]` は `TS7053` のエラーになります。ジャンルの順に見るなら、`const GENRES: readonly Genre[] = ["picture", "novel", "guide"];` を自分で用意して、`for (const genre of GENRES)` と書きます。

</details>
