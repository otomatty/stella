---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-mdn-js-encodeuricomponent-20261205]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 券が一枚だけあるとき、`waiting` には何が入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-array-remainder -->

`queue(["B"])` は `[next, ...waiting]` で配列を受け取ります。

- A. 空の配列 `[]`
- B. 一枚の配列 `["B"]`
- C. 要素がない値の `undefined`

<details>
<summary>解答</summary>

**A** — 「B」は `next` に入り、二番目以降の要素は空の配列にまとまります。`["B"]` は受け取った配列全体です。`waiting` は残りの件数にかかわらず配列です。

</details>

### Q2. 移動先の棚を読むには、関数の本体でどの変数を使いますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-rename-fields -->

`moveTag` は移動元を `{ shelfCode: from }`、移動先を `{ shelfCode: to }` で受け取ります。

- A. `shelfCode`
- B. `from`
- C. `to`

<details>
<summary>解答</summary>

**C** — 移動先の値は、二つ目の引数で付けた別名 `to` に入ります。`shelfCode` は渡すオブジェクトのキーで、`from` には移動元の値が入ります。

</details>

### Q3. 検索語に含まれる `&` を、値の一部として渡す書き方はどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-encode-query-value -->

`bookKey` は検索語を変数 `term` で受け取り、`s=` に続けて返します。

- A. 検索語をそのまま `s=` のあとにつなぐ
- B. 検索語を符号化して `s=` のあとにつなぐ
- C. `s=` と検索語をつないだ結果を符号化する

<details>
<summary>解答</summary>

**B** — 検索語の `&` を `%26` に変えてからつなぐと、値の一部として扱えます。そのままつなぐと `&` は項目の区切りになりえます。つないだ結果を符号化すると、名前と値を結ぶ `=` まで変わります。

</details>
