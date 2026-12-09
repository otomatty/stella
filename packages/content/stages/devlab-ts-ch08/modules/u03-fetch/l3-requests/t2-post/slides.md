---
id: 3-3-2
title: JSON を POST で送り、返事を確かめて使う
takeaway: "新しい本を POST で登録したら、返事の成功と本の形を確かめてから使います。"
introduces: [method, headers, body]
requires: [fetch, await, ok, status, json]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-using-fetch-20261209, SRC-mdn-api-fetch-20261208, SRC-mdn-js-json-stringify-20261204, SRC-mdn-api-response-ok-20261208, SRC-mdn-api-response-json-20261209, SRC-typescriptbook-functions-type-guard-functions]
---

<!-- _class: lead -->
# 3-3-2 JSON を POST で送り、返事を確かめて使う

<!-- ノート: 新しく入った本の情報を、蔵書のサイトに登録したい。 -->

---

# やりたいこと

新しく入った本の情報を、蔵書のサイトに登録したい。登録した本の情報が、サイトが付けた番号つきで返ってくるので、その本をそのまま使いたい。

<!-- ノート: 蔵書のサイトに新しい情報を送り、返ってきた情報を安全に受け取るには、どう書けばよいでしょうか。 -->

---

# 覚えること

新しい本を POST で登録したら、返事の成功と本の形を確かめてから使います。

<!-- ノート: 新しい本を POST で登録したら、返事の成功と本の形を確かめてから使います。 -->

---

# 新しい本を送る

```ts
globalThis.fetch = async (_input, init): Promise<Response> => {
  if (init?.method !== "POST" || typeof init.body !== "string") {
    return new Response("登録できません", { status: 400 });
  }
  const data: unknown = JSON.parse(init.body);
  if (typeof data !== "object" || data === null) {
    return new Response("登録できません", { status: 400 });
  }
  return new Response(JSON.stringify({ ...data, id: 1 }), { status: 201 });
};
const base = "https://library.example";
const draft = { title: "月の本", copies: 3 };
const res = await fetch(base + "/books", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(draft),
});
```

`draft` は `{ title: "月の本", copies: 3 }` です。練習では登録成功の返事に番号 `1` を付けます。

<!-- ノート: 登録方法、本文の形式、本文の順に指定します。 -->

---

# 返ってきた本を確かめる

```ts
type Book = { id: number; title: string; copies: number };
function isBook(data: unknown): data is Book {
  return typeof data === "object" && data !== null
    && "id" in data && typeof data.id === "number"
    && "title" in data && typeof data.title === "string"
    && "copies" in data && typeof data.copies === "number";
}
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data: unknown = await res.json();
if (!isBook(data)) throw new Error("本の形が違います");
console.log(data);
```

送信のコードに続けて実行します。返事が 400 なら `HTTP 400` を投げます。

<!-- ノート: 送った情報と受け取った情報は、それぞれ別の値です。 -->

---

<!-- _class: summary -->
# まとめ

新しい本を POST で登録したら、返事の成功と本の形を確かめてから使います。

<!-- ノート: 新しい本を POST で登録したら、返事の成功と本の形を確かめてから使います。 -->
