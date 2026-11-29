---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 1-1-4
title: 名前が同じなら省略して書く
takeaway: "プロパティ名と変数名が同じなら、名前を 1 回だけ書けます。"
introduces: ["省略記法"]
requires: ["オブジェクト", "オブジェクトリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-4 名前が同じなら省略して書く

<!-- ノート: 町の図書室で本の情報を作る関数には、同じ名前が続けて出てきます。 -->

---

# 同じ名前を二度書いている

本を返す部分は `return { title: title, pages: pages };` です。
`title` も `pages` も二度ずつ書いています。
同じ値を返しながら、短く書けるでしょうか。

<!-- ノート: プロパティ名と、そこへ入れる引数の名前が同じです。左の title と右の title、左の pages と右の pages を見比べましょう。 -->

---

# 覚えること

プロパティ名と変数名が同じなら、名前を 1 回だけ書けます。

<!-- ノート: title コロン title を title だけで書く形を、省略記法と呼びます。引数の名前も同じように使えます。プロパティの名前も値も、省略前と変わりません。 -->

---

# 返す部分を短く書く

```ts
// 題名とページ数を受け取って、本を返す関数
function buildBook(title: string, pages: number): { title: string; pages: number } {
  // 同じ名前の引数を使って、本を返す
  return { title, pages };
}
```

`{ title, pages }` は `{ title: title, pages: pages }` と同じです。

<!-- ノート: return の中だけを書き換えました。title の値は引数 title から、pages の値は引数 pages から入ります。戻り値の型は変わりません。 -->

---

# 名前が違うときは省略しない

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

`title: name` を `name` だけにすると、プロパティ名も `name` になります。

参考資料は[サバイバルTypeScript: Shorthand property names](https://typescriptbook.jp/reference/values-types-variables/object/shorthand-property-names)です。説明とコード例は教材用に作成しています。

<!-- ノート: この例は、直前の関数の引数名を name に変更したものです。プロパティ名は title のままなので、title コロン name と書きます。名前の一致している pages は省略できます。 -->

---

<!-- _class: summary -->
# まとめ

プロパティ名と変数名が同じなら、名前を 1 回だけ書けます。

<!-- ノート: プロパティ名と変数名が同じなら、名前を 1 回だけ書けます。 -->
