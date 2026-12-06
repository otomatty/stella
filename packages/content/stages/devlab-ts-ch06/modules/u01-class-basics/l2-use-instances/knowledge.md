---
sourceRefs: [SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-methods, SRC-mdn-js-array-shift-20261206, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-functions-default-parameters]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 片方に棚番号を足すと、もう片方のかごの記録はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-own-array -->

`ReturnBasket` は `shelfCodes: string[] = []` を持ちます。`new ReturnBasket()` でかごを二つ作り、一つ目にだけ `push("B2")` します。

- A. 空配列の `[]` が残る
- B. `["B2"]` が入る
- C. `undefined` に変わる

<details>
<summary>解答</summary>

**A** — かごを作るたびに別の空配列が用意されます。一つ目の配列に B2 を足しても、二つ目の配列は空のままです。

</details>

### Q2. 利用時間を二回記録したあと、残りは何分ですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-update-field -->

`ReadingSession` は 60 分枠で、`useMinutes` は `usedMinutes` に分数を足します。同じインスタンスで `useMinutes(15)`、`useMinutes(10)`、`minutesLeft()` を順に呼びます。

- A. 最初の 15 分を引いた 45 分
- B. 最後の 10 分を引いた 50 分
- C. 合計の 25 分を引いた 35 分

<details>
<summary>解答</summary>

**C** — 一回目に保存した 15 分に二回目の 10 分が加わります。`minutesLeft()` は保存された 25 分を 60 分から引きます。

</details>

### Q3. 同じかごから続けて取り出すと、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-shift-first -->

`ReturnBasket` の配列には `"B2"` が一件だけあります。`takeNext()` は `this.shelfCodes.shift()` の結果を返します。

- A. 一回目も二回目も `"B2"`
- B. 一回目は `"B2"`、二回目は `undefined`
- C. 一回目は `"B2"`、二回目は空配列

<details>
<summary>解答</summary>

**B** — `shift()` は返した値を元の配列から除きます。一回目で配列が空になり、二回目の戻り値は `undefined` です。

</details>

### Q4. 案内用の枠を返したあと、午前の枠の閉館は何時ですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t4-class-as-type -->

午前の枠は `new OpeningHours(9, 12)`、午後の枠は `new OpeningHours(13, 18)` です。`morning.endWith(afternoon)` は、午前の開館と午後の閉館を渡して新しい枠を作ります。

- A. 元の午前の閉館時刻の 12 時
- B. 午後の開館時刻の 13 時
- C. 案内用の閉館時刻の 18 時

<details>
<summary>解答</summary>

**A** — 新しい枠には 9 時と 18 時を入れます。午前の枠のフィールドは更新していないため、その閉館時刻は 12 時のままです。

</details>

### Q5. 表示を切り替えてから restore() を呼ぶと、何が表示されますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t5-restore-initial -->

`DisplaySetting` は引数を省略して作ったときに「返却窓口」を二つのフィールドに保存します。`setNotice("閉室中")` のあとで `restore()` を呼びます。

- A. 表示の切り替えで入れた「閉室中」
- B. 表示が消えて空の文字列
- C. 作成時に覚えた「返却窓口」

<details>
<summary>解答</summary>

**C** — `setNotice()` が書き換えるのは現在の表示だけです。`restore()` は別のフィールドに残っている作成時の値を、現在の表示に入れます。

</details>
