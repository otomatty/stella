---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-string]
id: 7-2-4
title: 関数の結果を次の関数に渡す
takeaway: "最初の関数の戻り値を次の関数の引数に入れると、二つの処理を順につなげられます。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-4 関数の結果を次の関数に渡す

<!-- ノート: 町の図書室で、延長後の返却日を案内します。 -->

---

# 案内には延長後の日付を載せる

返却日が 10 日で、延長は 2 日です。日付を計算する処理と、確定した日付に案内の文言を付ける処理があります。

<!-- ノート: 案内に載せるのは延長したあとの日付です。日付を計算する処理を先に呼びます。 -->

---

# 覚えること

最初の関数の戻り値を次の関数の引数に入れると、二つの処理を順につなげられます。

<!-- ノート: 外側の関数を呼び出すには、その引数の値が先に必要です。かっこの内側にある extendDay を先に実行します。 -->

---

# 延長した日付を印字へ渡す

```ts
function dueSlip(
  dueDay: number,
  extendDay: (day: number) => number,
  stampDay: (day: number) => string,
): string {
  return stampDay(extendDay(dueDay)); // 日付を延ばしてから印字する
}
const plus2 = (day: number): number => day + 2;
const stamp = (day: number): string => `返却${day}日`;
console.log(dueSlip(10, plus2, stamp)); // => 返却12日
console.log(plus2(plus2(10))); // => 14
```

<!-- ノート: extendDay は 10 を受け取って 12 を返します。続く stampDay は 12 を受け取って「返却12日」を返します。 -->

---

# 内側の結果を外側の引数と照らし合わせる

| 順番 | 呼び出し | 戻り値 |
| --- | --- | --- |
| 1 | `extendDay(10)` | 12 |
| 2 | `stampDay(12)` | 返却12日 |

`extendDay` が返す `number` を、`stampDay` の `number` の引数に渡しています。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: コールバック関数 (function-type-declaration)](https://typescriptbook.jp/reference/functions/function-type-declaration)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 同じ延長処理を二度行う場合も、内側で得た日付を外側に渡します。例えば plus2(plus2(10)) は、内側で 12、外側で 14 になります。 -->

---

<!-- _class: summary -->
# まとめ

最初の関数の戻り値を次の関数の引数に入れると、二つの処理を順につなげられます。

<!-- ノート: 最初の関数の戻り値を次の関数の引数に入れると、二つの処理を順につなげられます。 -->
