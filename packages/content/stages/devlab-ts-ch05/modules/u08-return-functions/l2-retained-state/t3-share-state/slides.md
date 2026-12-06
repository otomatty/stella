---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-subtraction-assignment-20261204, SRC-typescriptbook-functions-arrow-functions, SRC-mdn-js-return-20261119, SRC-mdn-api-console-log-20261205]
id: 8-2-3
title: 複数の関数から同じ状態を使う
takeaway: "同じ外側の変数を使う関数をまとめて返すと、一方の更新をもう一方から読めます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-3 複数の関数から同じ状態を使う

<!-- ノート: 町の図書室で、返却の記録と未返却数の確認を別の操作にします。 -->

---

# 記録と確認で同じ貸出を扱う

貸出中の資料は 4 点です。
返却を一つ記録したあと、別の画面で未返却数を確認します。

<!-- ノート: 記録する処理と件数を見る処理を分けても、どちらも同じ貸出の残り件数を扱います。 -->

---

# 覚えること

同じ外側の変数を使う関数をまとめて返すと、一方の更新をもう一方から読めます。

戻り値のオブジェクトの型には、それぞれのプロパティに入る関数の型を書きます。

<!-- ノート: 記録する関数は件数を更新するので、戻り値の型は void です。確認する関数は同じ件数を数値で返します。 -->

---

# 返却の記録と件数の確認を返す

```ts
type ReturnDesk = { markReturned: () => void; pendingCount: () => number };
function openReturns(): ReturnDesk {
  let pending = 4;
  return {
    markReturned: () => {
      pending -= 1; // 返却を一つ記録
    },
    pendingCount: () => pending,
  };
}
const desk = openReturns();
console.log(desk.pendingCount()); // => 4
desk.markReturned();
console.log(desk.pendingCount()); // => 3
```

<!-- ノート: この例は、貸出中の資料が一つ実際に返ったときだけ markReturned を呼びます。両方の関数が同じ pending を使うので、次に確認すると 3 が返ります。 -->

---

# 二つの操作で同じ変数を使う

| 呼び出し | `pending` への操作 | 操作後の値 |
| --- | --- | --- |
| `desk.pendingCount()` | 値を読む | 4 |
| `desk.markReturned()` | 1 を引く | 3 |
| `desk.pendingCount()` | 値を読む | 3 |

参考資料は[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)、[サバイバルTypeScript「関数の型宣言」](https://typescriptbook.jp/reference/functions/function-type-declaration)です。説明とコード例は教材用に作成しています。

<!-- ノート: 一回の openReturns で作られた二つの関数は一つの変数を共有します。別に openReturns を呼ぶと、その窓口用の変数を新しく作ります。 -->

---

<!-- _class: summary -->
# まとめ

同じ外側の変数を使う関数をまとめて返すと、一方の更新をもう一方から読めます。

<!-- ノート: 同じ外側の変数を使う関数をまとめて返すと、一方の更新をもう一方から読めます。 -->
