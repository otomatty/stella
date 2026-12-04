---
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-exception, SRC-mdn-js-trim-20261119, SRC-mdn-js-try-catch-20261204, SRC-typescriptlang-tsconfig-use-unknown-in-catch-variables-20261204, SRC-mdn-js-return-20261119]
id: 5-2-4
title: 型が分からない値を受け取る
takeaway: "外部の通知は unknown で受け、文字列だと確かめてから文字列の操作を使います。"
introduces: [unknown]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-4 型が分からない値を受け取る

<!-- ノート: 町の図書室で、外から届いた通知を端末に表示します。 -->

---

# 通知には文章も番号も届く

開室案内が文字列で届くことも、管理用の番号が届くこともあります。
文字列の通知だけ、前後の空白を取り除いて掲示します。

<!-- ノート: 通知が届いた時点では、どの型の値が入っているか分かりません。 -->

---

# 覚えること

外部の通知は unknown で受け、文字列だと確かめてから文字列の操作を使います。

`unknown` は、型が分からない値を受け取るときに使う型です。
型を調べて、その型に合う操作だけを使います。

<!-- ノート: typeof で型を調べると、TypeScript は条件が成り立つ範囲で型を絞り込みます。絞り込みは、確認できた型に候補を減らすことです。 -->

---

# 文字列と確かめた範囲で trim を使う

```ts
function bulletin(value: unknown): string {
  if (typeof value === "string") {
    return value.trim(); // ここでは value が文字列
  }
  return "掲示なし";
}
console.log(bulletin(" 開室中 ")); // => 開室中
console.log(bulletin(17)); // => 掲示なし
```

<!-- ノート: 文字列なら条件が成り立ち、trim で前後の空白を除けます。番号の 17 は条件が成り立たず、掲示なしを返します。 -->

---

# catch で受け取る値も型を確かめる

| 受け取る場所 | 型 |
| --- | --- |
| `bulletin` の引数 `value` | `unknown` と書いた |
| この課題環境の `catch (error)` の `error` | `strict` の設定で `unknown` になる |

どちらも、使いたい操作に合う型かを先に確かめます。

参考資料は[サバイバルTypeScript: unknown型と型の絞り込み (unknown)](https://typescriptbook.jp/reference/statements/unknown)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)、[String.prototype.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: catch のかっこに変数を書くと、投げられた値を受け取れます。この課題環境の TypeScript は strict が有効なので、その変数も unknown 型になります。 -->

---

<!-- _class: summary -->
# まとめ

外部の通知は unknown で受け、文字列だと確かめてから文字列の操作を使います。

<!-- ノート: 外部の通知は unknown で受け、文字列だと確かめてから文字列の操作を使います。 -->
