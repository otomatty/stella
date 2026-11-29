---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters]
id: 3-1-4
title: 引数の位置で取り出す
takeaway: "引数の位置に波かっこを書くと、プロパティを直接受け取れます。"
introduces: []
requires: ["分割代入", "型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-4 引数の位置で取り出す

<!-- ノート: 町の図書室の案内文を作る関数では、受け取った本からすぐに題名とページ数を取り出しています。 -->

---

# 関数の最初で取り出している

3-1-1 の関数は、最初の行で分割代入をしていました。

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 本を受け取って、案内文を返す関数
function formatBook(book: Book): string {
  // 題名とページ数を取り出す
  const { title, pages } = book;
  // 取り出した値を案内文に埋め込む
  return `${title}は${pages}ページです`;
}
```

本を受け取る位置で、使うプロパティも指定できるでしょうか。

<!-- ノート: この関数では、本を受け取ったあとに title と pages を使っています。book から値を取り出す行は、関数の先頭にあります。 -->

---

# 覚えること

引数の位置に波かっこを書くと、プロパティを直接受け取れます。

<!-- ノート: 引数の名前を書いていた位置に、title と pages を囲む波かっこを書きます。型注釈のコロン Book は、波かっこの後ろに置きます。 -->

---

# 引数の位置へ移す

先ほどの `formatBook` を書き換えます。

```ts
// 引数の位置で、題名とページ数を取り出す関数
function formatBook({ title, pages }: Book): string {
  // 受け取った値をそのまま案内文に埋め込む
  return `${title}は${pages}ページです`;
}
```

`{ title, pages }` が取り出す名前、`: Book` が渡される本の型です。

<!-- ノート: 関数の中にあった分割代入の行がなくなりました。関数の中では title と pages をそのまま使います。Book の型注釈は、波かっこの外に書いています。 -->

---

# 呼び出し方を確かめる

```ts
// 案内する本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// これまでと同じように本を一つ渡す
console.log(formatBook(book));
// => "海の図鑑は240ページです"
```

呼び出す側は、`formatBook(book)` のままです。

参考資料は[サバイバルTypeScript: 分割代入引数](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 呼び出す側は、題名とページ数を別々の引数にする必要がありません。Book の本を一つ渡すと、関数が必要な二つの値を取り出します。 -->

---

<!-- _class: summary -->
# まとめ

引数の位置に波かっこを書くと、プロパティを直接受け取れます。

<!-- ノート: 引数の位置に波かっこを書くと、プロパティを直接受け取れます。 -->
