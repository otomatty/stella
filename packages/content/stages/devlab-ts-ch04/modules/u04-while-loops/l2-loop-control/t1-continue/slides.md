---
sourceRefs: [SRC-mdn-js-continue-20261204, SRC-mdn-js-while-20261204, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-length-20261204]
id: 4-2-1
title: その回の残りを飛ばす
takeaway: "貸出記録の位置を先に進め、取消済みの記録は continue で集計から外します。"
introduces: ["continue"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-1 その回の残りを飛ばす

<!-- ノート: 町の図書室で、貸出記録から確定した貸出だけを数えます。 -->

---

# 貸出の途中に取消済みの記録がある

記録は受付順に「貸出」「取消」「貸出」と並んでいます。
取消済みの記録を件数から外し、後続の記録も調べます。

<!-- ノート: 真ん中の記録について、位置を進める処理と件数を増やす処理のどちらが必要か考えます。 -->

---

# 覚えること

貸出記録の位置を先に進め、取消済みの記録は continue で集計から外します。

<!-- ノート: continue は、その回の残りの処理を飛ばす文です。while では条件に戻るので、次の位置を先に記録しておきます。 -->

---

# 位置を進めてから集計を飛ばす

```ts
const records = ["貸出", "取消", "貸出"];
let position = 0;
let loans = 0;
while (position < records.length) {
  const record = records[position];
  position++; // 次に読む位置を先に記録する
  if (record !== "貸出") {
    continue;
  }
  loans++;
}
console.log(loans); // => 2
```

<!-- ノート: 添字で読んだ値には型の上で undefined もあり得ます。貸出と一致した場合だけ数えます。取消でも position はすでに 2 なので、条件に戻ると最後の記録を読めます。 -->

---

# 位置を進める行を移すとどうなるか

`position++` を `loans++` の直後に移すと、取消済みの記録でどうなりますか？

- A. 取消を飛ばし、次の貸出を読む
- B. 同じ取消を繰り返し読み続ける
- C. 取消のところでループを抜ける

`for-of` の中の `continue` では、次の要素に進みます。

参考資料は[MDN: continue](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue)、[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: for文と for-of文](https://typescriptbook.jp/reference/statements/for-of)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは B です。A の次の位置へ進むには position++ が必要です。B のとおり while の条件に戻って同じ記録を読みます。C のようにループを抜ける文ではありません。for-of では要素を受け取る位置が自動で進みます。 -->

---

<!-- _class: summary -->
# まとめ

貸出記録の位置を先に進め、取消済みの記録は continue で集計から外します。

<!-- ノート: 貸出記録の位置を先に進め、取消済みの記録は continue で集計から外します。 -->
