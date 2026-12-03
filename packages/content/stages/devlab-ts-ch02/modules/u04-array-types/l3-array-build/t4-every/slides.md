---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-filter, SRC-mdn-js-array-every-20261203]
id: 4-3-4
title: すべての要素が条件に合うかを調べる
takeaway: "every に真偽値を返す関数を渡すと、すべての要素で true を返すときだけ true になります。"
introduces: ["every"]
requires: ["アロー関数", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-3-4 すべての要素が条件に合うかを調べる

<!-- ノート: 町の図書室で、3 日間とも貸出が 10 冊以上あったかを調べます。 -->

---

# 三日間とも条件に合っているか

貸出冊数は、順に 12 冊、8 冊、15 冊でした。
「3 日間とも 10 冊以上だった」という結果を、真偽値で受け取りたい場面です。

<!-- ノート: 冊数の一覧から、すべての日が条件に合うかを調べます。条件に合う日が一日あるかどうかではなく、三日とも合っているかを確かめます。 -->

---

# 覚えること

every に真偽値を返す関数を渡すと、すべての要素で true を返すときだけ true になります。

<!-- ノート: every に、true か false を返すアロー関数を渡します。すべての要素が条件に合えば true、false になる要素が一つでもあれば false です。 -->

---

# 毎日十冊以上かを調べる

```ts
// すべての日の貸出が 10 冊以上かを返す関数
function isBusyEveryDay(counts: readonly number[]): boolean {
  // 各日の冊数が 10 以上かを調べ、全体の結果を返す
  return counts.every((count) => count >= 10);
}
// 3 日間とも条件に合うかを表示する
console.log(isBusyEveryDay([12, 8, 15]));
// => false
```

8 冊の日が条件に合わないので、結果は `false` です。

<!-- ノート: count が 12 のときは true ですが、8 のときは false です。条件に合わない日があるので、関数全体の戻り値は false になります。受け取った配列を書き換えないので、引数の型は readonly number[] です。 -->

---

# すべての日が条件に合う場合

先ほどの `isBusyEveryDay` に、2 日目を 11 冊に変えた記録を渡します。

```ts
// すべての日の貸出が 10 冊以上かを返す関数
function isBusyEveryDay(counts: readonly number[]): boolean {
  // 各日の冊数が 10 以上かを調べ、全体の結果を返す
  return counts.every((count) => count >= 10);
}
// すべての日が 10 冊以上の記録で確かめる
console.log(isBusyEveryDay([12, 11, 15]));
// => true
```

12、11、15 は、すべて 10 以上です。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 今度は、三つの要素のどれを調べても true になります。そのため、every の結果も true です。返ってくるのは、配列全体についての真偽値一つです。 -->

---

<!-- _class: summary -->
# まとめ

every に真偽値を返す関数を渡すと、すべての要素で true を返すときだけ true になります。

<!-- ノート: every に真偽値を返す関数を渡すと、すべての要素で true を返すときだけ true になります。 -->
