---
id: 3-2-2
title: 受け取った JSON を型述語で確かめる
takeaway: "受け取った JSON は unknown で受け、本の形を型述語で確かめてから使います。"
introduces: []
requires: [fetch, await, json]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-mdn-api-fetch-20261208, SRC-typescriptbook-functions-type-guard-functions, SRC-mdn-api-response-json-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-for-of-20261209]
---

<!-- _class: lead -->
# 3-2-2 受け取った JSON を型述語で確かめる

<!-- ノート: 取得した本の情報が、題名と冊数を持った本として正しい形かを確かめてから使いたい。 -->

---

# やりたいこと

取得した本の情報が、題名と冊数を持った本として正しい形かを確かめてから使いたい。蔵書の一覧も、本の配列として正しい形で届いたと確かめてから使いたい。

<!-- ノート: 形の分からない値や、配列で届いた JSON の全部の要素を、本として確かめて返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

受け取った JSON は unknown で受け、本の形を型述語で確かめてから使います。

<!-- ノート: 受け取った JSON は unknown で受け、本の形を型述語で確かめてから使います。 -->

---

# 本の条件をまとめる

```ts
globalThis.fetch = async (input): Promise<Response> => {
  const request = String(input);
  const book = { id: 1, title: "月の本", copies: 3 };
  const data = request.endsWith("/books") ? [book] : book;
  return new Response(JSON.stringify(data));
};
type Book = { id: number; title: string; copies: number };
function isBook(data: unknown): data is Book {
  return typeof data === "object" && data !== null
    && "id" in data && typeof data.id === "number"
    && "title" in data && typeof data.title === "string"
    && "copies" in data && typeof data.copies === "number";
}
```

<!-- ノート: 条件を全部満たした値を本として扱います。 -->

---

# 一覧のすべてを確かめる

```ts
async function readCatalog(url: string): Promise<Book[]> {
  const res = await fetch(url);
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error("配列ではありません");
  const items: unknown[] = data;
  if (!items.every(isBook)) throw new Error("本の形が違います");
  const books: Book[] = [];
  for (const item of items) {
    if (isBook(item)) books.push(item);
  }
  return books;
}
console.log(await readCatalog("https://library.example/books"));
```

先の差し替えで `https://library.example/books` を読むと、月の本が 1 件入った配列を返します。

<!-- ノート: 配列のすべての要素を確かめたあと、一件ずつ新しい配列に集めます。 -->

---

<!-- _class: summary -->
# まとめ

受け取った JSON は unknown で受け、本の形を型述語で確かめてから使います。

<!-- ノート: 受け取った JSON は unknown で受け、本の形を型述語で確かめてから使います。 -->
