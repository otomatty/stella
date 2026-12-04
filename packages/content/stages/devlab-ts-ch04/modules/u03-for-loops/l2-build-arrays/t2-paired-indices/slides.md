---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-and-20261119, SRC-mdn-js-logical-or-20261119, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119, SRC-mdn-js-array-length-20261204, SRC-mdn-js-for-20261204]
id: 3-2-2
title: 同じ位置の要素を組にする
takeaway: "棚札と点検記録を、短い方の長さまで同じ添字で読みます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-2 同じ位置の要素を組にする

<!-- ノート: 町の図書室で、点検済みの棚に点検結果を書き添えます。 -->

---

# 点検がまだの棚には記録がない

棚札は全てそろっています。点検の記号は、点検が終わった棚から順に記録します。
点検結果がある棚だけ、棚札と記号を組にします。

<!-- ノート: 二つの配列は同じ棚の順で並びます。先頭どうしが最初の組です。 -->

---

# 覚えること

棚札と点検記録を、短い方の長さまで同じ添字で読みます。

<!-- ノート: i がどちらかの配列の長さに達すると、同じ位置の組はそれ以上ありません。 -->

---

# 同じ添字で棚札と記号を読む

```ts
function tagRows(tags: readonly string[], marks: readonly string[]): string[] {
  const pairs: string[] = [];
  for (let i = 0; i < tags.length && i < marks.length; i++) {
    const tag = tags[i];
    const mark = marks[i];
    if (tag !== undefined && mark !== undefined) {
      pairs.push(`${tag}${mark}`);
    }
  }
  return pairs;
}
const tags = ["H", "J", "K"];
const marks = ["○"];
console.log(tagRows(tags, marks)); // => ["H○"]
```

<!-- ノート: 添字 0 の棚札 H と点検記号の丸をつなぎます。ループ条件で両方の範囲を確かめ、読み出した値もそれぞれ undefined でないと確認します。 -->

---

# 短い方が先に終わる

棚札の長さは 3、記録の長さは 1 です。
`i` が 1 になると `i < marks.length` が成り立たず、反復が終わります。

参考資料は[サバイバルTypeScript: 配列の型 (how-to-loop-an-array)](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 点検記録が空なら、最初の組も作りません。 -->

---

<!-- _class: summary -->
# まとめ

棚札と点検記録を、短い方の長さまで同じ添字で読みます。

<!-- ノート: 一つの添字で二つの配列を読み、両方の値がある間に組を作ります。 -->
