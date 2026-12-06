---
sourceRefs: [SRC-mdn-js-nullish-coalescing-assignment-20261205, SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-callback-functions, SRC-mdn-api-console-log-20261205, SRC-mdn-js-comparison-20261119, SRC-mdn-js-let-20261205]
id: 8-3-5
title: 値が無いときだけ代入する
takeaway: "??= は左の値が undefined か null のときだけ、右の式を実行して代入します。"
introduces: [??=]
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-5 値が無いときだけ代入する

<!-- ノート: 町の図書室の端末で、開館案内が必要になったときに一度だけ作ります。 -->

---

# 表示が必要になったら案内を作る

まだ案内を作っていなければ、表示する時点で用意します。
一度用意したあとは、その案内を繰り返し使います。

<!-- ノート: 保存用の変数には、できあがった案内を入れます。初めは値が入っていません。 -->

---

# 覚えること

??= は左の値が undefined か null のときだけ、右の式を実行して代入します。

`notice ??= readNotice()` では、保存済みなら右の関数を呼びません。

<!-- ノート: この例で未作成を表すのは undefined です。右の関数の戻り値が文字列なので、代入のあとに notice を文字列として返せます。 -->

---

# 案内がまだ無いときだけ作る

```ts
function prepareNotice(readNotice: () => string): () => string {
  let notice: string | undefined;
  return () => {
    notice ??= readNotice(); // 値がなければ読み出す
    return notice;
  };
}
const show = prepareNotice(() => {
  console.log("作成");
  return "開館中";
});
console.log(show()); // => 作成、次の行に 開館中
console.log(show()); // => 開館中
```

<!-- ノート: 最初は notice が undefined なので、readNotice を実行して開館中を保存します。二度目はすでに文字列があるので、保存した文字列を返します。 -->

---

# 右の処理を実行する条件を確かめる

| 呼び出し | 呼ぶ前の `notice` | 右の関数 | 戻り値 |
| --- | --- | --- | --- |
| 1 回目の `show()` | `undefined` | 実行する | 開館中 |
| 2 回目の `show()` | 開館中 | 実行しない | 開館中 |

空文字列や数値の `0` も、`??=` では保存済みの値です。

参考資料は[MDN「Nullish coalescing assignment (??=)」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: 左に空文字列や 0 が入っていても、右の式は動きません。もし処理の結果が undefined や null になり得て、その結果も保存したい場合は、実行済みかを別の変数で記録します。 -->

---

<!-- _class: summary -->
# まとめ

??= は左の値が undefined か null のときだけ、右の式を実行して代入します。

<!-- ノート: ??= は左の値が undefined か null のときだけ、右の式を実行して代入します。 -->
