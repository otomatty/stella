---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-mdn-js-string-touppercase-20261130, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-optional-chaining-20261130, SRC-typescriptbook-values-types-variables-string]
id: 3-1-3
title: 値があるときだけメソッドを呼ぶ
takeaway: "値の後ろに ?. を置くと、その値があるときだけメソッドを呼べます。"
introduces: []
requires: ["?.","オプショナルチェーン","null"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 値があるときだけメソッドを呼ぶ

<!-- ノート: 棚の管理コードを、大文字で印刷します。コードがない棚には、未登録という案内を出します。 -->

---

# コードが未登録でも棚の案内を印刷する

棚の管理コードを大文字で印刷します。まだコードを決めていない棚も、印刷を止めずに案内を出したい場面です。

<!-- ノート: 登録済みのコードなら、大文字にするメソッドを呼べます。コードが null の棚にも同じ呼び出しをすると、文字列として扱えません。 -->

---

# 覚えること

値の後ろに ?. を置くと、その値があるときだけメソッドを呼べます。

<!-- ノート: 値の直後に疑問符とドットを置き、その後ろにメソッドの呼び出しを書きます。値が null や undefined のときは呼び出さず、undefined になります。 -->

---

# 棚コードを大文字にし、不在なら補う

```ts
// コードのない棚も受け取る
function printedShelfCode(shelfCode: string | null): string {
  // コードがあるときだけ大文字にする
  return shelfCode?.toUpperCase() ?? "未登録";
}
// 登録済みと未登録を確かめる
console.log(printedShelfCode("e-2"), printedShelfCode(null));
// => "E-2" "未登録"
```

<!-- ノート: e-2を渡すと、toUpperCase が大文字のE-2にして返します。null を渡すと、このメソッドは呼ばれません。その結果の undefined を、未登録という文字列で補っています。 -->

---

# 棚コードがnullでも大文字にすると

```ts
// コードがない可能性を型に書く
function printedShelfCode(shelfCode: string | null): string {
  // nullの可能性を残して呼び出すとエラー
  return shelfCode.toUpperCase();
  // エラー: 'shelfCode' is possibly 'null'.
}
```

ここでは文字列の値があるかを確かめます。`toUpperCase()` の呼び出しより前に `?.` を置きます。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)
- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)

<!-- ノート: shelfCode が null かもしれないまま、toUpperCase を呼んでいます。shelfCode の直後に疑問符とドットを置き、値があるときだけ呼びます。値がないときの案内は、疑問符を二つ続けた記号で補います。 -->

---

<!-- _class: summary -->
# まとめ

値の後ろに ?. を置くと、その値があるときだけメソッドを呼べます。

<!-- ノート: 値の後ろに疑問符とドットを置くと、その値があるときだけメソッドを呼べます。 -->

