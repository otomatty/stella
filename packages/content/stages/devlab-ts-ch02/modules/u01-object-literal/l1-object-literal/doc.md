---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-type-alias]
---

# レッスン1-1 オブジェクトの型

## このレッスンの目標

- [ ] 本の題名とページ数をオブジェクトにまとめ、ドットで取り出せる
- [ ] オブジェクトの型を引数と戻り値に書き、必要なプロパティを説明できる
- [ ] 省略記法でオブジェクトを作り、型エイリアスを引数と戻り値に使える

## 1-1-1 オブジェクトで値をまとめる

> **オブジェクトにまとめた値は、ドットとプロパティ名で取り出します。**

町の図書室で、本の題名とページ数を記録します。別々の変数で持つと、本が増えるにつれて値の対応を追いにくくなります。

名前を付けた値をまとめて持つものが、オブジェクトです。波かっこの中にプロパティ名と値を書く形を、オブジェクトリテラルと呼びます。プロパティ名と値はコロンで結び、プロパティ同士はカンマで区切ります。

```ts
// 題名とページ数を持つ本を用意する
const book = { title: "海の図鑑", pages: 240 };
// 本の題名を表示する
console.log(book.title);
// => "海の図鑑"
// 本のページ数を表示する
console.log(book.pages);
// => 240
```

`book.title` では文字列を、`book.pages` では数値を取り出しています。どちらの値も、同じ本を表す `book` に入っています。

## 1-1-2 オブジェクトの型を引数に書く

> **オブジェクトの型は、波かっこの中にプロパティ名と型を並べて書きます。**

本の案内文を作る関数には、題名とページ数の両方が必要です。オブジェクトの型は、必要なプロパティとそれぞれの値の型を表します。引数の名前の後ろにコロンを置き、その型を書きます。

```ts
// 本を受け取って、題名とページ数の案内文を返す関数
function formatBook(book: { title: string; pages: number }): string {
  // 本の二つの値を案内文に埋め込んで返す
  return `${book.title}は${book.pages}ページです`;
}
// 題名とページ数を渡して、案内文を表示する
console.log(formatBook({ title: "海の図鑑", pages: 240 }));
// => "海の図鑑は240ページです"
```

型の中ではプロパティをセミコロンで区切ります。値を作る `{ title: "海の図鑑", pages: 240 }` のカンマとは区別します。

この関数に、ページ数のない本を渡してみます。

```ts
// ページ数のない本を渡して、型のエラーを確かめる
formatBook({ title: "海の図鑑" });
// エラー: Argument of type '{ title: string; }' is not assignable to parameter of type '{ title: string; pages: number; }'.
// Property 'pages' is missing in type '{ title: string; }' but required in type '{ title: string; pages: number; }'.
```

エラーの詳細には、型で必要とされている `pages` がないと書かれています。型を書いておくと、渡し忘れを実行前に見つけられます。

このあと、問1・問2を解きます。

## 1-1-3 オブジェクトを作って返す

> **オブジェクトを返す関数は、戻り値の型にオブジェクトの型を書きます。**

題名とページ数を別々に受け取り、本の情報を作る関数を考えます。引数を囲む丸かっこの後ろに、コロンと戻り値の型を書きます。`return` の後ろには、その型に合うオブジェクトリテラルを書きます。

```ts
// 題名とページ数を受け取って、本を返す関数
function buildBook(title: string, pages: number): { title: string; pages: number } {
  // 引数の値を、本のプロパティに入れて返す
  return { title: title, pages: pages };
}
// 関数が返した本を受け取る
const book = buildBook("海の図鑑", 240);
// 返ってきた本の題名を表示する
console.log(book.title);
// => "海の図鑑"
// 返ってきた本のページ数を表示する
console.log(book.pages);
// => 240
```

`title: title` の左側はプロパティ名、右側は引数の値です。戻り値の型に書く `title: string` は、値の種類を表しています。型を書く位置と、値を返す位置を見分けましょう。

## 1-1-4 名前が同じなら省略して書く

> **プロパティ名と変数名が同じなら、名前を 1 回だけ書けます。**

`{ title: title, pages: pages }` は、同じ名前を二度ずつ書いています。これを `{ title, pages }` と短く書く形が、省略記法です。引数の名前も変数名と同じように使えます。

先ほどの `buildBook` の、返す部分だけを書き換えます。

```ts
// 題名とページ数を受け取って、本を返す関数
function buildBook(title: string, pages: number): { title: string; pages: number } {
  // 同じ名前の引数を使って、本を返す
  return { title, pages };
}
// 本を作り、題名を表示する
console.log(buildBook("海の図鑑", 240).title);
// => "海の図鑑"
```

プロパティの名前と値は、省略前と同じです。ただし、名前が違う箇所は省略できません。次は、題名を受け取る引数を `title` から `name` に変更した例です。

```ts
// 題名を name、ページ数を pages で受け取る関数
function buildBook(name: string, pages: number): { title: string; pages: number } {
  // 題名には name の値を入れ、pages だけ省略する
  return { title: name, pages };
}
// 本を作り、題名を表示する
console.log(buildBook("海の図鑑", 240).title);
// => "海の図鑑"
```

`title: name` を `name` だけにすると、プロパティ名も `name` になります。題名のプロパティを `title` にするには、`title: name` と書きます。

このあと、問3〜問20を解きます。

## 1-1-5 型に名前を付ける

> **type で、オブジェクトの型に名前を付けられます。**

`formatBook` の引数と `buildBook` の戻り値には、同じ型を書いていました。この型を一か所で定義し、名前で使うように書き換えます。

型に名前を付けたものが、型エイリアスです。`type 名前 = 型;` の順に書き、型の名前は `Book` のように大文字で始めます。

```ts
// 題名とページ数を持つ型に Book という名前を付ける
type Book = { title: string; pages: number };
// 戻り値の型を Book と書く
function buildBook(title: string, pages: number): Book {
  // 題名とページ数を持つ本を返す
  return { title, pages };
}
// 引数の型にも Book を使う
function formatBook(book: Book): string {
  // 本の二つの値を案内文に埋め込んで返す
  return `${book.title}は${book.pages}ページです`;
}
// 作った本を渡して、案内文を表示する
console.log(formatBook(buildBook("海の図鑑", 240)));
// => "海の図鑑は240ページです"
```

`Book` と書いた場所では、どちらも同じオブジェクトの型を使います。型に名前を付けても、本に必要なプロパティと値の型は変わりません。

このあと、応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オブジェクトの型注釈](https://typescriptbook.jp/reference/values-types-variables/object/type-annotation-of-objects)
- [サバイバルTypeScript: Shorthand property names](https://typescriptbook.jp/reference/values-types-variables/object/shorthand-property-names)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q01 オブジェクトの型」の残りの問題に取り組みます。
