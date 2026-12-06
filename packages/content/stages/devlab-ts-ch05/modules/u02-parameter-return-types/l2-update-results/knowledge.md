---
sourceRefs: [SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-typescriptbook-statements-exception, SRC-mdn-js-array-includes-20261204, SRC-typescriptbook-functions-void-type]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 片方の添字に値がない場合、どの時点で例外を投げますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-checked-swap -->

`desks` に 3 件の番号があるとき、`swapDesks(desks, 0, 5)` を呼びます。元の配列を保ったまま、添字の誤りを知らせます。

- A. 両方の値を書き戻したあと
- B. 添字 0 だけに書き戻したあと
- C. 二つの値を読み、まだ書き戻す前

<details>
<summary>解答</summary>

**C** — 添字 5 の値は `undefined` です。代入する前に例外を投げるので元の配列を保てます。片方でも先に書き換えると、元の内容を保てません。

</details>

### Q2. 座席 12 が予約済みのとき、戻り値と記録はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-report-change -->

`reserveSeat(holds, 12)` は、番号が予約の一覧に含まれるかを `includes` で調べます。

- A. `false` を返し、番号は足さない
- B. `true` を返し、番号は足さない
- C. `true` を返し、番号をもう一度足す

<details>
<summary>解答</summary>

**A** — 予約済みなら `return false` で処理を終えます。`true` を返すのは、新しく番号を足したときだけです。

</details>

### Q3. 空の関数を呼び出すと、引数と処理はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-empty-function -->

`skipDeskNotice()` は、宣言でも丸かっこの中が空です。本体にはコメントだけがあります。

- A. 引数を取らず、案内を表示する
- B. 引数を取らず、何も実行しない
- C. 案内を引数に取り、その値を返す

<details>
<summary>解答</summary>

**B** — 丸かっこの中が空なので引数を受け取らず、コメントは実行されません。案内の表示や値を返す処理はありません。

</details>
