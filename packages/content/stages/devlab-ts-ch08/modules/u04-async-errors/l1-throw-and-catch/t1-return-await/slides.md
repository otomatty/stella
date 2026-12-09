---
id: 4-1-1
title: try の中では return await と書く
takeaway: "try の中で return await と書くと、約束の失敗をその場の catch で受け止められます。"
introduces: [return await]
requires: [async, await, Promise, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-async-function-20261209, SRC-mdn-js-error-message-20261204]
---

<!-- _class: lead -->
# 4-1-1 try の中では return await と書く

<!-- ノート: 貸出の手続きが失敗したときは、「手続きできませんでした」として扱いたい。 -->

---

# やりたいこと

貸出の手続きが失敗したときは、「手続きできませんでした」として扱いたい。

<!-- ノート: 失敗を、その関数の中で受け止めるには、どう書けばよいでしょうか。 -->

---

# 覚えること

try の中で return await と書くと、約束の失敗をその場の catch で受け止められます。

<!-- ノート: try の中で return await と書くと、約束の失敗をその場の catch で受け止められます。 -->

---

# 約束を待たずに返す

```ts
async function issueLoan(): Promise<string> {
  throw new Error("貸出中");
}

async function forwardLoan() {
  try {
    return issueLoan();
  } catch {
    return undefined;
  }
}
```

<!-- ノート: 返した約束の失敗は外側まで届きます。 -->

---

# 待ってから返して比べる

```ts
async function receiveLoan() {
  try {
    return await issueLoan();
  } catch {
    return undefined;
  }
}

try {
  console.log(await forwardLoan());
} catch (error) {
  if (error instanceof Error) console.log(error.message); // 貸出中
}
console.log(await receiveLoan()); // undefined
```

前のページに続けて実行します。先に await した場合は、内側の catch が undefined を返します。

<!-- ノート: 待つ場所を変えると、失敗を受ける場所が変わります。 -->

---

<!-- _class: summary -->
# まとめ

try の中で return await と書くと、約束の失敗をその場の catch で受け止められます。

<!-- ノート: try の中で return await と書くと、約束の失敗をその場の catch で受け止められます。 -->
