---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-object-shorthand-property-names]
id: 2-1-5
title: 変えるときは新しいオブジェクトを作る
takeaway: "値を変えたいときは、ほかの値を写した新しいオブジェクトを作ります。"
introduces: []
requires: ["readonly", "オブジェクトリテラル", "省略記法"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-5 変えるときは新しいオブジェクトを作る

<!-- ノート: 町の図書室で本が返ってきたので、返した日を入れた貸出の記録が必要です。 -->

---

# 貸し出したときの記録も残したい

受け取った記録に返した日を代入すると、その記録の内容が変わります。
貸し出したときの記録を残しながら、返却後の記録も使いたい場面です。

<!-- ノート: 元の記録には、まだ返した日がありません。そこへ代入すると、貸し出したときの状態は残りません。元の記録と返却後の記録を、両方持てるようにします。 -->

---

# 覚えること

値を変えたいときは、ほかの値を写した新しいオブジェクトを作ります。

<!-- ノート: 新しい記録の title には元の題名を写し、returnedOn には受け取った日付を入れます。元の記録のプロパティには代入しません。 -->

---

# 題名を写して返した日を入れる

```ts
// 題名だけを読み取り専用にした貸出の型を定義する
type Loan = { readonly title: string; returnedOn?: string };
// 元の記録と日付を受け取り、新しい記録を返す関数
function markReturned(loan: Loan, returnedOn: string): Loan {
  // 題名を写し、日付を入れた新しいオブジェクトを返す
  return { title: loan.title, returnedOn };
}
```

<!-- ノート: title は元の記録から一つずつ写します。returnedOn はプロパティ名と引数名が同じなので、省略記法で書いています。readonly の title も、新しいオブジェクトを作るときには値を入れられます。 -->

---

# 元の記録と新しい記録を確かめる

```ts
// 返した日がまだ無い元の記録を用意する
const loan: Loan = { title: "海の図鑑" };
// 返した日を入れた新しい記録を受け取る
const returnedLoan = markReturned(loan, "12月5日");
// 元の記録の返却日を表示する
console.log(loan.returnedOn);
// => undefined
// 新しい記録の返却日を表示する
console.log(returnedLoan.returnedOn);
// => "12月5日"
```

参考資料は[サバイバルTypeScript: オブジェクトの型のreadonlyプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/readonly-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: 元の loan の返却日は undefined のままです。returnedLoan だけに 12月5日が入っています。元の記録が変わらないのは、関数が元の記録に代入せず、新しいオブジェクトを作っているためです。 -->

---

<!-- _class: summary -->
# まとめ

値を変えたいときは、ほかの値を写した新しいオブジェクトを作ります。

<!-- ノート: 値を変えたいときは、ほかの値を写した新しいオブジェクトを作ります。 -->
