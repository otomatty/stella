---
sourceRefs: [SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-union, SRC-mdn-js-logical-or, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-typescriptlang-handbook-basics-20261130, SRC-mdn-js-strict-equality]
id: 1-1-6
title: またはの右側で残った型を使う
takeaway: "|| の右側は左側が false のときだけ調べるため、左側の比較で残った型を使えます。"
introduces: []
requires: ["ユニオン型","リテラル型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-6 またはの右側で残った型を使う

<!-- ノート: 展示の候補になる本を、ページ数から選びます。未調査の本か、100ページ以下の本を対象にします。 -->

---

# 未調査か100ページ以下の本を選ぶ

展示の候補として、ページ数が未調査の本と、100ページ以下の本を選びます。2つの条件を続けて書きたい場面です。

<!-- ノート: 未調査という文字列が入る場合と、数値が入る場合があります。数値との大小を比べる前に、未調査の場合を扱う必要があります。 -->

---

# 覚えること

|| の右側は左側が false のときだけ調べるため、左側の比較で残った型を使えます。

<!-- ノート: 縦棒を二つ続けた記号は、またはを表します。左側が true なら、右側は調べません。右側を調べる時点では左側は false なので、その比較で残った型を使えます。 -->

---

# 未調査か100ページ以下かを調べる

```ts
// ページ数がまだ分からない場合も候補に含める
type PageCount = number | "未調査";
// 未調査か、100ページ以下かを順に調べる
const displayCandidate = (pages: PageCount): boolean => pages === "未調査" || pages <= 100;
// 右側を調べない場合と調べる場合を確かめる
console.log(displayCandidate("未調査"), displayCandidate(140));
// => true false
```

<!-- ノート: 未調査を渡すと左側が true になり、ページ数の比較は行いません。140を渡すと左側は false なので、100以下かを調べます。140は100より大きいため、結果は false になります。 -->

---

# 未調査を除く前にページ数を比べると

```ts
// 未調査という文字列を含むページ数
type PageCount = number | "未調査";
// 順序を逆にすると、最初の比較で文字列が残る
const displayCandidate = (pages: PageCount): boolean => pages <= 100 || pages === "未調査";
// エラー: Operator '<=' cannot be applied to types 'string | number' and 'number'.
```

型を確かめる比較を先に書きます。数値の比較を左へ移すと、その場所ではまだ文字列の候補が残っています。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: 最初に100以下かを比べると、pages には未調査という文字列も残っています。この状態では数値との大小を比較できません。未調査かどうかを調べる条件を、左側に戻します。 -->

---

<!-- _class: summary -->
# まとめ

|| の右側は左側が false のときだけ調べるため、左側の比較で残った型を使えます。

<!-- ノート: またはの右側は左側が false のときだけ調べるため、左側の比較で残った型を使えます。 -->

