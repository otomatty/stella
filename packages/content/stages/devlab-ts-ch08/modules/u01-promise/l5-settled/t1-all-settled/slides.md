---
id: 1-5-1
title: 失敗が混ざっても全部の結果をもらい、status で見分ける
takeaway: "Promise.allSettled で全件の結果を受け取り、status を見てから中身を読みます。"
introduces: [Promise.allSettled, allSettled の status]
requires: [Promise, Promise.resolve, Promise.reject, Promise.all, catch, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-all-settled-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-error-message-20261204, SRC-mdn-js-instanceof-20261204]
---

<!-- _class: lead -->
# 1-5-1 失敗が混ざっても全部の結果をもらい、status で見分ける

<!-- ノート: 3 つの分館に問い合わせ、断られた分館があっても、答えてくれた分館の結果は使いたい。 -->

---

# 冊数と失敗理由

3 つの分館に問い合わせ、断られた分館があっても、答えてくれた分館の結果は使いたい。返ってきた結果を 1 件ずつ見て、成功したものは冊数、失敗したものは理由を取り出したい。

<!-- ノート: 失敗があっても全部の結果を受け取り、成功と失敗を見分けて中身を読むには、どう書けばよいでしょうか。 -->

---

# 覚えること

Promise.allSettled で全件の結果を受け取り、status を見てから中身を読みます。

<!-- ノート: Promise.allSettled で全件の結果を受け取り、status を見てから中身を読みます。 -->

---

# 全体の失敗と一件ずつの結果を比べる

```ts
const ok = Promise.resolve(3);
const ng = Promise.reject(new Error("貸出中です"));
const other = Promise.resolve(5);
Promise.all([ok, ng, other]).catch(() => console.log("全体が失敗"));
Promise.allSettled([ok, ng, other]).then((slips) => {
  for (const slip of slips) console.log(slip.status);
});
```

`Promise.allSettled` には成功と失敗の両方の札が付きます。この例の札は `fulfilled`、`rejected`、`fulfilled` の順です。

<!-- ノート: どちらの書き方でも、同じ三つの取り寄せ結果を調べています。 -->

---

# 札を見て冊数と理由を分ける

```ts
const ok = Promise.resolve(3);
const ng = Promise.reject(new Error("貸出中です"));
Promise.allSettled([ok, ng]).then((slips) => {
  const counts: number[] = [];
  const reasons: string[] = [];
  for (const result of slips) {
    if (result.status === "fulfilled") {
      counts.push(result.value);
    } else {
      const reason: unknown = result.reason;
      reasons.push(reason instanceof Error ? reason.message : "不明な失敗");
    }
  }
  console.log(counts, reasons); // [3] ["貸出中です"]
});
```

`status` を確認せずに `result.value` を読むと TS2339 が出ます。冊数と理由は `for` 文で必要な配列に足せます。

<!-- ノート: 成功した結果には冊数があり、失敗した結果には理由があります。 -->

---

<!-- _class: summary -->
# まとめ

Promise.allSettled で全件の結果を受け取り、status を見てから中身を読みます。

<!-- ノート: Promise.allSettled で全件の結果を受け取り、status を見てから中身を読みます。 -->
