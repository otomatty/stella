---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-exception]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. この教材でいう Result 型の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-result-type -->

貸出の受付結果を `LoanCheck` と名付けています。

- A. TypeScript の組み込み型なので、型定義は不要です
- B. 成功と失敗を表す型の呼び名で、型名や中身は自分で定義します
- C. 失敗したら必ず例外を投げる型です

<details>
<summary>解答</summary>

**B** — LoanCheck は教材で定義したユニオン型です。成功時の日数と失敗時の案内文を、それぞれ値として持ちます。

</details>

### Q2. 条件演算子のどちらの枝で days を読めますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-read-result -->

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 結果に合わせて表示用の日数を返す
function loanDaysForDisplay(result: LoanCheck, fallback: number): number {
  // 成功したときだけ日数を読む
  return result.ok ? result.days : fallback;
}
// 成功した場合を表示する
console.log(loanDaysForDisplay({ ok: true, days: 14 }, 0));
// => 14
```

- A. `result.ok` が真の枝
- B. `result.ok` が偽の枝
- C. 判別しなくても、どちらの枝でも読める

<details>
<summary>解答</summary>

**A** — ok が true の形だけが days を持ちます。false の枝には message があり、days はありません。

</details>

### Q3. 失敗のオブジェクトを return した関数を呼ぶと、呼び出し元はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-return-failure -->

失敗時の戻り値は `{ ok: false, message: "日数を確認してください" }` です。

- A. 必ず例外が発生し、呼び出し元の次の行は実行されません
- B. 失敗時は `undefined` だけを受け取ります
- C. 失敗の値を受け取り、`ok` を確かめて後続の処理を選べます

<details>
<summary>解答</summary>

**C** — return はオブジェクトを普通の戻り値として返します。ok が false であること自体は、例外を発生させません。

</details>

### Q4. 失敗の分岐で console.log するだけでは、その後に days を読めないのはなぜですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-pass-failure -->

`if (!result.ok)` の中で `console.log(result.message)` を実行した後にも処理が続きます。

- A. 表示しただけでは関数が終わらず、失敗の値も次の行に進むから
- B. `console.log` が `ok` を `true` に変えるから
- C. 一度表示したプロパティは二度と読めないから

<details>
<summary>解答</summary>

**A** — 失敗の道を return で終えると、残る道では成功の形だけになります。表示だけではその道が残ります。

</details>

### Q5. ok が false のとき、この関数が days を読まずに false を返せる理由はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-and-narrowing -->

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した日数が必要日数に足りないかを調べる
function needsLongerLoan(result: LoanCheck, minDays: number): boolean {
  // 成功したときだけ右側で日数を比較する
  return result.ok && result.days < minDays;
}
// 失敗時には日数を読まずに返る
console.log(needsLongerLoan({ ok: false, message: "返却待ちです" }, 10));
// => false
```

- A. 無い `days` は自動で0になるから
- B. `&&` は左が偽なら右を評価しないから
- C. `&&` は必ず右から評価するから

<details>
<summary>解答</summary>

**B** — 左の ok が false なので右には進みません。成功のときだけ右側で days を比較します。

</details>
