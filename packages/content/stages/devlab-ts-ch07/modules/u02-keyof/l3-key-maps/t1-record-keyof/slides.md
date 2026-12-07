---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-type-reuse-keyof-type-operator]
id: 2-3-1
title: キーごとに値を 1 つ持つ型
takeaway: "Record<keyof Book, string> と書くと、本の項目ごとに文字列を 1 つ持つオブジェクトの型を作れます。"
introduces: [ユーティリティ型, Record]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-3-1 キーごとに値を 1 つ持つ型

<!-- ノート: 町の図書室の本のどの項目にも、日本語の見出しを 1 つずつ付けます。 -->

---

# どの項目にも見出しを付けたい

本には、番号、題名、著者、ページ数の四つの項目があります。
一覧に出すときは、どの項目にも日本語の見出しを付けたい場面です。

<!-- ノート: 項目ごとに見出しを 1 つずつ持つ型を作ります。 -->

---

# 覚えること

Record<keyof Book, string> と書くと、本の項目ごとに文字列を 1 つ持つオブジェクトの型を作れます。

Record<Keys, Type> は、プロパティのキーが Keys であり、プロパティの値が Type であるオブジェクトの型を作るユーティリティ型です。

<!-- ノート: Record のように、型を作る型をユーティリティ型と呼びます。 -->

---

# 項目名を渡して見出しの型を作る

```ts
type Book = { id: number; title: string;
  author: string; pages: number };
const LABELS: Record<keyof Book, string> = {
  id: "本の番号", title: "書名",
  author: "著者名", pages: "ページ数",
};
console.log(LABELS.pages); // => ページ数
```

<!-- ノート: 一つ目の型に keyof Book で項目の名前、二つ目の型に string で見出しの型を渡します。 -->

---

# 読む項目を変えて確かめる

| 読み方 | 値 |
| --- | --- |
| `LABELS.id` | `"本の番号"` |
| `LABELS.title` | `"書名"` |
| `LABELS.pages` | `"ページ数"` |

参考資料は[サバイバルTypeScript「Record<Keys, Type>」](https://typescriptbook.jp/reference/type-reuse/utility-types/record)、[同「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)です。説明とコード例は教材用に作成しています。

<!-- ノート: どの項目も、付けた見出しを読めます。 -->

---

<!-- _class: summary -->
# まとめ

Record<keyof Book, string> と書くと、本の項目ごとに文字列を 1 つ持つオブジェクトの型を作れます。

<!-- ノート: Record<keyof Book, string> と書くと、本の項目ごとに文字列を 1 つ持つオブジェクトの型を作れます。 -->
