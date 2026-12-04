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

### Q2. 新しい案内を付け、元の例外を残すにはどうしますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-error-cause -->

棚一覧を読む処理が失敗し、`catch (error)` に入りました。呼び出し元に「棚を読めない」と伝え、原因の値も調べられるようにします。

- A. `new Error("棚を読めない", { cause: error })` を投げる
- B. `new Error("棚を読めない")` を投げる
- C. 受け取った値 `error` をそのまま投げる

<details>
<summary>解答</summary>

**A** — 新しい `Error` の `message` に案内、`cause` に元の値が入ります。メッセージだけを渡すと、元の値は `cause` に入りません。元の値をそのまま投げると、新しい案内は付きません。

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
