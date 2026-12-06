---
sourceRefs: [SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-typescriptbook-object-oriented-class-constructor-shorthand, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptlang-handbook-parameter-properties-20261206]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. ラベルを作ったあと、型エラーになる行はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-readonly-field -->

`ShelfLabel` はコンストラクタで `readonly aisle: number` に番号を入れます。

- A. `const label = new ShelfLabel(3);`
- B. `console.log(label.aisle);`
- C. `label.aisle = 4;`

<details>
<summary>解答</summary>

**C** — コンストラクタでは番号を設定でき、作成後は 3 を読み取れます。作成後に aisle に 4 を代入しようとする行は型エラーになります。

</details>

### Q2. 連絡の要否を、受付画面から確かめる呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-private-field -->

`notice` には `private overdueDays` と、日数から要否を判定する `public needsReminder()` があります。

- A. `notice.needsReminder()`
- B. `notice.overdueDays >= 3`
- C. `notice.overdueDays === 3`

<details>
<summary>解答</summary>

**A** — public のメソッドは受付画面から呼べます。日数を使う二つの比較はどちらも private のフィールドを直接読むため、クラスの外では型エラーになります。

</details>

### Q3. `new ShelfLabel(3).aisle` の結果はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-parameter-property -->

`ShelfLabel` の本体には `constructor(readonly aisle: number) {}` だけを書きます。

- A. `undefined` になる
- B. 数値の `3` になる
- C. 読み取りで型エラーになる

<details>
<summary>解答</summary>

**B** — 修飾子付きの引数で aisle フィールドを宣言するので、本体が空でも 3 が入ります。readonly のフィールドは外から読み取れます。

</details>

### Q4. 元の配列に水曜日を足すと、保存済みの配列はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t4-copy-on-entry -->

`Closures` は `["月"]` を受け取り、`this.closedWeekdays = [...weekdays]` で保存しました。

- A. `["水"]` になる
- B. `["月", "水"]` になる
- C. `["月"]` のままになる

<details>
<summary>解答</summary>

**C** — コンストラクタは月曜日を別の配列に入れました。水曜日を足したのは元の配列なので、保存済みの配列に追加も置き換えも起きません。

</details>

### Q5. 戻り値に 13 を足したあと、もう一度呼ぶと何が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t5-copy-on-exit -->

`DeskCheckLog` の内部の記録は `[12]` です。`checkedDesks()` は呼ぶたびに記録のコピーを返します。

- A. 座席番号 `[12]` が返る
- B. 座席番号 `[12, 13]` が返る
- C. 座席番号 `[13]` が返る

<details>
<summary>解答</summary>

**A** — 13 を足したのは最初に受け取ったコピーです。内部の記録は 12 番だけなので、もう一度呼ぶと 12 番だけを含む新しい配列が返ります。

</details>
