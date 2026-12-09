---
sourceRefs: [SRC-mdn-js-for-of-20261209, SRC-mdn-api-response-ok-20261208, SRC-mdn-js-return-20261209, SRC-mdn-api-response-json-20261209, SRC-mdn-js-await-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 北の分館の返事も使いますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-all-or-first -->

```ts
globalThis.fetch = async (input): Promise<Response> => {
  const url = String(input);
  return url.endsWith("/west")
    ? new Response("西")
    : new Response("北");
};
async function firstBranchText(): Promise<string | null> {
  for (const branch of ["west", "north"]) {
    const res = await fetch("https://library.example/branches/" + branch);
    if (res.ok) return await res.text();
  }
  return null;
}
console.log(await firstBranchText());
```

- A. 北だけ表示する
- B. 西と北を表示する
- C. 西だけ表示する

<details>
<summary>解答</summary>

**C** — 西で成功したら本文を返して関数が終わります。北への問い合わせには進みません。

</details>

### Q2. 本文がこの文字列のとき、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-safe -->

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("閉館しました");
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
console.log(await readBookOrNothing("https://library.example/books/moon"));
```

- A. undefined を返す
- B. 本文の文字列を返す
- C. 返事の番号を返す

<details>
<summary>解答</summary>

**A** — 返事の番号は成功を示しますが、本文は JSON として読めません。待っていた行から catch に進み、undefined を返します。

</details>
