---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-values-types-variables-undefined-vs-null]
---

# レッスン2-1 オプションプロパティと readonly

## このレッスンの目標

- [ ] 無くてもよいプロパティを型に書き、取り出した値の型を説明できる
- [ ] 値が無いときの代わりを指定し、値の有無で返す文を分けられる
- [ ] 読み取り専用のプロパティを型に書き、元の記録を変えずに新しい記録を作れる

## 2-1-1 無くてもよいプロパティ

> **プロパティ名の後ろに ? を書くと、そのプロパティは無くてもよくなります。**

町の図書室で、本の題名と返した日を貸出の記録に残します。貸し出した時点では、返した日はまだ分かりません。題名だけの記録と、返した日も持つ記録を同じ型で扱います。

無くてもよいプロパティを、オプションプロパティと呼びます。プロパティ名の後ろに `?` を書きます。次の型では、`title` は必要で、`returnedOn` は省けます。

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 返した日がまだ無い記録を用意する
const loan: Loan = { title: "海の図鑑" };
// 記録に無い返却日を取り出す
console.log(loan.returnedOn);
// => undefined
```

`const loan: Loan = { title: "海の図鑑", returnedOn: "12月5日" };` と、日付のある記録も作れます。その場合、`loan.returnedOn` の値は `"12月5日"` です。

`Loan` の `returnedOn` を取り出した値の型は `string | undefined` です。値が無い可能性があるので、戻り値の型が `string` の関数から、そのまま返すとエラーになります。

```ts
// 貸出の記録から返した日を文字列として返す関数
function returnDateText(loan: Loan): string {
  // 返した日が無い可能性を残したまま返す
  return loan.returnedOn;
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

エラーの詳細には、`undefined` を `string` としては返せないと書かれています。読む側でも、値が無い場合を扱う必要があります。

## 2-1-2 値が無いときの代わりを決める

> **?? の右には、左の値が無いときに使う値を書きます。**

貸出の状況を表示するために、返した日があればその日を、無ければ `"貸出中"` を使います。`??` は、左の値が無いときに右の値を使う書き方です。この記録では、`returnedOn` が `undefined` のときだけ右の値になります。

先ほどの `returnDateText` の、返す部分を書き換えます。

```ts
// 貸出の状況を文字列で返す関数
function returnDateText(loan: Loan): string {
  // 日付が無いときだけ、代わりの文字列を返す
  return loan.returnedOn ?? "貸出中";
}
// 日付のある記録を渡して、返した日を表示する
console.log(returnDateText({ title: "海の図鑑", returnedOn: "12月5日" }));
// => "12月5日"
// 日付のない記録を渡して、代わりの文字列を表示する
console.log(returnDateText({ title: "海の図鑑" }));
// => "貸出中"
```

`loan.returnedOn ?? "貸出中"` の型は `string` です。日付の有無にかかわらず文字列になるため、戻り値の型と合います。`loan.returnedOn` だけを返したときのエラーは出ません。

このあと、問1を解きます。

## 2-1-3 値があるかを確かめる

> **値があるかどうかは、undefined と比べて確かめます。**

返した日があるときは返却済みの文を、無いときは貸出中の文を作ります。`if` の条件に `loan.returnedOn !== undefined` と書くと、値がある場合を分けられます。

```ts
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
// 日付のある記録から案内文を作る
console.log(describeLoan({ title: "海の図鑑", returnedOn: "12月5日" }));
// => "海の図鑑は12月5日に返却済みです"
// 日付のない記録から案内文を作る
console.log(describeLoan({ title: "海の図鑑" }));
// => "海の図鑑は貸出中です"
```

`if` の中では、`loan.returnedOn` の型が `string` になります。`undefined` ではないと確かめたためです。値が無ければ `if` の中には入らず、最後の `return` で貸出中の文を返します。

`=== undefined` と書けば、値が無いときを先に扱えます。

このあと、問2〜問6を解きます。

## 2-1-4 書き換えられないプロパティ

> **readonly を付けたプロパティには、あとから代入できません。**

「海の図鑑」を貸した記録の題名が、あとから別の本に変わっては困ります。プロパティ名の前に `readonly` を書くと、そのプロパティを読み取り専用にできます。

ここからは、`Loan` の定義を次のように書き換えます。

```ts
// 題名だけを読み取り専用にした貸出の型を定義する
type Loan = { readonly title: string; returnedOn?: string };
// 作るときに題名を入れる
const loan: Loan = { title: "海の図鑑" };
// 読み取り専用ではない返却日に代入する
loan.returnedOn = "12月5日";
// 追記した日付を表示する
console.log(loan.returnedOn);
// => "12月5日"
```

オブジェクトを作るときには、`readonly` の `title` にも値を入れられます。`returnedOn` には `readonly` がないので、あとから代入できます。一方、同じ記録の `title` に代入するとエラーになります。

```ts
// 読み取り専用の題名に代入して、型のエラーを確かめる
loan.title = "山の図鑑";
// エラー: Cannot assign to 'title' because it is a read-only property.
```

エラーには、`title` が読み取り専用なので代入できないと書かれています。`readonly` は TypeScript の型検査で代入を見つける仕組みです。実行時に書き換えを止めるものではありません。

このあと、問7を解きます。

## 2-1-5 変えるときは新しいオブジェクトを作る

> **値を変えたいときは、ほかの値を写した新しいオブジェクトを作ります。**

本が返ってきたので、返した日を入れた記録が必要になりました。受け取った記録に直接代入すると、貸し出したときの状態は残りません。元の記録を残すには、題名を写し、日付を入れた新しいオブジェクトを返します。

```ts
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
// => undefined
// 新しい記録の返却日を表示する
console.log(returnedLoan.returnedOn);
// => "12月5日"
```

これは、返した日が無い記録を新しく用意して確かめる例です。`title: loan.title` で題名を写し、`returnedOn` は同じ名前の引数を使う省略記法で書いています。`readonly` の `title` も、新しいオブジェクトを作るときには値を入れられます。

元の記録の返却日は `undefined` のままです。`returnedOn` が読み取り専用だからではなく、関数が元の記録に代入していないためです。

このあと、問8〜問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オブジェクトの型のオプションプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)
- [サバイバルTypeScript: オブジェクトの型のreadonlyプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/readonly-property)
- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q02 オプションプロパティと readonly」の残りの問題に取り組みます。
