---
sourceRefs: [SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-mdn-js-string-touppercase, SRC-mdn-js-logical-or-20261119, SRC-mdn-js-logical-and-20261119]
id: 3-2-2
title: null と undefined の両方を確かめる
takeaway: "null と undefined の場合を先に return すると、そのあとは値がある型として扱えます。"
introduces: []
requires: ["null","型の絞り込み","ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-2 null と undefined の両方を確かめる

<!-- ノート: 棚コードに、null と undefined の両方が含まれる例を扱います。文字列が入っている場合だけ、大文字の表示に整えます。 -->

---

# null を除くだけではコードを読めない

棚のコードには、未入力の undefined と、登録しないと決めた null が混ざっています。文字列が入っている場合だけ表示を整えます。

<!-- ノート: 未入力の記録には undefined が入っています。登録しないと決めた記録は null です。片方だけを確かめても、まだ文字列でない記録が残ります。 -->

---

# 覚えること

null と undefined の場合を先に return すると、そのあとは値がある型として扱えます。

<!-- ノート: null か undefined なら先に返すことで、両方をその先の処理から除けます。残るのは文字列なので、文字列用の操作を使えます。 -->

---

# 棚コードの二種類の不在を先に扱う

```ts
// 2種類の不在を受け取る
function shelfCodeNotice(shelfCode: string | null | undefined): string {
  // どちらの不在も、ここで返す
  if (shelfCode === null || shelfCode === undefined) {
    return "コードなし";
  }
  // 残りは文字列なので大文字にできる
  return shelfCode.toUpperCase();
}
// 不在と文字列の両方を確かめる
console.log(shelfCodeNotice(undefined), shelfCodeNotice("e-2"));
// => "コードなし" "E-2"
```

<!-- ノート: 最初の if は、null と undefined のどちらかに一致するかを調べます。undefined を渡すと、コードなしを返してそこで終わります。e-2はその先へ進み、大文字のE-2になります。 -->

---

# nullだけ除いて棚コードを読むと

```ts
// undefinedの可能性もある引数
function shelfCodeNotice(shelfCode: string | null | undefined): string {
  // nullだけを除いても不十分
  if (shelfCode === null) {
    return "コードなし";
  }
  // undefinedがまだ残っている
  return shelfCode.toUpperCase();
  // エラー: 'shelfCode' is possibly 'undefined'.
}
```

型に含まれる不在の候補をすべて確かめます。片方だけを取り除いても、もう片方に文字列の操作は使えません。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

<!-- ノート: この if で取り除いているのは null だけです。undefined は先へ進むため、toUpperCase を呼ぶところでエラーになります。最初の条件で、undefined かどうかも合わせて確かめます。 -->

---

<!-- _class: summary -->
# まとめ

null と undefined の場合を先に return すると、そのあとは値がある型として扱えます。

<!-- ノート: null と undefined の場合を先に return すると、そのあとは値がある型として扱えます。 -->

