---
sourceRefs: [SRC-mdn-api-url-search-params-constructor-20261209, SRC-mdn-api-url-search-params-to-string-20261209, SRC-mdn-api-using-fetch-20261209, SRC-mdn-http-authorization-20261209, SRC-mdn-api-response-text-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 条件を文字列にして表示すると、どれになりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-query -->

```ts
const params = new URLSearchParams({ q: "moon book" });
console.log(params.toString());
```

- A. q=moon%20book
- B. q=moon&book
- C. q=moon+book

<details>
<summary>解答</summary>

**C** — toString で条件を文字列にすると、値の中の空白は + になります。

</details>

### Q2. この依頼で本の情報は、どこに入りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-post -->

```ts
globalThis.fetch = async (_input, init): Promise<Response> => {
  console.log(init?.body);
  return new Response(null, { status: 201 });
};
await fetch("https://library.example/books", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "星の本" }),
});
```

- A. 本文に入る
- B. ヘッダーに入る
- C. URL に入る

<details>
<summary>解答</summary>

**A** — body に本の情報を JSON の文字列にして入れています。Content-Type にはその本文の形式を書きます。

</details>

### Q3. この依頼を受け付けると、何が表示されますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t3-method-headers -->

```ts
globalThis.fetch = async (_input, init): Promise<Response> => {
  const accepted = new Headers(init?.headers).has("Authorization");
  return new Response(accepted ? "貸出一覧" : "会員証が必要");
};
const res = await fetch("https://library.example/members/me/loans", {
  headers: { Authorization: "Bearer demo" },
});
console.log(await res.text());
```

- A. 会員証が必要
- B. 貸出一覧
- C. Bearer demo

<details>
<summary>解答</summary>

**B** — この例では Authorization があれば取得成功の本文を返します。text を待つと「貸出一覧」を読めます。

</details>
