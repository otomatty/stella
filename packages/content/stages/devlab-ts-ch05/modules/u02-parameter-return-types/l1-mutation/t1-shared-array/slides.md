---
sourceRefs: [SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptbook-functions-void-type, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-array-array-as-a-object, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array]
id: 2-1-1
title: 呼び出し元の配列に書き足す
takeaway: "呼び出し元の配列を更新するときは、引数で受け取った配列に要素を書き足します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 呼び出し元の配列に書き足す

<!-- ノート: 町の図書室で、利用中の座席番号を配列に記録します。 -->

---

# 受付が持つ一覧に番号を足す

座席 5 はすでに利用中です。次の来室者が座席 12 を使い始めました。
受付が持つ番号の一覧には、何が残ればよいでしょうか。

<!-- ノート: 先に使われた座席 5 の記録を残しながら、利用中になった座席 12 も記録します。 -->

---

# 覚えること

呼び出し元の配列を更新するときは、引数で受け取った配列に要素を書き足します。

<!-- ノート: 呼び出し元の seats と引数の takenSeats は同じ配列を指します。引数の型 number[] は、数値の配列を受け取ることを表します。 -->

---

# 配列の末尾に 12 を足す

```ts
function markSeatUsed(takenSeats: number[]): void {
  takenSeats.push(12); // 共有する配列に 12 を足す
}
const seats = [5];
markSeatUsed(seats);
console.log(seats); // => [5, 12]
```

<!-- ノート: push は配列の末尾に要素を加えます。関数を呼び終えたら、受付が持つ seats をそのまま読んで、12 が増えたことを確かめます。 -->

---

# 書き込む場所を確かめる

| 関数内の操作 | 呼び出し後の `seats` |
| --- | --- |
| `takenSeats.push(12)` で配列に足す | `[5, 12]` |
| `takenSeats = [12]` で引数に再代入する | `[5]`（lint エラー） |

関数は更新した配列を返す必要がないので、戻り値の型を `void` にします。

参考資料はサバイバルTypeScriptの[「値渡しと参照渡し」](https://typescriptbook.jp/reference/functions/pass-by-value)と[「戻り値がない関数とvoid型」](https://typescriptbook.jp/reference/functions/void-type)、MDNの[「Array.prototype.push()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 引数には配列を指す値が渡ります。takenSeats に別の配列を入れ直しても、seats は元の配列を指したままです。受講環境では、この引数への再代入は no-param-reassign で止まります。 -->

---

<!-- _class: summary -->
# まとめ

呼び出し元の配列を更新するときは、引数で受け取った配列に要素を書き足します。

<!-- ノート: 呼び出し元の配列を更新するときは、引数で受け取った配列に要素を書き足します。 -->
