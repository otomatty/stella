---
id: 1-3-1
title: then の中の return と throw で次の Promise が決まる
takeaway: "then に渡した関数の return で次の値が決まり、throw で次の Promise が失敗します。"
introduces: []
requires: [Promise, Promise.resolve, then, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-promise, SRC-mdn-js-promise-then-20261208, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-number-20261119]
---

<!-- _class: lead -->
# 1-3-1 then の中の return と throw で次の Promise が決まる

<!-- ノート: then で届いた冊数を使って、もう一つの分館へ問い合わせます。 -->

---

# 2 つの分館の合計を出したい

片方の在庫に、もう一方の在庫を足します。
冊数の文字が数として読めないときは、取り寄せを失敗として扱いたい場面です。

<!-- ノート: 別の約束を待って続けたり、続きを失敗にしたりするには、どう書けばよいでしょうか。 -->

---

# 覚えること

then に渡した関数の return で次の値が決まり、throw で次の Promise が失敗します。

<!-- ノート: 内側の Promise を返すと、外側の Promise は内側の結果を引き継ぎます。 -->

---

# 内側の Promise を返す

```ts
const stockAt = (branch: number) => Promise.resolve(branch);
const addSecond = (a: number) => {
  return stockAt(3).then((b) => a + b);
};
const total: Promise<number> = stockAt(1).then(
  (a) => a > 0 ? addSecond(a) : a,
);
total.then((copies) => console.log(copies)); // 4
```

`addSecond` の `return` が抜けると `Promise<void | number>` になり、`TS2322` が出ます。
式だけのアロー関数でも、その式の値を返せます。

<!-- ノート: 0 冊ならその数をそのまま返します。在庫があるときは addSecond が返す約束をつなぎます。return を抜くと、addSecond の戻り値が void になります。 -->

---

# 数として読めなければ失敗にする

```ts
Promise.resolve("未集計").then((text) => {
  const copies = Number(text);
  if (Number.isNaN(copies)) throw new Error("冊数ではありません");
  return copies;
}).then((copies) => console.log(copies))
  .catch((error) => console.log(error.message)); // 冊数ではありません
```

`throw` すると、あとの成功用の `then` は動かず、`catch` が失敗の理由を受け取ります。

<!-- ノート: Number で届いた文字を数に変換します。この例では throw に進み、「冊数ではありません」が表示されます。 -->

---

<!-- _class: summary -->
# まとめ

then に渡した関数の return で次の値が決まり、throw で次の Promise が失敗します。

<!-- ノート: then に渡した関数の return で次の値が決まり、throw で次の Promise が失敗します。 -->
