---
sourceRefs: [SRC-mdn-js-array-length-20261204, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptbook-functions-void-type, SRC-typescriptbook-values-types-variables-array-array-as-a-object]
id: 2-1-3
title: 長さを 0 にして空にする
takeaway: "配列の length に 0 を代入すると、呼び出し元と共有している配列の要素がすべて消えます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-3 長さを 0 にして空にする

<!-- ノート: 町の図書室で、閉館時に閲覧席の順番待ちを取り消します。 -->

---

# 閉館時に待ち一覧を空にする

閲覧席の順番待ちに受付番号 7 と 15 が残っています。
閉館後に同じ一覧を読んだときは、どちらの番号も表示しないようにします。

<!-- ノート: 受付と表示画面が同じ配列を使っています。閉館の処理をしたあとに、その配列に番号が残っていないことを確かめます。 -->

---

# 覚えること

配列の length に 0 を代入すると、呼び出し元と共有している配列の要素がすべて消えます。

<!-- ノート: length は、配列の長さを読み書きするプロパティです。短くする方向に書き換えると、新しい長さより後ろの要素がなくなります。 -->

---

# 待ち一覧の長さを 0 にする

```ts
function closeQueue(seatQueue: number[]): void {
  seatQueue.length = 0; // 元の配列から要素を取り除く
}
const queue = [7, 15];
closeQueue(queue);
console.log(queue); // => []
console.log(queue.length); // => 0
```

<!-- ノート: 長さをゼロにすると残る位置がなくなり、7 と 15 がどちらも消えます。受付が持つ queue からも、長さが 0 の同じ配列を読めます。 -->

---

# 同じ配列を読むと空になっている

| `queue` を読む時点 | 要素 | 長さ |
| --- | --- | --- |
| 呼び出し前 | `[7, 15]` | 2 |
| 呼び出し後 | `[]` | 0 |

参考資料は[MDNの「Array: length」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)です。説明とコード例は教材用に作成しています。

<!-- ノート: 呼び出し元の queue は、引き続き同じ配列を指しています。表示画面が次にその配列を読むと、順番待ちは空になっています。 -->

---

<!-- _class: summary -->
# まとめ

配列の length に 0 を代入すると、呼び出し元と共有している配列の要素がすべて消えます。

<!-- ノート: 配列の length に 0 を代入すると、呼び出し元と共有している配列の要素がすべて消えます。 -->
