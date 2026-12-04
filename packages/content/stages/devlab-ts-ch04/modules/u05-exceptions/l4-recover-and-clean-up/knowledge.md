---
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-typescriptbook-statements-for-of, SRC-mdn-js-json-parse-20261204, SRC-mdn-js-error-cause-20261204, SRC-mdn-js-return-20261119]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 読めなかった記録番号は、どの順に残りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-catch-each -->

貸出記録は 4 件あります。2 件目と 4 件目を読めません。各回の `catch` は失敗した記録の番号を配列に追加します。

- A. 2 件目だけなので `[2]`
- B. 4 件目だけなので `[4]`
- C. 2 件目と 4 件目なので `[2, 4]`

<details>
<summary>解答</summary>

**C** — 2 件目の `catch` が終わると 3 件目も読みます。最後の失敗を記録しても、先に追加した番号は残ります。2 件目と 4 件目の番号を順に追加するので `[2, 4]` です。

</details>

### Q2. 元の例外を残すには、Error の第 2 引数に何を渡しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-error-cause -->

棚一覧を読む処理が失敗し、`catch (error)` に入りました。`new Error` の第 1 引数には `"棚を読めない"` を渡します。

- A. `{ cause: error }`
- B. `{ cause: "棚を読めない" }`
- C. `{ cause: undefined }`

<details>
<summary>解答</summary>

**A** — `{ cause: error }` は受け取った値をそのまま残します。案内の文字列を渡すと、`cause` にも案内の文字列が入ります。`undefined` を渡すと、`cause` の値は `undefined` です。

</details>

### Q3. 貸出が失敗したとき、端末の表示はいつ解除されますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-finally -->

`try` で例外が出ると、`catch` は「再試行」を返します。使用中の表示を解除する行は `finally` にあります。

- A. `catch` に入る前に解除する
- B. 「再試行」が呼び出し元に届く前に解除する
- C. 「再試行」が呼び出し元に届いたあとで解除する

<details>
<summary>解答</summary>

**B** — 例外が出ると、先に `catch` が「再試行」を選びます。呼び出し元にその値を返す前に、`finally` が表示を解除します。呼び出し元が値を受け取った時点で、解除は済んでいます。

</details>
