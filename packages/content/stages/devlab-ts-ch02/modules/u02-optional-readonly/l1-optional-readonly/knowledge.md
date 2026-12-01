---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-values-types-variables-undefined-vs-null]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-optional-property -->

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 返した日がまだ無い記録を用意する
const loan: Loan = { title: "海の図鑑" };
// 返した日を取り出して表示する
console.log(loan.returnedOn);
```

- A. 空の文字列 `""`
- B. `undefined`
- C. 文字列の `"returnedOn"`

<details>
<summary>解答</summary>

**B** — `returnedOn` は省けるプロパティです。この記録には無いので、取り出した値は `undefined` になります。

</details>

### Q2. 次の関数の戻り値の型と、表示される値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-nullish-coalescing -->

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 返した日か、代わりの文字列を返す関数
function returnDateText(loan: Loan) {
  // 日付が無いときだけ、貸出中という文字列を返す
  return loan.returnedOn ?? "貸出中";
}
// 日付のある記録の表示を確かめる
console.log(returnDateText({ title: "海の図鑑", returnedOn: "12月5日" }));
```

- A. `string | undefined` と `undefined`
- B. `string` と `"貸出中"`
- C. `string` と `"12月5日"`

<details>
<summary>解答</summary>

**C** — `??` の左に日付があるので、その文字列を返します。日付が無い場合も右の文字列を返すため、関数の戻り値の型は `string` になります。

</details>

### Q3. 次のコードが表示する文はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-check-undefined -->

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 貸出の記録に応じた案内文を返す関数
function describeLoan(loan: Loan): string {
  // 返した日があるかを確かめる
  if (loan.returnedOn !== undefined) {
    // 日付があるときは、返却済みの文を返す
    return `${loan.title}は${loan.returnedOn}に返却済みです`;
  }
  // 日付が無いときは、貸出中の文を返す
  return `${loan.title}は貸出中です`;
}
// 日付のない記録から案内文を作る
console.log(describeLoan({ title: "海の図鑑" }));
```

- A. `"海の図鑑は貸出中です"`
- B. `"海の図鑑はundefinedに返却済みです"`
- C. `"海の図鑑は12月5日に返却済みです"`

<details>
<summary>解答</summary>

**A** — `loan.returnedOn` は `undefined` なので、`if` の条件は成り立ちません。最後の `return` で、貸出中の文を返します。

</details>

### Q4. 次のコードは型のエラーなく実行でき、`"12月5日"` を表示します。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t4-readonly-property -->

```ts
// 題名だけを読み取り専用にした貸出の型を定義する
type Loan = { readonly title: string; returnedOn?: string };
// 作るときに題名を入れる
const loan: Loan = { title: "海の図鑑" };
// 返した日を追記する
loan.returnedOn = "12月5日";
// 返した日を表示する
console.log(loan.returnedOn);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 読み取り専用なのは `title` だけです。`returnedOn` には代入できるので、追記した `"12月5日"` が表示されます。

</details>

### Q5. 次のコードが順に表示する値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-new-object -->

```ts
// 題名だけを読み取り専用にした貸出の型を定義する
type Loan = { readonly title: string; returnedOn?: string };
// 元の記録と日付を受け取り、新しい記録を返す関数
function markReturned(loan: Loan, returnedOn: string): Loan {
  // 題名を写し、日付を入れた新しいオブジェクトを返す
  return { title: loan.title, returnedOn };
}
// 返した日がまだ無い元の記録を用意する
const loan: Loan = { title: "海の図鑑" };
// 返した日を入れた新しい記録を受け取る
const returnedLoan = markReturned(loan, "12月5日");
// 元の記録の返却日を表示する
console.log(loan.returnedOn);
// 新しい記録の返却日を表示する
console.log(returnedLoan.returnedOn);
```

- A. `"12月5日"`、`"12月5日"`
- B. `undefined`、`"12月5日"`
- C. `undefined`、`undefined`

<details>
<summary>解答</summary>

**B** — 関数は元の記録に代入せず、新しいオブジェクトを返します。元の `loan.returnedOn` は `undefined` のまま、新しい `returnedLoan.returnedOn` だけが `"12月5日"` になります。

</details>

### Q6. 無くてもよいプロパティを何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-optional-property -->

- A. 読み取り専用のプロパティ
- B. 型エイリアス
- C. オプションプロパティ

<details>
<summary>解答</summary>

**C** — 「無くてもよいプロパティ」をオプションプロパティと呼び、名前の後ろに `?` を書きます。読み取り専用はあとからの代入を制限し、型エイリアスは型に名前を付けます。

</details>

### Q7. プロパティに付ける readonly の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-readonly-property -->

- A. そのプロパティは無くてもよくなります。
- B. そのプロパティには、あとから代入できません。
- C. プロパティ名と変数名が同じとき、名前を 1 回だけ書けます。

<details>
<summary>解答</summary>

**B** — 「readonly を付けたプロパティには、あとから代入できません」。A はオプションプロパティ、C は省略記法の説明です。

</details>
