---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-mdn-js-nullish-coalescing-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 窓口コードを渡さないと、関数の中で何を受け取りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-optional-parameter -->

`loanLabel("B42")` を呼び出します。引数の宣言は `bookCode: string, deskCode?: string` です。

- A. `deskCode` に空文字列が入る
- B. `deskCode` に `undefined` が入る
- C. `deskCode` に `null` が入る

<details>
<summary>解答</summary>

**B** — 2 番目の引数を省くと、`deskCode` の値は `undefined` です。`?` は省略を許す印です。空文字列や `null` を補う指定ではありません。

</details>

### Q2. 延長しないと指定すると、何日が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-fallback -->

`extension(0)` を呼び出します。関数は `extraDays ?? 7` を返します。

- A. 省略時と同じ 7 日
- B. 指定に 1 を加えた 1 日
- C. 指定したとおりの 0 日

<details>
<summary>解答</summary>

**C** — `??` が右側を使うのは、左側が `undefined` か `null` のときです。0 はそのまま残ります。7 日になるのは省略したときで、この式に 1 日を加える処理はありません。

</details>

### Q3. 窓口を指定せずに呼ぶと、どの案内が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-branch-on-missing -->

`returnGuide()` を呼び出します。関数は `returnDesk === undefined` を最初に確かめます。

- A. 返却場所未定
- B. 北窓口へ返却
- C. undefined窓口へ返却

<details>
<summary>解答</summary>

**A** — 条件が真になるので、最初の `return` で「返却場所未定」を返します。北を渡した場合は最後の `return` に進みます。省略時は最後の行まで進まないので、`undefined` が案内に入りません。

</details>
