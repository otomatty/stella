---
id: 2-1-1
title: await で値を取り出す
takeaway: "async を付けた関数の中で await を使い、届いた値を次の行で使います。"
introduces: [async, await]
requires: [Promise, Promise.resolve, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-promise-then-20261208, SRC-typescriptbook-asynchronous-async, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

<!-- _class: lead -->
# 2-1-1 await で値を取り出す

<!-- ノート: 取り寄せた本が届いたら、その題名や冊数を使って次の処理に進みたい。 -->

---

# やりたいこと

取り寄せた本が届いたら、その題名や冊数を使って次の処理に進みたい。`then` を重ねずに、上から順に読める形で書きたい。

<!-- ノート: 届くのを待って、その値を普通の値のように使うには、どう書けばよいでしょうか。 -->

---

# 覚えること

async を付けた関数の中で await を使い、届いた値を次の行で使います。

<!-- ノート: async を付けた関数の中で await を使い、届いた値を次の行で使います。 -->

---

# 待ってから題名を返す

```ts
type Book = { id: number; title: string; copies: number };
const findBook = (id: number): Promise<Book> =>
  Promise.resolve({ id, title: id === 1 ? "月の本" : "星の本", copies: id + 2 });

async function lookupTitle(id: number): Promise<string> {
  const book = await findBook(id);
  return book.title;
}
lookupTitle(1).then(console.log); // 月の本
```

<!-- ノート: await の結果は本なので、次の行で題名を読めます。 -->

---

# then と比べて async の位置を確かめる

```ts
const lookupWithThen = (id: number): Promise<string> =>
  findBook(id).then((book) => book.title);
lookupWithThen(1).then(console.log); // 月の本

const copiesOf = async (id: number): Promise<number> => {
  const book = await findBook(id);
  return book.copies;
};
copiesOf(1).then(console.log); // 3
```

戻り値の型を `string` と書くと TS1064 が出ます。戻り値の型を省いたアロー関数から `async` を外すと、`await` に TS1308 が出ます。

<!-- ノート: 上のスライドの定義を使い、同じ本の題名と冊数を読みます。 -->

---

<!-- _class: summary -->
# まとめ

async を付けた関数の中で await を使い、届いた値を次の行で使います。

<!-- ノート: async を付けた関数の中で await を使い、届いた値を次の行で使います。 -->
