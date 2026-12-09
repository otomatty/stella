---
id: 1-1-2
title: 届いた値から次の値を作る
takeaway: "then に渡した関数で届いた値を変え、その戻り値を次の Promise で受け取れます。"
introduces: [then]
requires: [Promise, Promise.resolve]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-promise, SRC-mdn-js-promise-then-20261208]
---

<!-- _class: lead -->
# 1-1-2 届いた値から次の値を作る

<!-- ノート: 取り寄せた本の題名が届いたら、その文字数を知りたい。 -->

---

# 題名の文字数

取り寄せた本の題名が届いたら、その文字数を知りたい。

<!-- ノート: 届いた値を使って、次の値を作るには、どう書けばよいでしょうか。 -->

---

# 覚えること

then に渡した関数で届いた値を変え、その戻り値を次の Promise で受け取れます。

<!-- ノート: then に渡した関数で届いた値を変え、その戻り値を次の Promise で受け取れます。 -->

---

# 題名から文字数へ

```ts
const slip = Promise.resolve("月の本");
const titleSize: Promise<number> =
  slip.then((title) => title.length);
titleSize.then((size) => console.log(size)); // 3
```

`title` は題名の文字列で、`titleSize` は数を受け取る約束です。

<!-- ノート: 題名を受け取る約束から、数を受け取る新しい約束を作ります。 -->

---

<!-- _class: summary -->
# まとめ

then に渡した関数で届いた値を変え、その戻り値を次の Promise で受け取れます。

<!-- ノート: then に渡した関数で届いた値を変え、その戻り値を次の Promise で受け取れます。 -->
