---
sourceRefs: [SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptbook-object-oriented-class-instanceof-operator]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 親の閉館時刻に 1 時間足す式はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-super-method -->

`WeekendHours` の `override closingHour()` の中で、`DeskHours` の `closingHour()` を呼びます。

- A. `this.closingHour() + 1`
- B. `super.closingHour() + 1`
- C. `DeskHours.closingHour() + 1`

<details>
<summary>解答</summary>

**B** — `super.closingHour()` は親の処理を呼びます。`this.closingHour()` は実行中の子のメソッドを再び呼びます。`DeskHours` の名前からは、このメソッドを直接呼べません。

</details>

### Q2. 週末枠にだけ当てはまる条件はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-custom-instanceof -->

`hours` には、`new DeskHours()` または `new WeekendHours()` で作った値が入ります。`WeekendHours` は `DeskHours` を継承しています。

- A. `hours instanceof DeskHours`
- B. `!(hours instanceof DeskHours)`
- C. `hours instanceof WeekendHours`

<details>
<summary>解答</summary>

**C** — 二つの値とも `instanceof DeskHours` は `true` です。`instanceof WeekendHours` を使うと、ここでは `new WeekendHours()` で作った値だけが `true` になります。

</details>

### Q3. 親の型の配列から閉館時刻を集めると、どの結果になりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-base-class-array -->

`readonly DeskHours[]` 型の `hours` に、`new DeskHours()` と `new WeekendHours()` がこの順で入っています。通常は 17 時、週末は 18 時に閉館します。`hours.map((entry) => entry.closingHour())` を実行します。

- A. `[17, 18]` が返る
- B. `[17, 17]` が返る
- C. `[18, 18]` が返る

<details>
<summary>解答</summary>

**A** — 配列の型から、どの要素でも `closingHour()` を呼べると分かります。実行時には各要素のメソッドが動きます。一つ目で 17、二つ目で 18 が返り、その順に並びます。

</details>
