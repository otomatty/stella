---
sourceRefs: [SRC-typescriptbook-values-types-variables-structural-subtyping]
id: 7-1-1
title: 型は形で決まる
takeaway: "引数の型に書いたプロパティを持つオブジェクトなら、型の名前が違っても渡せます。"
introduces: ["構造的型付け"]
requires: ["オブジェクトの型", "型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-1 型は形で決まる

<!-- ノート: 町の図書室で、本と雑誌の題名を棚のラベルにします。 -->

---

# 本も雑誌も同じラベルにしたい

```ts
// 本は、題名とページ数と著者を持つ
type Book = { title: string; pages: number; author: string };
// 雑誌は、題名とページ数と号数を持つ
type Magazine = { title: string; pages: number; issue: number };
// 棚に置く本を用意する
const book: Book = { title: "海の図鑑", pages: 240, author: "山田" };
// 棚に置く雑誌を用意する
const magazine: Magazine = { title: "月刊 星空", pages: 80, issue: 12 };
```

ラベルに使うのは題名だけです。
引数を `Book` にすると、著者を持たない雑誌は渡せません。
雑誌用にも同じ処理の関数を作る必要があるでしょうか。

<!-- ノート: 本には author、雑誌には issue があります。引数の型を Book のままにすると、雑誌用にもう一つ関数が要ります。どちらのラベルにも、題名しか使いません。 -->

---

# 覚えること

引数の型に書いたプロパティを持つオブジェクトなら、型の名前が違っても渡せます。

<!-- ノート: 引数の型には、関数が使う title と、その型の string を書きます。本も雑誌も、文字列の title を持っています。 -->

---

# 題名を持つものを受け取る

```ts
// 題名を受け取って、棚のラベルを返す関数
function shelfLabel(item: { title: string }): string {
  // 題名をかっこで囲んで返す
  return `【${item.title}】`;
}
// 本のラベルを表示する
console.log(shelfLabel(book));
// => "【海の図鑑】"
// 雑誌のラベルを表示する
console.log(shelfLabel(magazine));
// => "【月刊 星空】"
```

`Book` も `Magazine` も、必要な `title: string` を持っています。
この呼び出しでは、`pages`・`author`・`issue` の有無は問いません。

<!-- ノート: 型の名前が違う本と雑誌を、同じ関数に渡せました。渡せるかどうかを、持っているプロパティとその型で決める仕組みを、構造的型付けと呼びます。 -->

---

# 題名のない閲覧席は渡せない

先ほどの `shelfLabel` に、閲覧席を渡します。

```ts
// 閲覧席は、席の番号を持つ
type Seat = { seatNumber: number };
// 3 番の閲覧席を用意する
const seat: Seat = { seatNumber: 3 };
// 題名のない閲覧席を渡して、型のエラーを確かめる
shelfLabel(seat);
// エラー: Argument of type 'Seat' is not assignable to parameter of type '{ title: string; }'.
// Property 'title' is missing in type 'Seat' but required in type '{ title: string; }'.
```

参考資料は[サバイバルTypeScript: TypeScriptと構造的型付け](https://typescriptbook.jp/reference/values-types-variables/structural-subtyping)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーの詳細には、必要な title が Seat にないと書かれています。本や雑誌は文字列の title を持ちますが、閲覧席にはありません。型の名前を変えるだけでは、必要なプロパティは増えません。 -->

---

<!-- _class: summary -->
# まとめ

引数の型に書いたプロパティを持つオブジェクトなら、型の名前が違っても渡せます。

<!-- ノート: 引数の型に書いたプロパティを持つオブジェクトなら、型の名前が違っても渡せます。 -->
