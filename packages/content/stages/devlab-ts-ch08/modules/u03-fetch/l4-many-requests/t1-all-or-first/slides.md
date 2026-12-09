---
id: 3-4-1
title: 複数の URL を同時に取得する・順に試して最初の成功を使う
takeaway: "分館の返事を全部使うときは同時に待ち、一つだけ使うときは前から順に試します。"
introduces: []
requires: [fetch, ok, await, Promise, Promise.all, text, setTimeout]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-api-fetch-20261208, SRC-mdn-api-response-text-20261209, SRC-mdn-js-for-of-20261209, SRC-mdn-api-response-ok-20261208, SRC-mdn-js-return-20261209]
---

<!-- _class: lead -->
# 3-4-1 複数の URL を同時に取得する・順に試して最初の成功を使う

<!-- ノート: 3 つの分館のサイトに同時に問い合わせ、本文をそろえて並べたい。 -->

---

# やりたいこと

3 つの分館のサイトに同時に問い合わせ、本文をそろえて並べたい。分館の候補の一覧を前から順に問い合わせ、最初に答えてくれた分館の返事を使いたい。

<!-- ノート: 複数の返事を同時に取り寄せて本文を文字の配列にする書き方と、前から順に試して最初に成功したものだけを使う書き方は、それぞれどう書けばよいでしょうか。 -->

---

# 覚えること

分館の返事を全部使うときは同時に待ち、一つだけ使うときは前から順に試します。

<!-- ノート: 分館の返事を全部使うときは同時に待ち、一つだけ使うときは前から順に試します。 -->

---

# 同時に取り寄せる

```ts
globalThis.fetch = async (input): Promise<Response> => {
  const branch = String(input).split("/").at(-1);
  const missing = branch === "east";
  console.log("問い合わせ", branch);
  await new Promise<void>((resolve) => setTimeout(resolve, 300));
  return new Response(missing ? "無し" : branch, {
    status: missing ? 404 : 200,
  });
};
const urls = ["east", "west", "north"].map(
  (branch) => "https://library.example/branches/" + branch,
);
const started = Date.now();
const responses = await Promise.all(urls.map((url) => fetch(url)));
const texts = await Promise.all(responses.map((res) => res.text()));
console.log(texts);
console.log(Date.now() - started, "ms");
```

約 0.3 秒で `["無し", "west", "north"]` がそろいます。ここでは 404 の本文も一覧に含めます。

<!-- ノート: 返事を待つ段と、本文を待つ段があります。 -->

---

# 候補を前から順番に試す

```ts
async function firstBranchText(
  urls: readonly string[],
): Promise<string | null> {
  for (const url of urls) {
    const res = await fetch(url);
    if (res.ok) return await res.text();
  }
  return null;
}
console.log(await firstBranchText(urls)); // west
```

上の差し替えと候補を使います。西までで約 0.6 秒かかります。

<!-- ノート: 東と西に問い合わせ、西で返します。 -->

---

<!-- _class: summary -->
# まとめ

分館の返事を全部使うときは同時に待ち、一つだけ使うときは前から順に試します。

<!-- ノート: 分館の返事を全部使うときは同時に待ち、一つだけ使うときは前から順に試します。 -->
