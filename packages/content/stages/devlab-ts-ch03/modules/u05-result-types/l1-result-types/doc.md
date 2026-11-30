---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-exception]
---

# レッスン5-1 成功したかを戻り値に含める

## このレッスンの目標

- [ ] 成功と失敗を表す戻り値の型を書ける
- [ ] 成功したときだけ値を読み、失敗時の案内を返せる
- [ ] 失敗を先に返す処理や、&& の右側で成功値を使う処理を書ける

## 5-1-1 成功と失敗を 1 つの型で表す

> **成功の値と失敗の理由を、ok で見分ける一つのユニオン型にまとめます。**

貸出の受付結果を、成功と失敗の二つに分けます。成功には `days`、失敗には `message` を持たせ、どちらかを `ok` で見分けます。

成功・失敗を表す型を Result 型と呼びます。TypeScript に最初から用意された型ではありません。この教材では `LoanCheck` という名前を自分で付けます。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した結果には日数を入れる
const allowed: LoanCheck = { ok: true, days: 14 };
// 失敗した結果には案内文を入れる
const denied: LoanCheck = { ok: false, message: "返却待ちです" };
// それぞれの値を表示する
console.log(allowed, denied);
// => { ok: true, days: 14 } { ok: false, message: "返却待ちです" }
```

関数の戻り値にも `LoanCheck` を書けます。成功を返すなら `{ ok: true, days }`、失敗なら `{ ok: false, message }` という形をそろえます。これらの短い書き方は、同名の引数を使う02章の省略記法です。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 日数から、受付できた結果を作る
function approvedLoan(days: number): LoanCheck {
  // 日数を持つ成功を返す
  return { ok: true, days };
}
// 案内文から、受付できなかった結果を作る
function declinedLoan(message: string): LoanCheck {
  // 案内文を持つ失敗を返す
  return { ok: false, message };
}
// 二つの関数の戻り値を確かめる
console.log(approvedLoan(14), declinedLoan("貸出を休止しています"));
// => { ok: true, days: 14 } { ok: false, message: "貸出を休止しています" }
```

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功と書きながら、失敗の案内文だけを入れる
const wrongCheck: LoanCheck = { ok: true, message: "返却待ちです" };
// エラー: Object literal may only specify known properties, and 'message' does not exist in type '{ ok: true; days: number; }'.
```

ok が true の形には days が必要です。ok と中身を対応させておくと、成功なのに日数が無い記録を型の検査で見つけられます。

このあと、問1・問2を解きます。

## 5-1-2 ok を確かめてから値を読む

> **ok で成功か失敗かを確かめてから、その結果にあるプロパティを読みます。**

`ok` は成功と失敗の両方にあります。その値はそのまま読めますが、成功にしかない `days` は、成功と分かった場所で読みます。条件演算子を使うと、成功時の日数と失敗時の代わりの値を選べます。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 結果に応じた表示用の日数を返す
function loanDaysForDisplay(result: LoanCheck, fallback: number): number {
  // 成功の枝でだけ days を読み、失敗の枝では代わりを使う
  return result.ok ? result.days : fallback;
}
// 失敗した場合の表示を確かめる
console.log(loanDaysForDisplay({ ok: false, message: "返却待ちです" }, 0));
// => 0
```

`result.ok` 自体を返せば、成功したかどうかの真偽値になります。失敗の案内文を読みたい場合は、逆に失敗の枝で `message` を使います。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功時と失敗時で、表示する案内を分ける
function loanMessageForDisplay(result: LoanCheck): string {
  // 成功の枝では日数、失敗の枝では案内文を読む
  return result.ok ? `${result.days}日貸し出します` : result.message;
}
// 失敗の案内を表示する
console.log(loanMessageForDisplay({ ok: false, message: "返却待ちです" }));
// => "返却待ちです"
```

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 失敗の可能性を残したまま日数を返す
function uncheckedDays(result: LoanCheck): number {
  // days は成功の形にしかない
  return result.days;
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

ok はどちらの形にもあるので、そのまま読めます。days や message を読むときは、成功か失敗かを分ける必要があります。

このあと、問3〜問5を解きます。

## 5-1-3 例外を投げずに失敗を返す

> **条件を満たさないときは失敗の値を return し、呼び出し元で結果を扱います。**

1日未満の貸出を断る関数を作ります。ここでは有限の整数が入力される前提で、1日以上かだけを確かめます。条件に合わなければ失敗の値を返し、合えば日数を持つ成功を返します。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// ここでは有限の整数の日数を受け取る
function checkLoanDays(days: number): LoanCheck {
  // 1日未満なら失敗として関数を終える
  if (days < 1) {
    return { ok: false, message: "日数を確認してください" };
  }
  // 条件を満たした日数を成功として返す
  return { ok: true, days };
}
// 0日では、失敗の値を受け取れる
console.log(checkLoanDays(0));
// => { ok: false, message: "日数を確認してください" }
```

`return` で失敗の値を受け取った呼び出し元は、`ok` を確かめて次の処理を選べます。`throw new Error(...)` は例外の処理へ移るため、戻り値として失敗を受け取る書き方とは動きが違います。

