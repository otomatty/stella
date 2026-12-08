---
sourceRefs: [SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-union]
id: 2-1-2
title: キーで読むと値はユニオン型
takeaway: "項目名で値を読む関数の戻り値には、Book[keyof Book] と書き、全項目の値の型を集めたユニオン型を使います。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 キーで読むと値はユニオン型

<!-- ノート: 町の図書室では、受付で項目の名前を言われたら、本のその項目の値を答える場面があります。 -->

---

# 項目の名前から値を答える

図書室の本には、番号、題名、著者、ページ数の四つの項目があります。
受付で項目の名前を言われたら、その項目の値を答えたいところです。どの項目を言われるかは、決まっていません。

<!-- ノート: 渡される名前は、四つの項目のどれかです。 -->

---

# 覚えること

項目名で値を読む関数の戻り値には、Book[keyof Book] と書き、全項目の値の型を集めたユニオン型を使います。

keyof Book は四つの項目名のどれか。そのキーで読んだ値の型は、number か string のどれかです。

<!-- ノート: 値の型を集める書き方は、1-1-3 の (typeof 値)[keyof typeof 値] と同じ形です。 -->

---

# 項目名で読む関数

```ts
type Book = { id: number; title: string; author: string; pages: number };
function readField(book: Book, key: keyof Book): Book[keyof Book] {
  return book[key]; // key の項目の値を返す
}
const book: Book = { id: 7, title: "月の庭", author: "森", pages: 240 };
const pages = readField(book, "pages");
console.log(pages); // => 240
```

<!-- ノート: key は "id"・"title"・"author"・"pages" のどれかです。戻り値の型 Book[keyof Book] は、string | number になります。 -->

---

# 戻り値の型は 1 つ

```ts
const title = readField(book, "title");
console.log(title); // => 月の庭
// const count: number = readField(book, "pages"); // number だけの変数には入らない
```

| 渡す項目名 | 返る値 | 戻り値の型 |
| --- | --- | --- |
| `"pages"` | `240` | `string \| number` |
| `"title"` | `"月の庭"` | `string \| number` |

参考資料は[サバイバルTypeScript「インデックスアクセス型」](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)、[同「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)、[同「ユニオン型」](https://typescriptbook.jp/reference/values-types-variables/union)です。説明とコード例は教材用に作成しています。

<!-- ノート: どの項目を渡しても、戻り値の型は同じです。number だけの変数には、そのままでは入れられません。 -->

---

<!-- _class: summary -->
# まとめ

項目名で値を読む関数の戻り値には、Book[keyof Book] と書き、全項目の値の型を集めたユニオン型を使います。

<!-- ノート: どの項目を読んでも返せる型が、Book[keyof Book] です。 -->
