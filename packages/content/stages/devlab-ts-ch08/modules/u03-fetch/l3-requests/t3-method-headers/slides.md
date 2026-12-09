---
id: 3-3-3
title: 更新・削除・認証は 2 つ目の引数を替える
takeaway: "更新・削除・本人確認つきの取得は、fetch の二つ目の引数を替えて書き分けます。"
introduces: []
requires: [fetch, await, ok, text, method, headers, body]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-http-methods-20261209, SRC-mdn-api-fetch-20261208, SRC-mdn-api-using-fetch-20261209, SRC-mdn-http-delete-20261209, SRC-mdn-api-response-ok-20261208, SRC-mdn-http-authorization-20261209, SRC-mdn-api-response-text-20261209]
---

<!-- _class: lead -->
# 3-3-3 更新・削除・認証は 2 つ目の引数を替える

<!-- ノート: 登録した本の冊数だけを更新したい。 -->

---

# やりたいこと

登録した本の冊数だけを更新したい。登録を取り消したいときは削除したい。会員だけが見られる貸出の一覧は、会員証の合言葉を付けて取り寄せたい。

<!-- ノート: 更新・削除・本人確認つきの取得を、同じ書き方で行うには、どう書けばよいでしょうか。 -->

---

# 覚えること

更新・削除・本人確認つきの取得は、fetch の二つ目の引数を替えて書き分けます。

<!-- ノート: 更新・削除・本人確認つきの取得は、fetch の二つ目の引数を替えて書き分けます。 -->

---

# 冊数を更新する・本を削除する

```ts
globalThis.fetch = async (_input, init): Promise<Response> => {
  if (init?.method === "PATCH" && typeof init.body === "string") {
    return new Response(null, { status: 204 });
  }
  if (init?.method === "DELETE" && init.body === undefined) {
    return new Response(null, { status: 204 });
  }
  if (new Headers(init?.headers).get("Authorization") === "Bearer demo") {
    return new Response("貸出は 2 件です");
  }
  return new Response("会員証が必要です", { status: 401 });
};
const base = "https://library.example";
const updated = await fetch(base + "/books/moon", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ copies: 5 }),
});
console.log(updated.ok); // true
const removed = await fetch(base + "/books/moon", {
  method: "DELETE",
});
console.log(removed.ok); // true
```

<!-- ノート: PATCH には更新する値を付け、DELETE では依頼の種類だけを指定します。 -->

---

# 会員の貸出一覧を取り寄せる

```ts
const token = "demo";
const loans = await fetch(base + "/members/me/loans", {
  headers: { Authorization: `Bearer ${token}` },
});
console.log(await loans.text()); // 貸出は 2 件です
```

<!-- ノート: この例のサイトが求める合言葉を、Authorization に入れます。 -->

---

<!-- _class: summary -->
# まとめ

更新・削除・本人確認つきの取得は、fetch の二つ目の引数を替えて書き分けます。

<!-- ノート: 更新・削除・本人確認つきの取得は、fetch の二つ目の引数を替えて書き分けます。 -->
