---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-values-types-variables-undefined-vs-null]
---

# レッスン3-1 値が無い場合に読み取りを止める

## このレッスンの目標

- [ ] 値が無い可能性を型に書ける
- [ ] プロパティ・メソッド・添字にオプショナルチェーンを使える
- [ ] 入れ子の値が無い場合に代わりの表示を使える

## 3-1-1 無いかもしれない値のプロパティを読む

> **?. でプロパティを読むと、値が undefined のときは読み取りを止めて undefined になります。**

蔵書の入力途中には、題名がまだない記録もあります。題名の文字数を表示するとき、未入力の記録も扱う必要があります。

`bookTitle?.length` は、題名があれば文字数を読み、`undefined` なら読み取りを止めます。この書き方をオプショナルチェーンと呼びます。

読み取りを止めた結果も `undefined` です。`?.` だけで0に変わるわけではありません。0を表示したいときは、02章で使った `?? 0` を後ろに書きます。

```ts
// 題名が未入力の場合も受け取る
function titleWidth(bookTitle: string | undefined): number {
  // 題名があれば文字数を読み、なければ0を使う
  return bookTitle?.length ?? 0;
}
// 入力済みと未入力を確かめる
console.log(titleWidth("海の本"), titleWidth(undefined));
// => 3 0
```

```ts
// 未入力かもしれない題名を受け取る
function titleWidth(bookTitle: string | undefined): number {
  // 直接読むと、題名がない場合を扱えない
  return bookTitle.length;
  // エラー: 'bookTitle' is possibly 'undefined'.
}
```

`bookTitle.length` は常に題名がある前提です。`?.` を使うと、値が無い場合にその読み取りを行わずに済みます。

このあと、問1を解きます。

## 3-1-2 null で値が無いことを表す

> **null を型の候補に含めると、値が無いことを null で表せます。**

題名の登録を取り消した記録には、「題名なし」と分かる値を入れます。文字列が入る欄にも、不在を表す値が必要です。

`null` は値が無いことを表す値です。`string | null` と書くと、文字列か `null` を持てます。この教材では、題名を登録しないと決めた場合に `null` を使います。

省いたプロパティを読むと `undefined` になります。一方、`null` は値として明示して入れます。この使い分けは例の設計であり、どのAPIでも同じ意味になるとは限りません。

`?.` が読み取りを止めるのは `null` または `undefined` のときです。`??` もこの2つの場合に代わりの値を使います。空文字列や0には代わりの値を使いません。

```ts
// 題名なしをnullで表す
function catalogTitleWidth(bookTitle: string | null): number {
  // nullでも読み取りを止め、0を返す
  return bookTitle?.length ?? 0;
}
// 題名なしの場合を確かめる
console.log(catalogTitleWidth(null));
// => 0
```

```ts
// 文字列だけの型にはnullを入れられない
const catalogTitle: string = null;
// エラー: Type 'null' is not assignable to type 'string'.
```

この章では `strict` を有効にします。`null` を使うなら、型にも `| null` を書いて不在を表します。

## 3-1-3 値があるときだけメソッドを呼ぶ

> **値の後ろに ?. を置くと、その値があるときだけメソッドを呼べます。**

棚の管理コードを大文字で印刷します。まだコードを決めていない棚も、印刷を止めずに案内を出したい場面です。

`shelfCode?.toUpperCase()` は、コードが文字列なら大文字にします。コードが `null` や `undefined` なら、メソッドを呼ばず `undefined` になります。

`?? "未登録"` を続けると、コードが無い場合の表示を決められます。文字列はあっても空の場合には、その空文字列が結果として残ります。

```ts
// コードのない棚も受け取る
function printedShelfCode(shelfCode: string | null): string {
  // コードがあるときだけ大文字にする
  return shelfCode?.toUpperCase() ?? "未登録";
}
// 登録済みと未登録を確かめる
console.log(printedShelfCode("e-2"), printedShelfCode(null));
// => "E-2" "未登録"
```

