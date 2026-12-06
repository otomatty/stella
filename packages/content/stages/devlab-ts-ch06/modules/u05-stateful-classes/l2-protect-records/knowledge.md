---
sourceRefs: [SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-mdn-js-array-find-20261205, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 同じ窓口で 2 枚の控えを発行すると、どの順で番号が付きますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-class-as-field -->

`HoldNoticeDesk` は `private readonly stamp = new NoticeStamp()` を持ちます。`issue()` は `this.stamp.nextCode()` を呼びます。`nextCode()` は番号を 1 進めて返します。

- A. R-01、R-01 の順で発行する
- B. R-02、R-03 の順で発行する
- C. R-01、R-02 の順で発行する

<details>
<summary>解答</summary>

**C** — 同じ窓口は同じ発行役を使います。発行役の番号は作成時に 0 で、1 枚目で 1 になり、2 枚目はその 1 から進みます。

</details>

### Q2. 番号 99 が見つからないとき、どのメソッドが例外を投げますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-private-method -->

`ReturnSlipDesk` では `collectSlip(99)` と `checkShelf(99)` がどちらも `this.requireSlip(99)` を呼びます。

- A. クラス内の `requireSlip` が投げる
- B. 公開操作の `collectSlip` が投げる
- C. 公開操作の `checkShelf` が投げる

<details>
<summary>解答</summary>

**A** — 検索して見つからなければ requireSlip が例外を投げます。collectSlip と checkShelf はどちらもそこへ処理を任せており、それぞれに例外を投げる行を書く必要はありません。

</details>

### Q3. 掲示用の行を変えたあと、点検記録の通路番号はいくつですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-copy-records -->

`ShelfAudit` の点検記録の `aisle` は 3 です。`list()` が `this.auditRows.map((row) => ({ ...row }))` で返した行の `aisle` を、窓口で 9 に変えました。

- A. 書き換えたあとの 9
- B. 点検時に記録した 3
- C. 一覧を作ったときの 0

<details>
<summary>解答</summary>

**B** — map の中で行ごとに新しいオブジェクトを作るため、9 への変更は返した行にだけ残ります。コピーするときは元の値を使うので、通路番号が 0 になることもありません。

</details>
