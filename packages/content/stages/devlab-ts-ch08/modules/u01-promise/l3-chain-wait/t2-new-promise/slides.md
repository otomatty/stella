---
id: 1-3-2
title: 待ってから解決・失敗する Promise を作る
takeaway: "new Promise の中で、待ったあとに resolve か reject を呼んで結果を伝えます。"
introduces: [setTimeout, 非同期, new Promise, resolve, reject]
requires: [Promise, then, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-typescriptbook-asynchronous-promise, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

<!-- _class: lead -->
# 1-3-2 待ってから解決・失敗する Promise を作る

<!-- ノート: 本が届くまで 300 ミリ秒かかる。 -->

---

# 返事を待つ窓口

本が届くまで 300 ミリ秒かかる。そのあいだ次の来館者の受付を進めたい。届いたら取り寄せ票として呼び出し側へ渡し、返事が来なければ時間でその依頼をあきらめたい。

<!-- ノート: 少し待ってから動く処理を、解決する Promise にも失敗する Promise にもするには、どう書けばよいでしょうか。 -->

---

# 覚えること

new Promise の中で、待ったあとに resolve か reject を呼んで結果を伝えます。

<!-- ノート: new Promise の中で、待ったあとに resolve か reject を呼んで結果を伝えます。 -->

---

# 注文の次の行はすぐ動く

```ts
const started = Date.now();
console.log("1 注文", Date.now() - started);
setTimeout(() => {
  console.log("3 届いた", Date.now() - started);
}, 300);
console.log("2 次の人へ", Date.now() - started);
```

出力は「1 注文」「2 次の人へ」「3 届いた」の順です。最後の記録は約 0.3 秒後です。

<!-- ノート: コードの下の行が、予約した関数より先に動きます。 -->

---

# 待ったあとに結果を伝える

```ts
const ms = 300;
const slip = new Promise<string>((resolve) => {
  setTimeout(() => resolve("月の本"), ms);
});
slip.then((title) => console.log(title)); // 月の本

const expired = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("時間切れ")); // 最初の合図
    resolve("月の本"); // 結果は変わらない
  }, ms);
});
expired.catch((reason: unknown) => console.log(String(reason)));
```

題名を受け取る約束は `new Promise<string>` と書きます。`resolve("月の本")` に渡した題名を、`then` の関数が受け取ります。
待ち終わる合図だけを渡す約束は `new Promise<void>` と書き、時間が来たら引数なしで `resolve()` を呼びます。

<!-- ノート: 最初に呼ばれた合図で結果が決まります。 -->

---

<!-- _class: summary -->
# まとめ

new Promise の中で、待ったあとに resolve か reject を呼んで結果を伝えます。

<!-- ノート: new Promise の中で、待ったあとに resolve か reject を呼んで結果を伝えます。 -->
