---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-array-push, SRC-mdn-js-return-20261119]
id: 7-1-2
title: 要素ごとに受け取った処理を呼ぶ
takeaway: "配列を先頭から読み、要素ごとにコールバック関数を呼んで戻り値を新しい配列に集めます。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-2 要素ごとに受け取った処理を呼ぶ

<!-- ノート: 町の図書室で、まとめて借りた本の貸出日を控えに印字します。 -->

---

# 貸出日ごとに一行ずつ印字する

一つの控えに 3 日と 7 日の貸出が載ります。日付の順を保ち、同じ印字の決まりを両方に使いたい場面です。

<!-- ノート: 入力は日付の配列です。出力には、各日付に対応する文字列を一つずつ載せます。 -->

---

# 覚えること

配列を先頭から読み、要素ごとにコールバック関数を呼んで戻り値を新しい配列に集めます。

<!-- ノート: for-of で取り出した日付を、毎回同じ印字用の関数に渡します。返ってきた文字列を一つずつ push します。 -->

---

# 貸出日ごとに印字を作る

```ts
function slips(
  days: readonly number[], stamp: (day: number) => string,
): string[] {
  const lines: string[] = [];
  for (const day of days) {
    lines.push(stamp(day)); // 印字を一つ追加する
  }
  return lines;
}
const stamp = (day: number): string => `貸出${day}日`;
console.log(slips([3, 7], stamp)); // => ["貸出3日","貸出7日"]
console.log(slips([], stamp)); // => []
```

<!-- ノート: days は読み取り専用です。空の lines を用意し、3 日の印字を追加してから 7 日の印字を追加します。 -->

---

# 呼んだ順に印字が並ぶ

| 日付 | 呼び出し | 追加後の配列 |
| --- | --- | --- |
| 3 | `stamp(3)` | `["貸出3日"]` |
| 7 | `stamp(7)` | `["貸出3日", "貸出7日"]` |

`slips([], stamp)` では呼び出しが 0 回で、空の配列が返ります。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)です。説明とコード例は教材用に作成しています。

<!-- ノート: 渡す処理を変えても、先頭から順に呼んで集める手順は共通です。入力が文字列の配列なら、要素を受け取る側の型も string にそろえます。 -->

---

<!-- _class: summary -->
# まとめ

配列を先頭から読み、要素ごとにコールバック関数を呼んで戻り値を新しい配列に集めます。

<!-- ノート: 配列を先頭から読み、要素ごとにコールバック関数を呼んで戻り値を新しい配列に集めます。 -->
