---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 関数の本体で棚番号を読むには、どの式を使いますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-object-parameter -->

`showShelf` の仮引数は `{ shelfCode }: { shelfCode: string }` です。

- A. `shelfCode`
- B. `shelfCode.shelfCode`
- C. `showShelf.shelfCode`

<details>
<summary>解答</summary>

**A** — 分割代入で棚番号が `shelfCode` に入ります。`shelfCode.shelfCode` は文字列に対してプロパティを読もうとしています。`showShelf.shelfCode` は関数自体のプロパティを読む式です。

</details>

### Q2. 日数を型で省略可能にするには、どこに `?` を書きますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-field-default -->

閲覧席の予約札で `days = 7` を使います。席番号は必須で、日数の指定だけ省けます。

- A. 既定値の後ろに `days = 7?` と書く
- B. 型注釈の中で `days?: number` と書く
- C. 型注釈の中で `deskNo?: number` と書く

<details>
<summary>解答</summary>

**B** — 型の `days?: number` が日数の省略を許し、分割代入の `days = 7` が省略時の値を決めます。既定値の後ろに `?` を置く書き方は使えません。`deskNo?` は席番号の省略を許す指定です。

</details>

### Q3. 待ち列が空のとき、先頭を取り出す関数は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-array-parameter -->

`firstSeat` は `[seatNo]: readonly number[]` で受け取り、`seatNo` を返します。

- A. `0`
- B. `[]`
- C. `undefined`

<details>
<summary>解答</summary>

**C** — 空の配列では先頭に要素がないため、`seatNo` は `undefined` です。数値の 0 を補う設定はなく、配列そのものは戻り値にしていません。

</details>

### Q4. 棚の名前と日数を受けるタプルに、どの値を渡せますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-tuple-parameter -->

`holdTag` の引数の型は `[string, number]` です。

- A. `[2, "児童"]`
- B. `["児童", 2]`
- C. `["児童", "2"]`

<details>
<summary>解答</summary>

**B** — 最初の位置が文字列で、次の位置が数値の組です。`[2, "児童"]` は型が逆の位置にあります。`["児童", "2"]` は二番目も文字列です。

</details>
