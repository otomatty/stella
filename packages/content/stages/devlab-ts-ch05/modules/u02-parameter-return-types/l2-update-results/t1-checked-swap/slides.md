---
sourceRefs: [SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-typescriptbook-statements-exception, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-typescriptbook-functions-function-parameters, SRC-mdn-js-logical-or-20261119, SRC-typescriptbook-statements-never]
id: 2-2-1
title: 両方の値を読んでから入れ替える
takeaway: "配列で二つの値を入れ替える前に、両方を読み取り、それぞれの値があることを確かめます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-1 両方の値を読んでから入れ替える

<!-- ノート: 町の図書室で、受付端末に表示する机の番号の順番を変えます。 -->

---

# 一覧の両端にある番号を入れ替える

並んでいる机の番号は 21、34、52 です。添字 0 と 2 にある番号を交換します。
片方の添字に番号がなかった場合は、元の一覧を保ちます。

<!-- ノート: 最初の番号だけを書き換えてから二つ目の番号がないと分かると、一覧は変更されたままになります。 -->

---

# 覚えること

配列で二つの値を入れ替える前に、両方を読み取り、それぞれの値があることを確かめます。

<!-- ノート: 受講環境では、添字から読み取る値の型に undefined が含まれます。各位置の値を変数に入れ、どちらかが undefined なら書き込む前に例外を投げます。 -->

---

# 二つの番号を確かめてから書き戻す

```ts
function swapDesks(deskNumbers: number[], first: number, second: number): void {
  const left = deskNumbers[first];
  const right = deskNumbers[second];
  if (left === undefined || right === undefined) {
    throw new Error("位置を確認"); // 書き込む前に中断する
  }
  deskNumbers[first] = right;
  deskNumbers[second] = left;
}
const desks = [21, 34, 52];
swapDesks(desks, 0, 2);
console.log(desks); // => [52, 34, 21]
```

<!-- ノート: 21 と 52 を両方とも変数に取っておきます。確認を通ったあとは型が number に絞られます。先に添字 0 に 52 を書いても、元の 21 は left に残っています。 -->

---

# 添字に値があるかで動きが変わる

それぞれ `desks` が `[21, 34, 52]` の状態から呼び出します。

| 呼び出し | 関数の動き | 呼び出し元の配列 |
| --- | --- | --- |
| `swapDesks(desks, 0, 2)` | 21 と 52 を交換 | `[52, 34, 21]` |
| `swapDesks(desks, 0, 5)` | 例外（位置を確認） | `[21, 34, 52]` |

参考資料はサバイバルTypeScriptの[「noUncheckedIndexedAccess」](https://typescriptbook.jp/reference/tsconfig/nouncheckedindexedaccess)と[「例外処理」](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: 添字 5 を読むと undefined です。エラーを投げた時点で関数が中断し、二つの代入はどちらも実行されません。 -->

---

<!-- _class: summary -->
# まとめ

配列で二つの値を入れ替える前に、両方を読み取り、それぞれの値があることを確かめます。

<!-- ノート: 配列で二つの値を入れ替える前に、両方を読み取り、それぞれの値があることを確かめます。 -->
