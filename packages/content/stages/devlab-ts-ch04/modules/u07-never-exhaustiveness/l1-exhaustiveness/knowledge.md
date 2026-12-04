---
sourceRefs: [SRC-typescriptbook-statements-never, SRC-typescriptbook-statements-exception, SRC-mdn-js-json-stringify-20261204, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-switch]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 蔵書の読取りを止めたあと、処理はどこへ進みますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-never-return -->

`try` の中で `stopCatalogRead()` を呼びます。この関数の戻り値の型は `never` で、必ず `Error` を投げます。

- A. 呼び出しの次の行に進む
- B. 例外を捕まえる catch に進む
- C. try と catch の両方を飛ばす

<details>
<summary>解答</summary>

**B** — 例外を投げると catch に移ります。try 内の呼び出しの次の行は実行せず、catch では例外を扱えます。

</details>

### Q2. 棚コードを JSON にして表示すると、何が出ますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-json-stringify -->

`shelfCode` に文字列 `"H6"` を入れ、`JSON.stringify(shelfCode)` の結果を表示します。

- A. 両端に引用符のある `"H6"`
- B. 引用符の付かない `H6`
- C. 両端に角かっこのある `[H6]`

<details>
<summary>解答</summary>

**A** — 文字列を JSON にすると、ダブルクォートも結果に入ります。H6 だけの表示は元の値をそのまま表示した形です。角かっこは配列を表す記号です。

</details>

### Q3. 区分を一つ足した直後、どこで書き忘れが分かりますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-check-unhandled -->

`"day" | "hold"` に `"tour"` を足しました。`switch` の `case` は増やしておらず、`default` では `rejectUnlistedPass(pass)` を呼びます。

- A. day の case にある return
- B. default の呼び出しの引数 pass
- C. hold の case にある return

<details>
<summary>解答</summary>

**B** — default には tour が残ります。tour は never の引数に渡せません。day と hold の分岐で返す案内の型は変わりません。

</details>

### Q4. 残りの記録全体を確かめるには、何を渡しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-check-tagged-record -->

`switch (record.channel)` が窓口と返却箱の記録を扱います。`default` では `rejectReturn` の `never` 型の引数を使います。

- A. 枝を見分ける `record.channel`
- B. 窓口の番号 `record.counterCode`
- C. 受け取った記録 `record`

<details>
<summary>解答</summary>

**C** — channel で分岐すると記録全体の型が絞られるので、record を渡します。channel は区分を示す値だけで、counterCode は窓口の記録だけにある項目です。

</details>
