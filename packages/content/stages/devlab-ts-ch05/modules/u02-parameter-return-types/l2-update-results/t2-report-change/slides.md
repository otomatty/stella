---
sourceRefs: [SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-functions-pass-by-value, SRC-mdn-js-array-includes-20261204, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-boolean, SRC-mdn-js-return-20261119]
id: 2-2-2
title: 更新したかどうかを返す
takeaway: "記録を更新したときは true、更新せず終えたときは false を返すと、呼び出し元で結果を判定できます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-2 更新したかどうかを返す

<!-- ノート: 町の図書室で、閲覧席の予約を受け付けます。 -->

---

# 予約の受付結果を画面に出す

座席 5 は予約済みです。座席 12 の申し込みが、続けて 2 件届きました。
受付画面には、それぞれの申し込みの結果を表示します。

<!-- ノート: 先の申し込みで 12 を予約できれば、あとの申し込みでは同じ番号が予約済みになります。 -->

---

# 覚えること

記録を更新したときは true、更新せず終えたときは false を返すと、呼び出し元で結果を判定できます。

<!-- ノート: 戻り値の型を boolean と書きます。この関数では true を「記録した」、false を「予約済みで記録しなかった」と決めます。 -->

---

# 番号を追加した場合だけ true を返す

```ts
function reserveSeat(reserved: number[], seat: number): boolean {
  if (reserved.includes(seat)) {
    return false; // 予約済みなら更新する前に終える
  }
  reserved.push(seat);
  return true; // 追加したことを伝える
}
const holds = [5];
console.log(reserveSeat(holds, 12)); // => true
console.log(reserveSeat(holds, 12)); // => false
console.log(holds); // => [5, 12]
```

<!-- ノート: includes で番号がすでにあるかを調べます。最初は 12 がないので push し、true を返します。二度目には 12 があるので false を返し、その場で関数が終わります。 -->

---

# 呼び出し元は結果に応じて案内する

| 呼び出し | 戻り値 | 受付画面の案内 |
| --- | --- | --- |
| 1 回目の `reserveSeat(holds, 12)` | `true` | 予約完了 |
| 2 回目の `reserveSeat(holds, 12)` | `false` | 予約済み |

呼び出し元で戻り値を受け取り、`if` の条件に使えます。

参考資料は[サバイバルTypeScriptの「値渡しと参照渡し」](https://typescriptbook.jp/reference/functions/pass-by-value)と[MDNの「Array.prototype.includes()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)です。説明とコード例は教材用に作成しています。

<!-- ノート: 呼び出し元は戻り値を受け取れば、予約の結果を画面に出せます。予約の一覧は、引き続き holds から読めます。 -->

---

<!-- _class: summary -->
# まとめ

記録を更新したときは true、更新せず終えたときは false を返すと、呼び出し元で結果を判定できます。

<!-- ノート: 記録を更新したときは true、更新せず終えたときは false を返すと、呼び出し元で結果を判定できます。 -->
