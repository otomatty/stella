---
sourceRefs: [SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-void-type, SRC-mdn-js-array-entries-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 貸出日が 7 のとき、どこで印字の処理が実行されますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-function-type -->

`loanSlip(7, stamp)` は印字用の関数を引数に渡します。受け取る側の型は `(day: number) => string` です。

- A. 関数型の string を読むところ
- B. loanSlip の中で stamp(day) を呼ぶところ
- C. 引数の位置に stamp の名前を書くところ

<details>
<summary>解答</summary>

**B** — 関数型は引数と戻り値の型を示します。名前だけの `stamp` は関数を渡し、`stamp(day)` で日付を使った処理を呼び出します。

</details>

### Q2. 二つの貸出日の印字は、どの順に配列に入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-call-for-each -->

`slips([3, 7], stamp)` は、各日付を印字に変えてから配列の末尾に足します。

- A. 「貸出3日」、「貸出7日」の順
- B. 「貸出7日」、「貸出3日」の順
- C. 最後の「貸出7日」だけ

<details>
<summary>解答</summary>

**A** — for-of は 3、7 の順に読みます。push は前の印字を残したまま末尾に足すので、二つともその順に入ります。

</details>

### Q3. 30 分まで収まるとき、どの値が結果に入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-boolean-callback -->

候補は `[15, 30, 45]` で、判定は `minutes <= 30` です。

- A. 上限と等しい `[30]`
- B. 判定の値の `[true, true]`
- C. 条件を満たす `[15, 30]`

<details>
<summary>解答</summary>

**C** — 15 と 30 で判定が true になるため、その二つの分数が入ります。条件の真偽値は、追加するかを決めるために使います。

</details>

### Q4. 二つ目の棚札を渡す呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-void-callback -->

棚札は `["文庫", "郷土"]` で、型は `(slot: number, code: string) => void` です。

- A. `writeLabel(2, "郷土")`
- B. `writeLabel(1, "郷土")`
- C. `writeLabel("郷土", 1)`

<details>
<summary>解答</summary>

**B** — entries の位置は 0 から始まるため、二つ目は 1 です。関数型に従い、位置の数値を先、棚札の文字列をあとに渡します。

</details>
