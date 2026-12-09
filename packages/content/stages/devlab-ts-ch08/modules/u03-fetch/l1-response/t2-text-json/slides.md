---
id: 3-1-2
title: 本文を文字列と JSON で受け取る
takeaway: "返事の本文は text や json を await して受け取り、形が分からない値は unknown で受けます。"
introduces: [text, json]
requires: [fetch, Response, Promise, await]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-response-text-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-await-20261209, SRC-mdn-api-response-status-20261208, SRC-mdn-api-response-json-20261209, SRC-typescriptbook-statements-unknown]
---

<!-- _class: lead -->
# 3-1-2 本文を文字列と JSON で受け取る

<!-- ノート: 返事の本文の文字を、そのまま画面に出したい。 -->

---

# やりたいこと

返事の本文の文字を、そのまま画面に出したい。本文が JSON のときは、中身の題名を読みたい。

<!-- ノート: 返事の本文を文字列で取り出し、形が分からない JSON を安全に受け取るには、どう書けばよいでしょうか。 -->

---

# 覚えること

返事の本文は text や json を await して受け取り、形が分からない値は unknown で受けます。

<!-- ノート: 返事の本文は text や json を await して受け取り、形が分からない値は unknown で受けます。 -->

---

# 文字の本文を読む

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("月の本");
const url = "https://library.example/books/moon";
const res = await fetch(url);
const body = await res.text();
console.log(body.length); // 3
```

この例から `await` を外すと、`body.length` は TS2339 になります。

`Property 'length' does not exist on type 'Promise<string>'.`

<!-- ノート: await で本文の文字列が届くのを待ちます。 -->

---

# JSON の形は確認する

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response(JSON.stringify({ id: 1, title: "月の本", copies: 3 }));
const url = "https://library.example/books/moon";
const res = await fetch(url);
const data: unknown = await res.json();
console.log(data.title);
```

`data.title` は TS18046 になります。

`'data' is of type 'unknown'.`

<!-- ノート: 形を確かめるまで題名は読めません。 -->

---

<!-- _class: summary -->
# まとめ

返事の本文は text や json を await して受け取り、形が分からない値は unknown で受けます。

<!-- ノート: 返事の本文は text や json を await して受け取り、形が分からない値は unknown で受けます。 -->
