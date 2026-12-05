---
sourceRefs: [SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-push, SRC-typescriptbook-statements-for-of]
id: 2-1-2
title: 読み取る引数を readonly にする
takeaway: "書き足す配列は書き込み可能な型で受け取り、読むだけの配列には readonly を付けます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 読み取る引数を readonly にする

<!-- ノート: 町の図書室で、返却された本の冊数分だけ、受け付けた窓口の番号を記録します。 -->

---

# 受付の記録に窓口番号を足す

窓口 4 に『雲』と『月』が返されました。受付は本 1 冊につき窓口番号を 1 件記録し、受け付けた題名を表示します。
処理が終わったとき、変わるのはどちらの一覧でしょうか。

<!-- ノート: 記録には窓口番号を足します。題名の一覧からは、表示する題名を 1 冊ずつ読み取ります。 -->

---

# 覚えること

書き足す配列は書き込み可能な型で受け取り、読むだけの配列には readonly を付けます。

<!-- ノート: readonly string[] は、文字列の配列を読み取り専用として扱う型です。引数の型を見れば、どちらに書き込むかが分かります。 -->

---

# 題名の数だけ窓口番号を記録する

```ts
function recordReturns(
  deskIds: number[],
  returnedTitles: readonly string[],
): void {
  for (const title of returnedTitles) {
    deskIds.push(4); // 返却された本 1 冊分を記録する
    console.log(title); // => 雲、月の順に 1 行ずつ
  }
}
const ids = [2];
const books: readonly string[] = ["雲", "月"];
recordReturns(ids, books);
console.log(ids); // => [2, 4, 4]
console.log(books); // => ["雲", "月"]
```

<!-- ノート: 題名を一つ読むたびに窓口番号 4 を足し、その題名を表示します。雲と月が順番に表示され、記録には 4 が二つ増えます。 -->

---

# 型で読み取りと書き込みを区別する

| 引数 | 型 | 関数内の操作 |
| --- | --- | --- |
| `deskIds` | `number[]` | `push(4)` で番号を足す |
| `returnedTitles` | `readonly string[]` | `for...of` で題名を読む |

`returnedTitles.push("星")` と書くと、型の確認で止まります。

参考資料は[サバイバルTypeScriptの「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: readonly が付いた型では、要素の読み取りや長さの確認ができます。push での追加や、添字への代入は型の確認で止まります。 -->

---

<!-- _class: summary -->
# まとめ

書き足す配列は書き込み可能な型で受け取り、読むだけの配列には readonly を付けます。

<!-- ノート: 書き足す配列は書き込み可能な型で受け取り、読むだけの配列には readonly を付けます。 -->
