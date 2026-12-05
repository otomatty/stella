---
sourceRefs: [SRC-mdn-js-array-slice-20261203, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-functions-rest-parameters, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-comparison-20261119]
id: 10-2-5
title: 切り出す件数を範囲に収める
takeaway: "点検する件数を 0 以上かつ記録数以下に収めてから、slice で先頭から切り出します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-5 切り出す件数を範囲に収める

<!-- ノート: 閲覧席をいくつ点検するか、受付端末で指定します。 -->

---

# 指定件数が記録の数と合わない

閲覧席の記録は 3 件あります。
点検の指定がマイナスや 3 件より多いときも、扱う件数を決める必要があります。

<!-- ノート: 負の指定では点検をせず、多すぎる指定では手元にある席をすべて点検することにします。 -->

---

# 覚えること

点検する件数を 0 以上かつ記録数以下に収めてから、slice で先頭から切り出します。

<!-- ノート: 下限を 0、上限を記録の長さにします。範囲内の件数はそのまま使います。 -->

---

# 下限と上限を通して件数を決める

```ts
function desksToCheck(
  deskLogs: readonly string[],
  requested: number,
): string[] {
  const nonNegative = Math.max(0, requested); // 下限を 0 にする
  const count = Math.min(nonNegative, deskLogs.length); // 上限を長さにする
  return deskLogs.slice(0, count);
}
const desks = ["窓側", "中央", "奥"];
console.log(desksToCheck(desks, -1)); // => []
console.log(desksToCheck(desks, 2)); // => ["窓側", "中央"]
console.log(desksToCheck(desks, 6)); // => ["窓側", "中央", "奥"]
```

<!-- ノート: Math.max は大きい方を、Math.min は小さい方を選びます。負の指定は最初に 0 となり、6 件の指定は次の行で 3 になります。 -->

---

# 負の指定は 0 件になる

| 呼び出し | 切り出す件数 | 戻り値 |
| --- | --- | --- |
| `desksToCheck(desks, -1)` | 0 | `[]` |
| `desksToCheck(desks, 2)` | 2 | `["窓側", "中央"]` |
| `desksToCheck(desks, 6)` | 3 | `["窓側", "中央", "奥"]` |

`slice(0, -1)` の終わりは末尾から数える位置なので、負の件数は先に 0 にします。

参考資料は[MDN の slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)、[サバイバルTypeScriptの配列操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 入力の席が空なら上限も 0 です。上限と下限を引数で受け取る関数に広げる場合は、下限が上限を超えていれば範囲を作れないので、最初に例外を投げます。 -->

---

<!-- _class: summary -->
# まとめ

点検する件数を 0 以上かつ記録数以下に収めてから、slice で先頭から切り出します。

<!-- ノート: 点検する件数を 0 以上かつ記録数以下に収めてから、slice で先頭から切り出します。 -->
