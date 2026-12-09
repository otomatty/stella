---
id: 1-3-1
title: 失敗を別の値に置き換え、理由は確かめてから読む
takeaway: "catch で失敗を別の値に置き換え、理由を使うときは型を確かめます。"
introduces: [catch]
requires: [Promise, Promise.reject, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-catch-20261209, SRC-typescriptbook-statements-unknown, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204]
---

<!-- _class: lead -->
# 1-3-1 失敗を別の値に置き換え、理由は確かめてから読む

<!-- ノート: 取り寄せが失敗したら、在庫は 0 冊として扱いたい。 -->

---

# 画面に出す理由

取り寄せが失敗したら、在庫は 0 冊として扱いたい。理由を画面に出す文字にしたいときは、理由が文字だけの場合も同じように扱いたい。

<!-- ノート: 失敗したときだけ別の値で続け、理由が何か分からないときに安全に文字を取り出すには、どう書けばよいでしょうか。 -->

---

# 覚えること

catch で失敗を別の値に置き換え、理由を使うときは型を確かめます。

<!-- ノート: catch で失敗を別の値に置き換え、理由を使うときは型を確かめます。 -->

---

# 失敗を 0 冊に置き換える

```ts
const stock = Promise.reject(new Error("貸出中です"));
const copies = stock.catch(() => 0);
copies.then((count) => console.log(count)); // 0
```

次の `then` には成功した値の `0` が届きます。

<!-- ノート: 失敗を受け取った関数が返すゼロで、続きを進められます。 -->

---

# 理由を確かめてから文字にする

```ts
function loanNotice(reason: unknown): string {
  return reason instanceof Error
    ? reason.message : "不明な失敗";
}
const missing = Promise.reject("貸出中です");
missing.catch(loanNotice).then((text) => console.log(text));
const unavailable = Promise.reject(new Error("貸出中です"));
unavailable.catch(loanNotice).then((text) => console.log(text));
```

理由は `unknown` で受け取ります。`instanceof Error` で確かめてから `message` を読みます。理由が文字列のときは「不明な失敗」を返します。

<!-- ノート: 理由が Error なら、その中の説明を取り出します。 -->

---

<!-- _class: summary -->
# まとめ

catch で失敗を別の値に置き換え、理由を使うときは型を確かめます。

<!-- ノート: catch で失敗を別の値に置き換え、理由を使うときは型を確かめます。 -->
