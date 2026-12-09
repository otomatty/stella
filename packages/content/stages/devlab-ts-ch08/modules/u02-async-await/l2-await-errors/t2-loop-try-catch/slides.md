---
id: 2-2-2
title: 失敗した 1 件だけ飛ばして続ける
takeaway: "ループの中で await の失敗を拾うと、その一件だけ飛ばせます。"
introduces: []
requires: [async, await, Promise, Promise.resolve, Promise.reject, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-mdn-js-for-of-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-return-20261209]
---

<!-- _class: lead -->
# 2-2-2 失敗した 1 件だけ飛ばして続ける

<!-- ノート: 本の番号の一覧のうち、取り寄せに失敗した本は飛ばして、取り寄せできた本の数を数えたい。 -->

---

# やりたいこと

本の番号の一覧のうち、取り寄せに失敗した本は飛ばして、取り寄せできた本の数を数えたい。

<!-- ノート: 1 件の失敗で全体を止めずに、最後まで続けるには、どう書けばよいでしょうか。 -->

---

# 覚えること

ループの中で await の失敗を拾うと、その一件だけ飛ばせます。

<!-- ノート: ループの中で await の失敗を拾うと、その一件だけ飛ばせます。 -->

---

# 取り寄せられた冊数だけを数える

```ts
type Book = { id: number; title: string; copies: number };
const findBook = (id: number): Promise<Book> =>
  id === 2
    ? Promise.reject(new Error("貸出中"))
    : Promise.resolve({ id, title: id === 1 ? "月の本" : "星の本", copies: 1 });

async function countArrivals(ids: number[]): Promise<number> {
  let arrivals = 0;
  for (const id of ids) {
    try {
      await findBook(id);
      arrivals += 1;
    } catch {
      continue;
    }
  }
  return arrivals;
}
countArrivals([1, 2, 3]).then(console.log); // 2
```

<!-- ノート: 失敗した周は数を変えず、次の番号へ進みます。 -->

---

# 最初に見つかった題名を返す

```ts
async function firstAvailableTitle(ids: number[]): Promise<string> {
  for (const id of ids) {
    try {
      const book = await findBook(id);
      return book.title;
    } catch {
      continue;
    }
  }
  return "不明";
}
firstAvailableTitle([2, 3, 1]).then(console.log); // 星の本
```

題名を `return` した時点で関数が終わり、残りの番号は調べません。
すべて失敗した場合は、ループの外で「不明」を返します。

<!-- ノート: 前のスライドの findBook を使います。成功した周で return します。 -->

---

<!-- _class: summary -->
# まとめ

ループの中で await の失敗を拾うと、その一件だけ飛ばせます。

<!-- ノート: ループの中で await の失敗を拾うと、その一件だけ飛ばせます。 -->
