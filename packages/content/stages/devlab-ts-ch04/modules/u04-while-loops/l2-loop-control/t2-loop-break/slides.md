---
sourceRefs: [SRC-mdn-js-break-20261204, SRC-mdn-js-while-20261204, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-values-types-variables-string]
id: 4-2-2
title: 見つけたらループのあとへ進む
takeaway: "空きの閲覧席を見つけたら break でループを抜け、ループの外で席番号を表示します。"
introduces: []
requires: ["break"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-2 見つけたらループのあとへ進む

<!-- ノート: 町の図書室で、入口に近い空席を探します。 -->

---

# 見つけた席を受付で案内する

閲覧席には入口から順に 1、2、3 と番号を付けています。
最初の空席を探し、受付にその席番号を表示します。

<!-- ノート: 2 番目と 3 番目が空いているときは、入口に近い 2 番目だけを案内します。 -->

---

# 覚えること

空きの閲覧席を見つけたら break でループを抜け、ループの外で席番号を表示します。

<!-- ノート: switch では break のあとに switch の外へ進みました。ここでは、一番内側の while を終えて、その直後の行へ進みます。 -->

---

# 結果を記録してからループを抜ける

```ts
const seats = ["使用中", "空き", "空き"];
let position = 0;
let seatNumber = 0;
while (position < seats.length) {
  if (seats[position] === "空き") {
    seatNumber = position + 1; // 添字から席番号を求める
    break;
  }
  position++;
}
console.log(seatNumber === 0 ? "空きなし" : `席${seatNumber}`); // => "席2"
```

<!-- ノート: 添字は 0 から始まります。添字 1 で空きが見つかるので、席番号 2 を記録して抜けます。空きが一つもなければ 0 が残り、空きなしと表示します。 -->

---

# break の次に実行される行

席番号を記録して `break` した直後は、どこへ進みますか？

- A. while の外にある表示の行
- B. while の内にある位置の更新
- C. while の先頭にある継続条件

文字列「未未」の添字 2 は範囲外なので、値は `undefined` です。
「未」と `===` で比べた結果が `false` になるので、そこで繰り返しを止められます。

参考資料は[MDN: break](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break)、[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは A です。A の表示の行で保存済みの席番号を使います。B の更新は飛ばされます。C の条件には戻らず、ループの外へ進みます。文字列の先頭に同じ文字が続く間だけ読むときは、その文字との比較が末尾の次で false になります。 -->

---

<!-- _class: summary -->
# まとめ

空きの閲覧席を見つけたら break でループを抜け、ループの外で席番号を表示します。

<!-- ノート: 空きの閲覧席を見つけたら break でループを抜け、ループの外で席番号を表示します。 -->
