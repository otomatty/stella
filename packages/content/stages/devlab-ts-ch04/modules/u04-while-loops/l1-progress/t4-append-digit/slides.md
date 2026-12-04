---
sourceRefs: [SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-statements-for-of, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 4-1-4
title: 数の末尾に桁を足す
takeaway: "整理番号の末尾に数字を足すには、これまでの値を 10 倍して次の 1 桁を足します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-4 数の末尾に桁を足す

<!-- ノート: 町の図書室で、端末から一つずつ届いた数字で本の整理番号を組み立てます。 -->

---

# 数字が左から一つずつ届く

端末から、整理番号の数字が 4、0、7 の順に届きます。
棚を検索できるように、届いた数字を一つの数値にまとめます。

<!-- ノート: 4 のあとに 0 が届いたときも、0 の分の位を残したいと考えます。 -->

---

# 覚えること

整理番号の末尾に数字を足すには、これまでの値を 10 倍して次の 1 桁を足します。

<!-- ノート: 10 倍すると元の数字が左に 1 桁移り、1 の位が 0 になります。そこへ次の 1 桁を足します。 -->

---

# 10 倍した値に次の数字を足す

```ts
function readLabel(digits: readonly number[]): number {
  let label = 0;
  for (const digit of digits) {
    label = label * 10 + digit; // 右端を空けて 1 桁足す
  }
  return label;
}
const digits = [4, 0, 7];
console.log(readLabel(digits)); // => 407
```

<!-- ノート: ここで届く数字は一つずつ、0 から 9 の整数です。最初は 0 から 4 に、次に 4 から 40 に、最後に 40 から 407 に更新します。 -->

---

# 途中に 0 が来たときを確かめる

今の値が 4 で、次に 0 が届いたとき、更新した値はいくつですか？

- A. 40
- B. 4
- C. 0

参考資料は[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)、[サバイバルTypeScript: for文と for-of文](https://typescriptbook.jp/reference/statements/for-of)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは A です。A は 4 を 10 倍して 0 を足した値です。B は 10 倍する手順を飛ばした値です。C はこれまでの値を新しい数字で上書きした値です。 -->

---

<!-- _class: summary -->
# まとめ

整理番号の末尾に数字を足すには、これまでの値を 10 倍して次の 1 桁を足します。

<!-- ノート: 整理番号の末尾に数字を足すには、これまでの値を 10 倍して次の 1 桁を足します。 -->
