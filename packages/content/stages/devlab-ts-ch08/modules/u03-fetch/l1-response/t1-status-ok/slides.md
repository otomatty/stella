---
id: 3-1-1
title: 返事の成功を status と ok で確かめる
takeaway: "fetch で返事を受け取ったら、Response の status と ok で返事が成功かを確かめます。"
introduces: [fetch, Response, status, ok]
requires: [Promise]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-fetch-20261208, SRC-mdn-api-response-status-20261208, SRC-mdn-api-response-ok-20261208, SRC-mdn-api-response-constructor-20261208, SRC-mdn-js-globalthis-20261208]
---

<!-- _class: lead -->
# 3-1-1 返事の成功を status と ok で確かめる

<!-- ノート: サイトへの問い合わせで、返事が届いたことと、その返事が成功を示すことを見分けます。 -->

---

# 月の本は見つかったか

図書室の蔵書のサイトに問い合わせます。
サイトが「見つかりません」と返したとき、その返事を読み取れるようにします。

<!-- ノート: 返事が成功したかを、どう書けば確かめられるでしょうか。 -->

---

# 覚えること

fetch で返事を受け取ったら、Response の status と ok で返事が成功かを確かめます。

- `fetch` は指定した URL に問い合わせる関数です。
- `Response` は届いた返事です。`status` は返事の番号です。
- `ok` は番号が 200 から 299 のときに `true` になります。

<!-- ノート: 404 は返事の番号です。返事は届いているので、表示する行まで進みます。 -->

---

# 404 の返事を読む

```ts
const url = "https://library.example/books/moon";
try {
  const res = await fetch(url);
  console.log(res.status, res.ok); // 404 false
} catch {
  console.log("問い合わせに失敗しました");
}
```

次のスライドの差し替えを先に置いて実行すると、表示は `404 false` です。

<!-- ノート: この 404 の返事では catch を通りません。try の中で status と ok を読みます。 -->

---

# 練習では返事を用意する

```ts
export {};
globalThis.fetch = async (): Promise<Response> => {
  const body = JSON.stringify({ title: "月の本" });
  return new Response(body, { status: 404 });
};
```

この 2 つのコードを同じファイルに置き、差し替えを先に実行します。
`fetch(url)` を呼ぶと、`globalThis.fetch` に入れた関数が手元で組み立てた返事を返します。

<!-- ノート: このコードを問い合わせより前に置きます。Response は本文と status を受け取ります。 -->

---

<!-- _class: summary -->
# まとめ

fetch で返事を受け取ったら、Response の status と ok で返事が成功かを確かめます。

<!-- ノート: fetch で返事を受け取ったら、Response の status と ok で返事が成功かを確かめます。 -->
