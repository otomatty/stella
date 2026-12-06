---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptlang-handbook-functions-20261205]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 窓口を省略したとき、伝票にはどのキーが残りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-omit-key -->

`loanSlip("B42")` では、`deskCode === undefined` のときに `{ bookCode }` を返します。

- A. `deskCode` だけが残る
- B. `bookCode` と `deskCode` が残る
- C. `bookCode` だけが残る

<details>
<summary>解答</summary>

**C** — 返したオブジェクトに書いてあるキーは `bookCode` だけです。`deskCode` の値が `undefined` のオブジェクトでも、キーを書いて組み立てれば 2 つのキーが残ります。

</details>

### Q2. 列の指定を省いて、席番号だけを追加する呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-multiple-optional -->

`seat` の引数は、閲覧室コード、列、席番号の順です。西の閲覧室の 12 番を指定します。

- A. `seat("西", undefined, 12)`
- B. `seat("西", "甲", 12)`
- C. `seat("西", "12")`

<details>
<summary>解答</summary>

**A** — `undefined` は 2 番目の列に入り、12 は 3 番目の席番号に入ります。「甲」を渡すと列も指定します。文字列の「12」を 2 番目に渡すと、列の値になります。

</details>

### Q3. 閲覧室のコードだけで呼び出せる引数の並びはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-required-first -->

閲覧室コード `roomCode` は必須で、列 `row` は省略できます。

- A. `row?: string, roomCode: string`
- B. `roomCode: string, row?: string`
- C. `roomCode: string, row: string`

<details>
<summary>解答</summary>

**B** — 最初の値が必須の `roomCode` に入り、末尾の `row` を省けます。`row?` を先に置くと型エラーになります。`row` にも `?` がなければ二つの値が必要です。

</details>
