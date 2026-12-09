---
id: 3-4-2
title: あらゆる失敗をひとつにまとめる
takeaway: "問い合わせから本文の読み取りまでを try で囲み、失敗したときは undefined を返します。"
introduces: []
requires: [fetch, await, ok, status, json, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-await-20261209, SRC-mdn-api-fetch-20261208, SRC-mdn-js-try-catch-20261204, SRC-mdn-api-response-ok-20261208, SRC-mdn-api-response-json-20261209, SRC-mdn-api-response-text-20261209, SRC-mdn-api-using-fetch-20261209]
---

<!-- _class: lead -->
# 3-4-2 あらゆる失敗をひとつにまとめる

<!-- ノート: 蔵書のサイトが落ちている、見つからない、壊れた返事が来る、のどれでも、「取れなかった」という 1 つの結果にしたい。 -->

---

# やりたいこと

蔵書のサイトが落ちている、見つからない、壊れた返事が来る、のどれでも、「取れなかった」という 1 つの結果にしたい。

<!-- ノート: 失敗の原因がいくつもあっても、結果は 1 つにまとめるには、どう書けばよいでしょうか。 -->

---

# 覚えること

問い合わせから本文の読み取りまでを try で囲み、失敗したときは undefined を返します。

<!-- ノート: 問い合わせから本文の読み取りまでを try で囲み、失敗したときは undefined を返します。 -->

---

# 練習用の三つの失敗

```ts
globalThis.fetch = async (input): Promise<Response> => {
  const path = String(input).split("/").at(-1);
  if (path === "offline") throw new TypeError();
  if (path === "missing") return new Response("無し", { status: 404 });
  if (path === "broken") return new Response("JSON ではない");
  return new Response(JSON.stringify({ title: "月の本" }));
};
```

通信の失敗を表す `TypeError` と、読み取りに失敗する本文を用意します。本文を JSON として読めない場合は `SyntaxError` になります。

<!-- ノート: 原因の違う返事を用意し、同じ関数で試します。 -->

---

# 失敗はどれも undefined にする

```ts
async function readBookOrNothing(url: string): Promise<unknown> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: unknown = await res.json();
    return data;
  } catch {
    return undefined;
  }
}
console.log(await readBookOrNothing("https://library.example/books/broken"));
```

差し替えを先に置き、`https://library.example/books/broken` で呼ぶと `undefined` が返ります。

<!-- ノート: 本文も try の中で待ち、失敗を一か所で受けます。 -->

---

<!-- _class: summary -->
# まとめ

問い合わせから本文の読み取りまでを try で囲み、失敗したときは undefined を返します。

<!-- ノート: 問い合わせから本文の読み取りまでを try で囲み、失敗したときは undefined を返します。 -->