失敗時にも戻り値の型を満たす必要があります。案内文の文字列だけを返すと、`LoanCheck` の形にはなりません。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 有限の整数の日数を受け取り、受付結果を返す
function checkLoanDays(days: number): LoanCheck {
  // 貸し出せない日数なら失敗を返す
  if (days < 1) {
    return { ok: false, message: "日数を確認してください" };
  }
  // 日数を持つ成功を返す
  return { ok: true, days };
}
// 呼び出し元で受付結果を受け取る
const checkedLoan = checkLoanDays(0);
// 失敗を返した場合も、この行へ進んで案内を表示できる
console.log(checkedLoan.ok ? `${checkedLoan.days}日` : checkedLoan.message);
// => "日数を確認してください"
```

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 案内文だけでは受付結果の型を満たさない
function wrongLoanCheck(days: number): LoanCheck {
  // 文字列だけを返してしまう
  if (days < 1) {
    return "日数を確認してください";
    // エラー: Type 'string' is not assignable to type 'LoanCheck'.
  }
  // 成功時は型に合う値を返す
  return { ok: true, days };
}
```

どちらも現在の関数の処理を止めます。違いは、戻り値として受け取れるかどうかです。ここでは想定内の入力の失敗を、成功と同じ戻り値の経路で扱います。

このあと、問6〜問8を解きます。

## 5-1-4 失敗はそのまま返す

> **失敗を先に return すると、残りの処理では成功時の値を使えます。**

失敗した結果に新しい処理を重ねないよう、失敗の場合を先に返します。`if (!result.ok)` の中では失敗の形です。そのまま `return result` とすると、案内文を作り直さずに引き継げます。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した貸出だけを3日延長する
function extendCheckedLoan(result: LoanCheck): LoanCheck {
  // 失敗の形は戻り値の型にも合うので、そのまま返す
  if (!result.ok) {
    return result;
  }
  // この行に進むのは成功の場合だけ
  return { ok: true, days: result.days + 3 };
}
// 成功した日数を延長する
console.log(extendCheckedLoan({ ok: true, days: 7 }));
// => { ok: true, days: 10 }
```

この関数の戻り値も `LoanCheck` なので、失敗の形はそのまま返せます。呼び出し元の戻り値が別の型なら、失敗の形がその型にも含まれるかを確かめます。

成功時は、日数を更新した新しいオブジェクトを返します。失敗時は元の結果を返すため、案内文は変わりません。複数の結果を扱うときも、順番に失敗を確かめて先に返せます。

02章の `for-of` でも同じです。繰り返しの中で失敗を `return` すれば関数全体が終わり、そこを通らなかった場合だけ、その回の成功値を使えます。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した日数だけを3日延長する
function extendCheckedLoan(result: LoanCheck): LoanCheck {
  // 失敗なら、受け取った理由をそのまま返す
  if (!result.ok) {
    return result;
  }
  // 成功の場合だけ、新しい日数を返す
  return { ok: true, days: result.days + 3 };
}
// 失敗の案内文が引き継がれることを確かめる
console.log(extendCheckedLoan({ ok: false, message: "返却待ちです" }));
// => { ok: false, message: "返却待ちです" }
```

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 失敗を表示するだけでは、成功だけに絞れない
function uncheckedExtension(result: LoanCheck): LoanCheck {
  // 表示したあとも、失敗の値のまま次の行へ進む
  if (!result.ok) {
    console.log(result.message);
  }
  // 失敗の可能性が残るため days は読めない
  return { ok: true, days: result.days + 3 };
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

失敗の分岐が return で終わることが肝心です。console.log だけなら、その後にも失敗の値が進むため、days を読む場所で型のエラーになります。

このあと、問9〜問16を解きます。

## 5-1-5 かつの右側で成功した値を読む

> **&& の右側は左側が真のときだけ評価されるので、ok の確認後に成功時の値を読めます。**

`&&` の右側が評価されるのは、左側が真のときだけです。左側を `result.ok` にすると、右側では成功の形に絞られます。その場所なら `result.days` を比較できます。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した日数が必要日数に足りないかを調べる
function needsLongerLoan(result: LoanCheck, minDays: number): boolean {
  // 左がtrueのときだけ、右で成功の値を読む
  return result.ok && result.days < minDays;
}
// 成功しているが、7日は10日に足りない
console.log(needsLongerLoan({ ok: true, days: 7 }, 10));
// => true
```

`ok` が `false` なら、日数の比較をせずに式は `false` になります。`ok` が `true` なら、日数の比較の結果になります。

`if (result.ok && result.days < minDays)` と書けば、成功した日数が足りない場合だけ分岐に入れます。そこで新しい失敗を返し、分岐の外では元の結果を返す、という組み合わせも使えます。

判別は左から行います。日数の比較を左に置くと、まだ失敗の可能性が残っています。

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 判別する前に日数を読もうとする
function wrongLoanOrder(result: LoanCheck, minDays: number): boolean {
  // 左側の時点では失敗の形も残っている
  return result.days < minDays && result.ok;
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

右に ok を書いても、すでに左で読もうとしている days の型は絞れません。左から評価される順に、成功の確認、日数の比較と並べます。

このあと、問17〜問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: 例外処理](https://typescriptbook.jp/reference/statements/exception)

[知識問題](knowledge.md)で理解を確かめてから、この単元の残りの課題に取り組みます。
