---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-string]
id: 3-1-3
title: 省略したときだけ表示を変える
takeaway: "引数が `undefined` なら未定の案内を返し、窓口名があるときは返却先を案内します。"
introduces: []
requires: [オプション引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 省略したときだけ表示を変える

<!-- ノート: 町の図書室で、貸し出した本の返却先を案内します。 -->

---

# 返却窓口の決まり方で案内が変わる

窓口が北なら「北窓口へ返却」と出します。
返却先が決まっていないときは「返却場所未定」と出します。

<!-- ノート: 窓口が決まっていないときに案内する文は、それだけで一つの表示になります。 -->

---

# 覚えること

引数が `undefined` なら未定の案内を返し、窓口名があるときは返却先を案内します。

<!-- ノート: 省略時の案内は最初の `return` で返します。窓口名を使う処理はその下に置きます。 -->

---

# 窓口名があるかを先に確かめる

```ts
function returnGuide(returnDesk?: string): string {
  if (returnDesk === undefined) {
    return "返却場所未定"; // 先に未定の案内を返す
  }
  return `${returnDesk}窓口へ返却`;
}
console.log(returnGuide()); // => 返却場所未定
console.log(returnGuide("北")); // => 北窓口へ返却
```

<!-- ノート: 省略したときは最初の return で終わります。窓口名を渡したときは if の外へ進みます。 -->

---

# 通る return を確かめる

| 呼び出し | `returnDesk === undefined` | 戻り値 |
| --- | --- | --- |
| `returnGuide()` | `true` | 返却場所未定 |
| `returnGuide("北")` | `false` | 北窓口へ返却 |

最後の `return` に進んだとき、`returnDesk` の型は `string` に絞られます。

参考資料は[サバイバルTypeScriptの「オプション引数」](https://typescriptbook.jp/reference/functions/optional-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 窓口名を含む案内は、窓口が決まっていると分かったところで作ります。 -->

---

<!-- _class: summary -->
# まとめ

引数が `undefined` なら未定の案内を返し、窓口名があるときは返却先を案内します。

<!-- ノート: 引数が `undefined` なら未定の案内を返し、窓口名があるときは返却先を案内します。 -->
