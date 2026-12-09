---
id: 3-2-1
title: ok でなければ失敗にし、見つからないときだけ null にする
takeaway: "見つからない返事を無しと扱うときは、404 を先に分け、残りの成功でない返事を失敗にします。"
introduces: []
requires: [fetch, Response, status, ok, await, catch, json]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-response-ok-20261208, SRC-mdn-api-fetch-20261208, SRC-mdn-api-response-status-20261208, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-await-20261209, SRC-mdn-js-error-message-20261204, SRC-mdn-http-status-404-20261209, SRC-mdn-js-return-20261209, SRC-mdn-api-response-json-20261209, SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptbook-asynchronous-async]
---

<!-- _class: lead -->
# 3-2-1 ok でなければ失敗にし、見つからないときだけ null にする

<!-- ノート: 蔵書のサイトが「その本はない」と返したとき、失敗として扱いたい。 -->

---

# やりたいこと

蔵書のサイトが「その本はない」と返したとき、失敗として扱いたい。蔵書にない本を問い合わせたときは「無し」として扱い、サイトの不具合は失敗として扱い分けたい。

<!-- ノート: 成功でない返事を失敗として扱い、「無かった」と「失敗した」を分けて返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

見つからない返事を無しと扱うときは、404 を先に分け、残りの成功でない返事を失敗にします。

<!-- ノート: 見つからない返事を無しと扱うときは、404 を先に分け、残りの成功でない返事を失敗にします。 -->

---

# 成功でない返事を失敗にする

```ts
globalThis.fetch = async (input): Promise<Response> => {
  const key = String(input).split("/").at(-1);
  const code = key === "missing" ? 404
    : key === "broken" ? 500 : 200;
  const content = JSON.stringify({ id: 1, title: "月の本", copies: 3 });
  return new Response(content, { status: code });
};
const base = "https://library.example";
async function requireReply(url: string): Promise<Response> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}
try {
  await requireReply(base + "/books/missing");
} catch (error) {
  if (error instanceof Error) console.log(error.message);
}
```

表示は `HTTP 404` です。

<!-- ノート: 呼び出し側で待つと、投げた理由を catch で読めます。 -->

---

# 404 だけは null にする

```ts
type Book = { id: number; title: string; copies: number };
function isBook(data: unknown): data is Book {
  return typeof data === "object" && data !== null
    && "id" in data && typeof data.id === "number"
    && "title" in data && typeof data.title === "string"
    && "copies" in data && typeof data.copies === "number";
}

async function findCatalogBook(url: string): Promise<Book | null> {
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: unknown = await res.json();
  if (!isBook(data)) throw new Error("本の形が違います");
  return data;
}
console.log(await findCatalogBook(base + "/books/missing"));
```

先の差し替えと `base` を使います。成功時は既習の型述語 `isBook` で本文を確かめます。404 なら `null`、500 なら `HTTP 500` を投げ、200 なら月の本を返します。

<!-- ノート: 先に番号を見て、残る返事を ok で分けます。 -->

---

<!-- _class: summary -->
# まとめ

見つからない返事を無しと扱うときは、404 を先に分け、残りの成功でない返事を失敗にします。

<!-- ノート: 見つからない返事を無しと扱うときは、404 を先に分け、残りの成功でない返事を失敗にします。 -->
