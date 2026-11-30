---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-switch, SRC-mdn-js-math-pi]
---

# レッスン4-1 種類を確かめて使う

## このレッスンの目標

- [ ] 種類ごとに形が違うオブジェクトの型を書ける
- [ ] 文字列や真偽値で種類を確かめ、各形のプロパティを使える
- [ ] 全候補を扱う関数や、型に合うオブジェクトを返す関数を書ける

## 4-1-1 種類ごとに形の違うオブジェクトの型

> **種類を表すリテラル型のプロパティを付け、形ごとに | でつなぎます。**

本とDVDを同じ一覧で扱うため、二つのオブジェクトの型を `|` でつなぎます。各形には、種類を表す `kind` を書きます。`kind` の型は広い `string` にせず、`"book"` と `"dvd"` に分けます。

このように、共通のプロパティの値で形を区別できる型を、判別可能なユニオン型と呼びます。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の記録を作る
const bookItem: LibraryItem = { kind: "book", pages: 96 };
// DVDの記録を作る
const dvdItem: LibraryItem = { kind: "dvd", minutes: 40 };
// どちらにもある種類を表示する
console.log(bookItem.kind, dvdItem.kind);
// => "book" "dvd"
```

`kind` は両方の形にあるので、種類をまだ確かめていなくても読めます。`pages` は本だけ、`minutes` はDVDだけにあります。引数として `LibraryItem` を受け取った関数は、どちらも来る可能性を考える必要があります。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本かDVDか分からない引数からページ数を読む
function readPages(item: LibraryItem): number {
  // DVDには pages が無いため、型のエラーになる
  return item.pages;
  // エラー: Property 'pages' does not exist on type 'LibraryItem'.
  // Property 'pages' does not exist on type '{ kind: "dvd"; minutes: number; }'.
}
```

LibraryItem の引数にはDVDも渡せます。共通の kind は読めますが、片方だけにある pages は、種類が分かるまで読めません。

## 4-1-2 kind を比べてその形として使う

> **判別用のプロパティを比べると、その種類のプロパティを使えます。**

`item.kind === "book"` が成り立つ分岐では、`item` は本の形です。そこで `pages` を読むと型のエラーは出ません。分岐の中で `return` すると、残りの処理にはDVDの形だけが進みます。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 種類に合う案内文を返す
function itemCaption(item: LibraryItem): string {
  // 本ならページ数を使って返す
  if (item.kind === "book") {
    return `${item.pages}ページ`;
  }
  // 本の分岐は戻ったので、残るDVDの時間を使う
  return `${item.minutes}分`;
}
// 本の案内を表示する
console.log(itemCaption({ kind: "book", pages: 96 }));
// => "96ページ"
```

`kind` という名前に決まっているわけではありません。予約なら `phase`、貸出方法なら `method` など、自分で決められます。比較に使うプロパティ名は、型の全候補でそろえます。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の分岐でDVD専用の値を読もうとする
function wrongCaption(item: LibraryItem): string {
  // 本だと分かっているので minutes は読めない
  if (item.kind === "book") {
    return String(item.minutes);
    // エラー: Property 'minutes' does not exist on type '{ kind: "book"; pages: number; }'.
  }
  // DVDなら時間を表示する
  return `${item.minutes}分`;
}
```

kind という綴りが絞り込みを起こすのではありません。型に書いた候補と、条件で比べた値との対応をTypeScriptが確かめます。

## 4-1-3 switch で種類ごとに分ける

> **switch の各 case で全候補を return すると、関数の末尾に戻り値を足す必要はありません。**

`switch` は、かっこ内の値と各 `case` の候補を比べる文です。ここでは `item.kind` を調べ、`"book"` と `"dvd"` をそれぞれの `case` に書きます。

各 `case` の中では、対応する形へ型が絞られます。次の関数は全候補で `return` するため、`switch` の後ろに戻り値を足す必要がありません。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 種類をswitchで調べる案内関数
function itemCaption(item: LibraryItem): string {
  switch (item.kind) {
    // 本に一致したらページ数を返す
    case "book":
      return `${item.pages}ページ`;
    // DVDに一致したら再生時間を返す
    case "dvd":
      return `${item.minutes}分`;
  }
}
// DVDの分岐を確かめる
console.log(itemCaption({ kind: "dvd", minutes: 40 }));
// => "40分"
```

`return` は関数そのものを終えます。本の分岐がDVDの分岐へ進むことはありません。型にある候補の一つを書き忘れると、その値を受け取ったときに戻り値が無くなります。

このレッスンでは、各 `case` を `return` で終える形を使います。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDの場合に返す値が無い
function incompleteCaption(item: LibraryItem): string {
  // エラー: Function lacks ending return statement and return type does not include 'undefined'.
  // 本だけを扱っても全候補はそろわない
  switch (item.kind) {
    case "book":
      return `${item.pages}ページ`;
  }
}
```

戻り値は string と決めています。しかしDVDでは値を返さず関数の終わりに届きます。すべての候補で return すると、この道が無くなります。

