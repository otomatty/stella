---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-let-and-const, SRC-mdn-js-array-literals-20261203]
id: 4-3-2
title: 空の配列に要素を足していく
takeaway: "型を書いた空の配列を作り、push で要素を足していきます。"
introduces: ["push"]
requires: ["要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-3-2 空の配列に要素を足していく

<!-- ノート: 町の図書室で、貸出を何週間延長するかに合わせて返却までの日数を並べます。 -->

---

# 週ごとの日数を並べたい

貸出は 1 週間ずつ延長できます。
1 週なら 7 日、2 週なら 14 日、3 週なら 21 日です。
指定した週までの日数を、配列に並べるにはどう書くでしょうか。

<!-- ノート: 3 週までなら、7、14、21 という日数を並べます。週の数は関数の引数で受け取るので、その数に合わせて配列を作ります。 -->

---

# 覚えること

型を書いた空の配列を作り、push で要素を足していきます。

<!-- ノート: push は、配列の最後に要素を足すメソッドです。まず空の配列を作り、変数名の後ろに number[] と型を書きます。空の角かっこだけでは何を入れる配列かが読み取れないので、数値を入れることを型で示します。 -->

---

# 一週ずつ日数を足す

```ts
// 指定した週までの、返却までの日数を返す関数
function dueDays(weeks: number): number[] {
  // 数値を入れる空の配列を用意する
  const result: number[] = [];
  // 1 週目から指定した週までくり返す
  for (let week = 1; week <= weeks; week++) {
    // その週の日数を配列の最後に足す
    result.push(week * 7);
  }
  // 日数を並べた配列を返す
  return result;
}
// 3 週までの日数を表示する
console.log(dueDays(3));
// => [7, 14, 21]
```

<!-- ノート: 引数や戻り値に書いた型注釈は、変数名の後ろにも書けます。week が 1、2、3 と増えるたびに、その 7 倍を result に足します。readonly を付けた引数の配列には push できませんが、この関数の中で作った number[] には push できます。 -->

---

# 配列が増える順を確かめる

| 処理したところ | `result` の中身 |
| --- | --- |
| 空の配列を用意した直後 | `[]` |
| 1 週目の日数を足したあと | `[7]` |
| 2 週目の日数を足したあと | `[7, 14]` |
| 3 週目の日数を足したあと | `[7, 14, 21]` |

`const` が禁じるのは変数への入れ直しなので、`push` で要素を足せます。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)と[サバイバルTypeScript: 配列の型注釈](https://typescriptbook.jp/reference/values-types-variables/array/type-annotation-of-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: result は最初は空です。push を呼ぶたびに、同じ配列の最後に日数が一つずつ増えます。result に別の配列を入れ直しているわけではないので、const でもこの操作ができます。 -->

---

<!-- _class: summary -->
# まとめ

型を書いた空の配列を作り、push で要素を足していきます。

<!-- ノート: 型を書いた空の配列を作り、push で要素を足していきます。 -->
