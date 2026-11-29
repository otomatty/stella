---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-readonly-property]
id: 2-1-4
title: 書き換えられないプロパティ
takeaway: "readonly を付けたプロパティには、あとから代入できません。"
introduces: ["readonly"]
requires: ["オブジェクトの型", "型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-4 書き換えられないプロパティ

<!-- ノート: 町の図書室の貸出の記録では、題名をあとから別の本に書き換えては困ります。 -->

---

# 貸した本の題名を変えたくない

「海の図鑑」を貸し出した記録があります。
返した日を追記することはあっても、本の題名は同じままにします。
誤って題名に代入したら、実行前に気づきたい場面です。

<!-- ノート: 返した日はあとから分かるので追記します。一方、題名が山の図鑑に変わると、何を貸した記録なのかが変わってしまいます。 -->

---

# 覚えること

readonly を付けたプロパティには、あとから代入できません。

<!-- ノート: プロパティ名の前に readonly を書くと、そのプロパティは読み取り専用になります。ここでは title の前に付けます。TypeScript が型を確かめるときに、title への代入をエラーにします。 -->

---

# 題名を読み取り専用にする

```ts
// 題名だけを読み取り専用にした貸出の型を定義する
type Loan = { readonly title: string; returnedOn?: string };
// 作るときに題名を入れる
const loan: Loan = { title: "海の図鑑" };
// 読み取り専用ではない返却日に代入する
loan.returnedOn = "12月5日";
// 追記した日付を表示する
console.log(loan.returnedOn);
// => "12月5日"
```

<!-- ノート: オブジェクトを作るときには、readonly の title にも値を入れられます。returnedOn には readonly がないため、あとから代入できます。読み取り専用になるのは、印を付けたプロパティだけです。 -->

---

# 題名に代入すると

先ほどの `loan` の題名を、別の本に変えようとします。

```ts
// 読み取り専用の題名に代入して、型のエラーを確かめる
loan.title = "山の図鑑";
// エラー: Cannot assign to 'title' because it is a read-only property.
```

参考資料は[サバイバルTypeScript: オブジェクトの型のreadonlyプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/readonly-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーには、title は読み取り専用なので代入できないと書かれています。readonly は型の検査で代入を見つける仕組みです。実行時に書き換えを止める仕組みではありません。 -->

---

<!-- _class: summary -->
# まとめ

readonly を付けたプロパティには、あとから代入できません。

<!-- ノート: readonly を付けたプロパティには、あとから代入できません。 -->
