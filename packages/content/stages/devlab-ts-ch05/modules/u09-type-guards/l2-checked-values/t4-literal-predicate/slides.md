---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-or-20261119, SRC-typescriptlang-release-notes-5-5-20261205]
id: 9-2-4
title: 許可した文字列の型に絞る
takeaway: "候補と厳密に比べる型述語で、文字列を許可した値のユニオン型に絞れます。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-2-4 許可した文字列の型に絞る

<!-- ノート: 町の図書室で、棚の区分を端末に入力して案内を選びます。 -->

---

# 端末には未登録の区分も入力できる

案内を用意している区分は「閲覧」と「貸出」です。
端末には「展示」など、ほかの区分も入力できます。

<!-- ノート: 案内を作る処理は、登録した二つの区分だけを受け取ります。その処理に渡す前に、端末の入力を確認します。 -->

---

# 覚えること

候補と厳密に比べる型述語で、文字列を許可した値のユニオン型に絞れます。

<!-- ノート: 候補と厳密に比べる型述語で、文字列を許可した値のユニオン型に絞れます。 -->

---

# 候補を一つずつ比べてから案内する

```ts
type ShelfUse = "閲覧" | "貸出";
function isShelfUse(input: string): input is ShelfUse {
  return input === "閲覧" || input === "貸出"; // 許可した値を照合する
}
function shelfGuide(use: ShelfUse): string {
  return use === "閲覧" ? "館内のみ" : "貸出可";
}
function useGuide(input: string): string {
  return isShelfUse(input) ? shelfGuide(input) : "区分を確認";
}
console.log(useGuide("閲覧")); // => 館内のみ
console.log(useGuide("貸出")); // => 貸出可
console.log(useGuide("展示")); // => 区分を確認
```

<!-- ノート: 文字列の値そのものを型に書いたものがリテラル型です。ここでは「閲覧」と「貸出」のどちらかに一致したときだけ、input をその二つのユニオン型として棚の案内に渡せます。 -->

---

# どの区分が棚の案内へ渡るかを追う

| 呼び出し | 棚の案内へ渡す値 | 結果 |
| --- | --- | --- |
| `useGuide("閲覧")` | `"閲覧"` | 館内のみ |
| `useGuide("貸出")` | `"貸出"` | 貸出可 |
| `useGuide("展示")` | 渡さない | 区分を確認 |

参考資料は[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型述語に並べた二つの値が、実際の条件でもすべて通るようにします。「展示」はどちらにも一致しないので、区分を確認と案内します。 -->

---

<!-- _class: summary -->
# まとめ

候補と厳密に比べる型述語で、文字列を許可した値のユニオン型に絞れます。

<!-- ノート: 候補と厳密に比べる型述語で、文字列を許可した値のユニオン型に絞れます。 -->