## 4-1-4 Math.PI で円周率を使う

> **Math.PI は円周率を表す数値で、丸い机の周囲は 2 * Math.PI * 半径で求められます。**

円の周囲の長さを直径で割った比を、円周率と呼びます。`Math.PI` は円周率に近い数値で、およそ `3.14159` です。小数を自分で書く代わりに、式の中でこの値を読みます。

丸い閲覧机の半径を `radius` とすると、直径は `2 * radius` です。それに円周率を掛けると周囲の長さになります。

```ts
// 閲覧机の半径をメートルで用意する
const radius = 0.6;
// 直径に円周率を掛けて、周囲の長さを求める
const rimMeters = 2 * Math.PI * radius;
// 小数第2位までの文字列で表示する
console.log(rimMeters.toFixed(2));
// => "3.77"
```

半径をメートルで用意したので、結果もメートルです。`toFixed(2)` は表示用の文字列を作る既習の書き方です。計算した `rimMeters` 自体は数値のままです。

`Math.PI` は関数ではありません。値を使う位置にそのまま書きます。

```ts
// 数値である円周率を、関数のように呼ぼうとする
console.log(Math.PI());
// エラー: This expression is not callable.
// Type 'Number' has no call signatures.
```

Math.PI は数値のプロパティなので、後ろにかっこは付けません。Math.PI() と書くと、数値を関数として呼ぼうとした型のエラーになります。

このあと、問1〜問4を解きます。

## 4-1-5 種類をそろえて新しいオブジェクトを返す

> **ユニオン型の値を返すときは、判別用の値とその種類のプロパティをそろえます。**

戻り値の型にもユニオン型を使えます。受け取った記録の種類を確かめ、返すオブジェクトにも同じ種類を付けます。この例では、本はそのまま返し、DVDは上映時間を2倍にした新しい値を返します。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDの上映時間を変えた記録を返す
function planRepeat(item: LibraryItem): LibraryItem {
  // 本は変更しない
  if (item.kind === "book") {
    return item;
  }
  // DVDの種類と時間をそろえた新しい値を返す
  return { kind: "dvd", minutes: item.minutes * 2 };
}
// DVDの新しい記録を表示する
console.log(planRepeat({ kind: "dvd", minutes: 40 }));
// => { kind: "dvd", minutes: 80 }
```

`item.minutes * 2` は、DVDだけが残った場所で計算しています。返す値の `kind: "dvd"` と `minutes` が型の一方の形を満たします。元の記録へ代入していないため、元のDVDの時間は変わりません。

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDに、本のプロパティを付けてしまう
const wrongItem: LibraryItem = { kind: "dvd", pages: 80 };
// エラー: Object literal may only specify known properties, and 'pages' does not exist in type '{ kind: "dvd"; minutes: number; }'.
```

kind が dvd なら必要なのは minutes です。pages を入れてもDVDの形にはなりません。種類とそれに対応する値を一緒に書きます。

このあと、問5〜問15を解きます。

## 4-1-6 true と false で見分ける

> **true と false を判別用の型にすると、if で分けて各形のプロパティを読めます。**

判別に使う値は文字列に限りません。`true` と `false` もリテラル型として書けます。棚の検索結果は、`found: true` の形に `shelf`、`found: false` の形に `reason` を持たせます。

```ts
// 見つかったときだけ棚の場所を持つ
type ShelfSearch = { found: true; shelf: string } | { found: false; reason: string };
// 見つかったかどうかで案内を選ぶ
function shelfMessage(result: ShelfSearch): string {
  // true のときだけ棚の場所を読める
  if (result.found) {
    return result.shelf;
  }
  // false のときは見つからなかった理由を読む
  return result.reason;
}
// 見つからなかった結果を表示する
console.log(shelfMessage({ found: false, reason: "返却待ちです" }));
// => "返却待ちです"
```

`if (result.found)` は `found` が `true` の場合を扱います。`if (result.found === true)` と明示しても分けられます。両方の形を `found: boolean` にすると、真偽値と形の対応が型から分からなくなります。

既習の条件演算子でも同じ判別ができます。`result.found ? result.shelf : result.reason` と書くと、真の場合と偽の場合で読むプロパティを分けられます。

```ts
// 見つかったときだけ棚の場所を持つ
type ShelfSearch = { found: true; shelf: string } | { found: false; reason: string };
// 見つかった形の中で、失敗の理由を読もうとする
function wrongShelfMessage(result: ShelfSearch): string {
  // true の形に reason は無い
  if (result.found) {
    return result.reason;
    // エラー: Property 'reason' does not exist on type '{ found: true; shelf: string; }'.
  }
  return result.reason;
}
```

true と false を両方とも boolean と書くと、真偽値だけで二つの形を区別できません。各形には対応するリテラル型を書きます。

このあと、問16〜問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: switch文](https://typescriptbook.jp/reference/statements/switch)
- [MDN: Math.PI](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Math/PI)

[知識問題](knowledge.md)で理解を確かめてから、この単元の残りの課題に取り組みます。
