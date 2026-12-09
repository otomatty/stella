---
id: 1-1-1
title: 成功と失敗の Promise を作る
takeaway: "届く値は Promise.resolve で、失敗の理由は Promise.reject で Promise に包めます。"
introduces: [Promise, Promise.resolve, Promise.reject]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous, SRC-mdn-js-promise-resolve-20261208, SRC-typescriptbook-asynchronous-promise, SRC-mdn-js-promise-reject-20261208, SRC-typescriptbook-statements-never]
---

<!-- _class: lead -->
# 1-1-1 成功と失敗の Promise を作る

<!-- ノート: 本を取り寄せるとき、窓口で先に取り寄せ票を受け取ることがあります。 -->

---

# 月の本を取り寄せたい

月の本はほかの分館にあります。届いたら受け取る約束を、先に手元に置きたいと思います。
貸出中なら、その知らせも呼んだ側へ渡したいと思います。

<!-- ノート: あとから届く値や、値の届かない知らせを、先に受け取る約束として扱うには、どう書けばよいでしょうか。 -->

---

# 覚えること

届く値は Promise.resolve で、失敗の理由は Promise.reject で Promise に包めます。

`Promise<T>` は処理の結果を受け取る約束です。`T` は成功したときに受け取る値の型です。

<!-- ノート: 先に手元にある取り寄せ票が Promise です。成功したときに何を受け取るかを山かっこに書きます。 -->

---

# 題名を包む

```ts
const slip: Promise<string> = Promise.resolve("月の本");
slip.then((title) => console.log(title)); // 月の本
```

`slip` の型は `Promise<string>` です。山かっこの `string` は、成功したときに受け取る題名の型です。最後の行で、届いた題名を表示します。

<!-- ノート: 「月の本」は受け取る値で、slip はその値を受け取る約束です。 -->

---

# 貸出中の知らせを包む

```ts
function unavailableSlip(): Promise<never> {
  return Promise.reject(new Error("貸出中です"));
}
unavailableSlip().catch((reason: unknown) => {
  console.log(reason instanceof Error ? reason.message : reason); // 貸出中です
});
```

`never` は成功の値が届かないことを表します。末尾の `catch` で失敗を受け取り、理由を表示します。

<!-- ノート: 理由の Error は失敗として届きます。動作確認では末尾の catch で失敗を受け取ります。 -->

---

<!-- _class: summary -->
# まとめ

届く値は Promise.resolve で、失敗の理由は Promise.reject で Promise に包めます。

<!-- ノート: 届く値は Promise.resolve で、失敗の理由は Promise.reject で Promise に包めます。 -->
