---
sourceRefs: [SRC-mdn-api-fetch-20261208, SRC-mdn-api-response-ok-20261208, SRC-mdn-api-response-status-20261208, SRC-mdn-api-response-text-20261209, SRC-mdn-js-await-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 見つからない返事で、どちらの行を通りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-status-ok -->

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("見つかりません", { status: 404 });
try {
  const res = await fetch("https://library.example/books/moon");
  console.log(res.status, res.ok);
} catch {
  console.log("通信に失敗");
}
```

- A. 404 false が出る
- B. 404 true が出る
- C. 通信に失敗と出る

<details>
<summary>解答</summary>

**A** — 404 の返事でも fetch から返事が届きます。番号は 404 で、成功した返事ではないので ok は false です。

</details>

### Q2. 本文の空白を含めると、長さはいくつですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-text-json -->

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("月 と 星");
const res = await fetch("https://library.example/books/moon");
const body = await res.text();
console.log(body.length);
```

- A. 3 と表示する
- B. 5 と表示する
- C. 7 と表示する

<details>
<summary>解答</summary>

**B** — text を待つと本文を文字列で受け取れます。文字が 3 個、間の空白が 2 個なので長さは 5 です。

</details>
