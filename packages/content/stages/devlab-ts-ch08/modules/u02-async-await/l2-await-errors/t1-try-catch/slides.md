---
id: 2-2-1
title: await の失敗を try・catch で拾う
takeaway: "try の中で await し、失敗したときに catch で別の値を返します。"
introduces: []
requires: [async, await, Promise, Promise.resolve, Promise.reject, then, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-await-20261209, SRC-mdn-js-promise-reject-20261208, SRC-mdn-js-promise-then-20261208, SRC-mdn-js-promise-catch-20261209, SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-asynchronous-async]
---

<!-- _class: lead -->
# 2-2-1 await の失敗を try・catch で拾う

<!-- ノート: 取り寄せた本の題名を使いたい。 -->

---

# やりたいこと

取り寄せた本の題名を使いたい。届かなかったときは「不明」と出したい。

<!-- ノート: 待った結果が失敗したとき、別の値を返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

try の中で await し、失敗したときに catch で別の値を返します。

<!-- ノート: try の中で await し、失敗したときに catch で別の値を返します。 -->

---

# 成功なら題名、失敗なら不明

```ts
type Book = { id: number; title: string; copies: number };
const findBook = (id: number): Promise<Book> =>
  id === 2
    ? Promise.reject(new Error("貸出中"))
    : Promise.resolve({ id, title: id === 1 ? "月の本" : "星の本", copies: 1 });

async function titleOrUnknown(id: number): Promise<string> {
  try {
    const book = await findBook(id);
    return book.title;
  } catch {
    return "不明";
  }
}
titleOrUnknown(1).then(console.log); // 月の本
titleOrUnknown(2).then(console.log); // 不明
```

<!-- ノート: 待った行で例外が発生したときだけ、catch の行を通ります。 -->

---

# 約束の catch で書くとき

```ts
const titleWithCatch = (id: number): Promise<string> =>
  findBook(id)
    .then((book) => book.title)
    .catch(() => "不明");
titleWithCatch(2).then(console.log); // 不明
```

前のスライドの `findBook` を使います。

<!-- ノート: 前のスライドと同じ findBook を使うと、どちらも不明を返します。 -->

---

<!-- _class: summary -->
# まとめ

try の中で await し、失敗したときに catch で別の値を返します。

<!-- ノート: try の中で await し、失敗したときに catch で別の値を返します。 -->