```ts
// コードがない可能性を型に書く
function printedShelfCode(shelfCode: string | null): string {
  // nullの可能性を残して呼び出すとエラー
  return shelfCode.toUpperCase();
  // エラー: 'shelfCode' is possibly 'null'.
}
```

ここでは文字列の値があるかを確かめます。`toUpperCase()` の呼び出しより前に `?.` を置きます。

このあと、問2〜問4を解きます。

## 3-1-4 無いかもしれない文字列の添字を読む

> **?.[添字] と書くと、文字列が無いときは読み取りを止められます。**

棚のコードの先頭文字をラベルに使います。コードが未入力だったり、空文字列だったりする場合もあります。

添字を使うときは `shelfCode?.[0]` と書きます。`?.` と角かっこを続け、文字列があるときだけ先頭を読みます。

この章の `noUncheckedIndexedAccess` が有効な環境では、文字列を添字で読んだ結果にも `undefined` が含まれます。空文字列には先頭の文字がないためです。コード自体が無い場合と、文字が無い場合の両方を `??` で補えます。

```ts
// 棚コードの先頭をラベルに使う
function shelfInitial(shelfCode: string | undefined): string {
  // 先頭がなければ代わりの記号を使う
  return shelfCode?.[0] ?? "-";
}
// 未入力、空文字列、入力済みを確かめる
console.log(shelfInitial(undefined), shelfInitial(""), shelfInitial("E-2"));
// => "-" "-" "E"
```

```ts
// 先頭の文字を読んで返そうとする
function shelfInitial(shelfCode: string | undefined): string {
  // ?.だけでは戻り値からundefinedは消えない
  return shelfCode?.[0];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

文字が無いことを呼び出し元へ伝えるなら、戻り値を `string | undefined` にできます。必ず文字列を返したいなら、`??` で補います。

このあと、問5を解きます。

## 3-1-5 入れ子のプロパティを ?. でたどる

> **入れ子をたどる途中に無いかもしれない値があれば、その値の直後に ?. を置きます。**

入荷した本には、棚がまだ決まっていないものがあります。棚の記録がある本だけ、その中の名前を読みます。

`book.shelf` が省ける場合は、`book.shelf?.name` と書きます。外側の `book` は必ずあり、内側の `shelf` が無いかもしれないからです。

`?.` は、どこかに1つ置けばすべての不在を処理できる記号ではありません。どの値が無い可能性を持つかを、型を見て確かめます。

```ts
// 棚の記録を省ける蔵書の型
type CatalogBook = { shelf?: { name: string } };
// 棚がなければ未配架と表示する
const shelfCaption = (book: CatalogBook): string => book.shelf?.name ?? "未配架";
// 棚の有無で表示を確かめる
console.log(shelfCaption({}), shelfCaption({ shelf: { name: "図鑑" } }));
// => "未配架" "図鑑"
```

```ts
// 棚の記録を省ける蔵書の型
type CatalogBook = { shelf?: { name: string } };
// 外側に?.を置いてもshelfの不在は扱えない
const shelfCaption = (book: CatalogBook): string => book?.shelf.name;
// エラー: 'book.shelf' is possibly 'undefined'.
```

`book?.` は `book` の有無を確かめます。この型で確かめたいのは `shelf` なので、`book.shelf?.name` にします。

入れ子の先も省ける場合は、無い可能性のある値ごとに `?.` を置きます。

```ts
// 棚も、棚の中のラベルも省ける
type CatalogBook = { shelf?: { label?: { text: string } } };
// 途中のどちらかがなければ、文字列で補う
const shelfLabel = (book: CatalogBook): string => book.shelf?.label?.text ?? "ラベルなし";
// 棚はあるがラベルがない場合を確かめる
console.log(shelfLabel({ shelf: {} }));
// => "ラベルなし"
```

省略の代わりに `null` を使う型も同じように読めます。`{ shelf: { name: string } | null }` なら `book.shelf?.name` で止められます。内側の名前も `name?: string` なら、棚があっても名前が無い場合があります。

このあと、問6・問7を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)
- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)

[知識問題](knowledge.md)で理解を確かめてから、この単元の課題の残りの問題に取り組みます。

