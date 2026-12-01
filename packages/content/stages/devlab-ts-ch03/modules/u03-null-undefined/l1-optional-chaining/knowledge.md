---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-values-types-variables-undefined-vs-null]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `bookTitle` が undefined のとき、`bookTitle?.length` の結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-optional-chaining -->

- A. 0
- B. undefined
- C. 空の文字列

<details>
<summary>解答</summary>

**B** — ?. が読み取りを止めた結果は undefined です。0にしたい場合は ?? 0 も必要です。

</details>

### Q2. `bookTitle: string | null` が null のとき、`bookTitle?.length ?? 0` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-null -->

- A. nullを返す
- B. lengthを読もうとして止まる
- C. ?. の結果が undefined になり、?? が0を選ぶ

<details>
<summary>解答</summary>

**C** — nullでもオプショナルチェーンは読み取りを止めます。その結果の undefined を ?? で補います。

</details>

### Q3. 棚のコードが空文字列の場合、`shelfCode?.toUpperCase() ?? "未登録"` は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-optional-method -->

- A. 空文字列 `""`
- B. `"未登録"`
- C. undefined

<details>
<summary>解答</summary>

**A** — 空文字列は null でも undefined でもありません。大文字化の結果も空文字列なので、そのまま返します。

</details>

### Q4. `shelfCode?.[0]` が undefined になる入力の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-optional-index -->

- A. `"E-2"` と `"A"`
- B. `undefined` と `""`
- C. `""` と `"A"`

<details>
<summary>解答</summary>

**B** — 未入力なら読み取りが止まり、空文字列なら先頭の要素がありません。どちらも結果は undefined です。

</details>

### Q5. `book: { shelf?: { name: string } }` から棚名を読む書き方はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-nested-optional -->

- A. `book?.shelf.name`
- B. `book.shelf.name`
- C. `book.shelf?.name`

<details>
<summary>解答</summary>

**C** — 省けるのは shelf です。shelf の直後に ?. を置いて、その値がある場合だけ name を読みます。

</details>

### Q6. ?. を使い、値が null または undefined のときに読み取りを止める書き方を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-optional-chaining, t2-null -->

- A. オプションプロパティ
- B. スプレッド構文
- C. オプショナルチェーン

<details>
<summary>解答</summary>

**C** — オプショナルチェーンの `?.` が「読み取りを止めるのは null または undefined のとき」です。オプションプロパティはプロパティを省ける指定で、スプレッド構文はプロパティを写す書き方です。

</details>

### Q7. null の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-null -->

- A. 省いたプロパティを読んだときの値です。
- B. 値が無いことを表す値で、値として明示して入れます。
- C. 条件が成り立たないことを表す真偽値です。

<details>
<summary>解答</summary>

**B** — 「null は値が無いことを表す値」で、「値として明示して入れます」。A は `undefined`、C は `false` の説明です。

</details>

