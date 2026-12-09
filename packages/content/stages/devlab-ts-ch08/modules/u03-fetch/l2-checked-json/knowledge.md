---
sourceRefs: [SRC-mdn-http-status-404-20261209, SRC-mdn-api-response-ok-20261208, SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-functions-type-guard-functions]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 番号が 500 の返事は、どう扱いますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-not-ok -->

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("サイトの不具合", { status: 500 });
async function readNotice(): Promise<string | null> {
  const res = await fetch("https://library.example/notice");
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}
try {
  console.log(await readNotice());
} catch (error) {
  if (error instanceof Error) console.log(error.message);
}
```

- A. null を表示する
- B. 本文を表示する
- C. HTTP 500 を表示する

<details>
<summary>解答</summary>

**C** — 500 は最初の条件に当たらず、ok は false です。次の条件で投げたエラーを呼び出し側で受け取ります。

</details>

### Q2. すべてが本の形か確かめると、何が出ますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-guard -->

```ts
type Book = { id: number; title: string; copies: number };
function isBook(data: unknown): data is Book {
  return typeof data === "object" && data !== null
    && "id" in data && typeof data.id === "number"
    && "title" in data && typeof data.title === "string"
    && "copies" in data && typeof data.copies === "number";
}
const data: unknown = [
  { id: 2, title: "星の本", copies: 1 },
  { id: 3, title: "空の本", copies: "2" },
];
if (Array.isArray(data)) {
  const items: unknown[] = data;
  console.log(items.every(isBook));
}
```

- A. true が出る
- B. false が出る
- C. 何も出ない

<details>
<summary>解答</summary>

**B** — 値は配列なので中の確認に進みます。二冊目の copies が文字列なので、すべてが本とは判定できません。

</details>
