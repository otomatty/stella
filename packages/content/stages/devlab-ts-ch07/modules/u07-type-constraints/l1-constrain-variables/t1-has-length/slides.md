---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-generics, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-string-length-20261130, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-statements-unknown]
id: 7-1-1
title: 持っている項目を約束する
takeaway: "T extends { length: number } と書くと、型引数を length を持つ型に限り、関数の中で length を読めます。"
introduces: [型引数の制約]
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-1-1 持っている項目を約束する

<!-- ノート: 町の図書室で、書名でも本の一覧でも、長い方を選ぶ関数を作ります。 -->

---

# 長い方を選びたい

書名の札 2 枚から、長い方を選びます。
本の一覧 2 つからも、長い方を選びます。

<!-- ノート: 書名も一覧も、length を持つ値です。どちらにも使える関数を 1 つにしたい場面です。 -->

---

# 覚えること

T extends { length: number } と書くと、型引数を length を持つ型に限り、関数の中で length を読めます。

型引数を特定の型に限る書き方を、型引数の制約と呼びます。

<!-- ノート: extends のあとに、渡せる型の条件を書きます。条件を満たす型だけが、型引数になれます。 -->

---

# 型変数 T のままでは読めない

```ts
function pickLonger<T>(a: T, b: T): T {
  return a.length >= b.length ? a : b; // コンパイルエラー
}
```

T にはどんな型でも渡せるので、length があるとは限りません。

<!-- ノート: T の中身は呼ぶ側が決めます。length を持たない型も T になれるので、読む行がコンパイルエラーになります。 -->

---

# extends で限ると読める

```ts
function pickLonger<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(pickLonger("月の本", "星")); // => 月の本
console.log(pickLonger([1, 2], [3])); // => [ 1, 2 ]
```

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)です。説明とコード例は教材用に作成しています。

<!-- ノート: 書名は string、一覧は number の配列が T になります。どちらも length を持つので、制約を満たします。 -->

---

<!-- _class: summary -->
# まとめ

T extends { length: number } と書くと、型引数を length を持つ型に限り、関数の中で length を読めます。

<!-- ノート: 型引数の制約で、渡せる型を限ると、その型が持つ項目を関数の中で使えます。 -->
