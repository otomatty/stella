---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `Record<keyof Book, string>` の型の値はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-record-keyof -->

`type Book = { id: number; title: string; author: string; pages: number };` があります。`const LABELS: Record<keyof Book, string> = …` に値を入れます。

- A. `{ id: "番号", title: "書名", author: "著者", pages: "頁数" }`
- B. `{ id: "番号", title: "書名", author: "著者", pages: 320 }`
- C. `{ id: "番号", title: "書名", pages: "頁数" }`

<details>
<summary>解答</summary>

**A** — `Record<keyof Book, string>` は、`Book` の四つの項目名をキーに持ち、値がどれも文字列のオブジェクトの型です。B は `pages` の値が数値なのでエラー、C は `author` が足りないのでエラーです。

</details>

### Q2. `"Birds".localeCompare("Atlas")` の結果は何ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-locale-compare -->

書名を辞書順に並べ替えるために、`titles.sort((a, b) => a.localeCompare(b))` と書きます。ここで `"Birds".localeCompare("Atlas")` を単独で呼びます。

- A. 負の数
- B. `0`
- C. 正の数

<details>
<summary>解答</summary>

**C** — `a.localeCompare(b)` は、`a` が `b` より先に並ぶなら負の数、後に並ぶなら正の数を返します。`"Birds"` は `"Atlas"` より後なので正の数です。`"Atlas".localeCompare("Birds")` なら負の数になります。

</details>
