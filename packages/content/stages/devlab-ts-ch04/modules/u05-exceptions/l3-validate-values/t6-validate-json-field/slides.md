---
sourceRefs: [SRC-mdn-js-json-parse-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-logical-and-20261119, SRC-typescriptbook-statements-exception, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-in-operator-20261204, SRC-mdn-js-try-catch-20261204, SRC-typescriptlang-release-notes-4-9-20261204, SRC-mdn-js-typeof]
id: 5-3-6
title: JSON から読んだプロパティの型も確かめる
takeaway: "JSON の値を unknown で受け、オブジェクトか、キーがあるか、値が数値かを順に確かめます。"
introduces: []
requires: [JSON.parse, unknown, in 演算子, try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-6 JSON から読んだプロパティの型も確かめる

<!-- ノート: 蔵書情報の JSON から貸出日数を取り出し、数値として使います。 -->

---

# JSON を読んだあとに値を確かめる

蔵書情報には、貸出日数が文字列で記録されていることがあります。
返却の計算には、数値として記録された日数を使います。

<!-- ノート: 数字を引用符で囲んだ JSON も読めます。その場合、読み取った値は文字列です。 -->

---

# 覚えること

JSON の値を unknown で受け、オブジェクトか、キーがあるか、値が数値かを順に確かめます。

<!-- ノート: 左から順に調べます。キーを確認したあとで値の typeof を調べ、number になった側でだけ数値を返します。 -->

---

# 確認をすべて通ったときだけ日数を返す

```ts
function readDays(text: string): number {
  try {
    const entry: unknown = JSON.parse(text);
    if (typeof entry === "object" && entry !== null && "loanDays" in entry &&
        typeof entry.loanDays === "number") {
      return entry.loanDays;
    }
  } catch {
    throw new Error("日数不明"); // JSON を読めない
  }
  throw new Error("日数不明"); // 読めても条件を満たさない
}
const text = "{\"loanDays\":7}";
console.log(readDays(text)); // => 7
```

<!-- ノート: JSON.parse の結果を unknown で受けます。前の確認が false なら、&& の右側の確認には進みません。 -->

---

# 読めない入力と条件に合わない入力を追う

| 入力の文字列 | 到達した処理 | 結果 |
| --- | --- | --- |
| `{"loanDays":7}` | 数値を返す | `7` |
| `{"loanDays":"7"}` | 最後の `throw` | 日数不明 |
| `{}` | 最後の `throw` | 日数不明 |
| `{` | `catch` 内の `throw` | 日数不明 |

参考資料は[MDN: JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[サバイバルTypeScript: unknown型](https://typescriptbook.jp/reference/statements/unknown)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing)です。説明とコード例は教材用に作成しています。

<!-- ノート: 数値の 7 の場合だけ値を返します。JSON の形が崩れた場合は読み取りの行から catch に進み、同じメッセージで失敗を伝えます。 -->

---

<!-- _class: summary -->
# まとめ

JSON の値を unknown で受け、オブジェクトか、キーがあるか、値が数値かを順に確かめます。

<!-- ノート: JSON の値を unknown で受け、オブジェクトか、キーがあるか、値が数値かを順に確かめます。 -->
