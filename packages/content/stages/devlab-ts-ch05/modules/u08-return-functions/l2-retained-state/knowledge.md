---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最初の点検でどの番号を返しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-return-previous -->

`nextShelf` は 6 です。`currentShelf` にその値を入れ、`nextShelf` に 1 を足してから `currentShelf` を返します。

- A. 更新後の 7
- B. 保存した 6
- C. 次の次の 8

<details>
<summary>解答</summary>

**B** — `currentShelf` に保存した 6 を返します。`nextShelf` に入った 7 は次回のための値です。8 はさらに一つ進めた値です。

</details>

### Q2. 最初に空文字列を読んだあと、2 回目はどうしますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-call-once -->

`keepNotice` は最初の読み出し結果を `notice` に入れ、そのあと `ready` を `true` にしました。

- A. もう一度読み出す
- B. 例外を投げて止まる
- C. 空文字列をそのまま返す

<details>
<summary>解答</summary>

**C** — 処理が済んだかは `ready` で判断するので、空文字列をそのまま返します。空文字列が入っても読み直しや例外処理には進みません。

</details>

### Q3. 返却を一つ記録したあと、未返却数はいくつですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-share-state -->

`openReturns()` は未返却数を 4 にし、`markReturned` と `pendingCount` を返します。

- A. 3
- B. 4
- C. 5

<details>
<summary>解答</summary>

**A** — `markReturned` は共有する `pending` から 1 を引きます。`pendingCount` は同じ変数を読むので、最初の 4 や、件数を増やした場合の 5 は返しません。

</details>

### Q4. 印刷用の配列に「控え」を足したあと、次に読み出すと何が入っていますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-copy-on-read -->

内部の記録は `["C3"]` です。`forPrint` が返した配列に「控え」を足しました。

- A. 「控え」だけ
- B. 「C3」だけ
- C. 「C3」と「控え」

<details>
<summary>解答</summary>

**B** — 次の `forPrint` は、内部に残っている C3 を新しい配列に入れて返します。「控え」を入れた配列は印刷用なので、次の読み出しには使われません。

</details>
