---
id: 3-3-1
title: クエリ文字列を URLSearchParams で作る
takeaway: "URLSearchParams で条件を文字列にして、URL の疑問符のあとに付けます。"
introduces: [URLSearchParams]
requires: [fetch, await, text]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-url-search-params-constructor-20261209, SRC-mdn-api-fetch-20261208, SRC-mdn-api-url-search-params-to-string-20261209, SRC-mdn-api-using-fetch-20261209]
---

<!-- _class: lead -->
# 3-3-1 クエリ文字列を URLSearchParams で作る

<!-- ノート: 蔵書の一覧を、2 ページ目、10 冊ずつで取り寄せたい。 -->

---

# やりたいこと

蔵書の一覧を、2 ページ目、10 冊ずつで取り寄せたい。

<!-- ノート: 条件を URL の末尾の `?` 以降に付けるには、どう書けばよいでしょうか。 -->

---

# 覚えること

URLSearchParams で条件を文字列にして、URL の疑問符のあとに付けます。

<!-- ノート: URLSearchParams で条件を文字列にして、URL の疑問符のあとに付けます。 -->

---

# 2 ページ目の URL を作る

```ts
globalThis.fetch = async (): Promise<Response> =>
  new Response("蔵書一覧の 2 ページ目");
const base = "https://library.example";
const params = new URLSearchParams({ page: "2", per_page: "10" });
const query = params.toString();
const url = `${base}/books?${query}`;
console.log(url);
console.log(await (await fetch(url)).text());
```

`https://library.example/books?page=2&per_page=10` ができます。

<!-- ノート: 二組の条件をまとめてから URL に足します。 -->

---

# 値に空白がある場合

```ts
const paramsWithSpace = new URLSearchParams({ q: "moon book" });
console.log(paramsWithSpace.toString()); // q=moon+book
```

<!-- ノート: 条件を文字列にすると、値の中の空白はプラスになります。 -->

---

<!-- _class: summary -->
# まとめ

URLSearchParams で条件を文字列にして、URL の疑問符のあとに付けます。

<!-- ノート: URLSearchParams で条件を文字列にして、URL の疑問符のあとに付けます。 -->
