---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
id: 5-2-2
title: 数の大小で並べる
takeaway: "sort に比較関数を渡すと、数の大小で並べ替えられます。"
introduces: ["比較関数"]
requires: ["sort","アロー関数"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-2 数の大小で並べる

<!-- ノート: 町の図書室で、月ごとの貸出冊数を小さい順に表示します。 -->

---

# 10、9、100 を小さい順にしたい

月ごとの貸出冊数は、10 冊、9 冊、100 冊です。
数の大小で並べれば、9、10、100 の順になるはずです。
題名と同じ並べ方でよいでしょうか。

<!-- ノート: 月の順に記録した counts を残し、少ない月から確認するための一覧を作ります。数を文字として比べる場合と、数の大小で比べる場合を確かめます。 -->

---

# 覚えること

sort に比較関数を渡すと、数の大小で並べ替えられます。

<!-- ノート: 比較関数は、二つの要素を受け取って並ぶ順を決める関数です。負の数を返すと a が前、正の数なら b が前です。ゼロなら二つの順を変えません。a 引く b なら小さい順になります。 -->

---

# 比較関数を渡した結果を比べる

```ts
// 月ごとの貸出冊数を用意する
const counts: readonly number[] = [10, 9, 100];
// コピーを、比較関数なしで並べ替えて表示する
console.log([...counts].sort());
// => [10, 100, 9]
// コピーを、数の小さい順に並べ替えて表示する
console.log([...counts].sort((a, b) => a - b));
// => [9, 10, 100]
```

<!-- ノート: 比較関数なしでは、数も文字列として比べます。10 と 100 は先頭が一なので、九で始まる 9 より前です。a 引く b を渡すと、たとえば 9 引く 10 は負になり、9 が前になります。 -->

---

# 大きい順でも元の月順は残る

先ほどの `counts` を使います。

```ts
// 引く順を逆にして、大きい順の一覧を表示する
console.log([...counts].sort((a, b) => b - a));
// => [100, 10, 9]
// 元の月順の一覧を表示する
console.log(counts);
// => [10, 9, 100]
```

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: b 引く a にすると、数の大きいほうが前に来ます。どちらの比較関数でも、先にコピーしているので counts の月順は変わりません。 -->

---

<!-- _class: summary -->
# まとめ

sort に比較関数を渡すと、数の大小で並べ替えられます。

<!-- ノート: sort に比較関数を渡すと、数の大小で並べ替えられます。 -->
