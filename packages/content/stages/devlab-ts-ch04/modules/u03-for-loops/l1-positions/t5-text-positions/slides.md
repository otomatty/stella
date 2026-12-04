---
sourceRefs: [SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-push, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-mdn-js-string-charat-20261130, SRC-mdn-js-logical-and-20261119]
id: 3-1-5
title: 文字列から当てはまる位置を集める
takeaway: "棚番号を添字で読み、半角数字が見つかった位置だけを配列へ追加します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-5 文字列から当てはまる位置を集める

<!-- ノート: 町の図書室で、棚番号のうち数字の部分を点検します。 -->

---

# 棚番号には英字と数字が混ざる

棚番号 `B7D4` のどの位置が数字かを調べます。
位置が分かれば、表示するときに数字だけを強調できます。

<!-- ノート: 同じ数字が何回出ても、場所ごとに記録したい場面です。 -->

---

# 覚えること

棚番号を添字で読み、半角数字が見つかった位置だけを配列へ追加します。

<!-- ノート: 文字そのものと、いま読んでいる添字を分けます。文字で条件を確かめ、添字を結果に入れます。 -->

---

# 数字の位置だけを結果に足す

```ts
function digitSlots(code: string): number[] {
  const slots: number[] = [];
  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    // 半角数字なら、添字を保存する
    if (char !== undefined && char >= "0" && char <= "9") {
      slots.push(i);
    }
  }
  return slots;
}
console.log(digitSlots("B7D4")); // => [1, 3]
```

<!-- ノート: 半角の棚番号を使います。添字 1 の 7 と、添字 3 の 4 が条件を満たします。この設定では文字列を添字で読んだ値も、undefined でないと確かめてから比較します。 -->

---

# 二つ目の一致まで調べる

最初の数字は添字 1 にあります。そこで関数から返すと、添字 3 の数字には届きません。
すべての位置を集める例では、`return` をループのあとに置きます。

参考資料は[サバイバルTypeScript: string型 (string)](https://typescriptbook.jp/reference/values-types-variables/string)、[Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#comparison_operators)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初に当てはまる位置だけが必要な場合は、その場で return できます。この例では両方の位置を残したいので、最後まで調べます。 -->

---

<!-- _class: summary -->
# まとめ

棚番号を添字で読み、半角数字が見つかった位置だけを配列へ追加します。

<!-- ノート: 条件を確かめるために文字を読み、当てはまった場所を添字で残します。 -->
