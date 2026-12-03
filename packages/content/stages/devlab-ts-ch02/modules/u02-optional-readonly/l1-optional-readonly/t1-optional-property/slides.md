---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-tsconfig-strictnullchecks]
id: 2-1-1
title: 無くてもよいプロパティ
takeaway: "プロパティ名の後ろに ? を書くと、そのプロパティは無くてもよくなります。"
introduces: ["オプションプロパティ"]
requires: ["オブジェクトの型", "型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 無くてもよいプロパティ

<!-- ノート: 町の図書室で、本の題名と返した日を貸出の記録に残します。 -->

---

# 本を返すまでは日付がない

「海の図鑑」を貸し出した時点では、題名だけが分かっています。
返した日は、本が返ってきてから記録します。
日付がまだ無い記録を、どう型に表すでしょうか。

<!-- ノート: 貸し出した日には、返した日を書くことはできません。題名だけの記録も、返した日を持つ記録も、同じ貸出の記録として扱いたい場面です。 -->

---

# 覚えること

プロパティ名の後ろに ? を書くと、そのプロパティは無くてもよくなります。

<!-- ノート: 無くてもよいプロパティを、オプションプロパティと呼びます。returnedOn の後ろに疑問符を書き、その後ろにコロンと string を書きます。title には疑問符がないので、題名は必要です。 -->

---

# 返した日を省ける型を書く

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 返した日がまだ無い記録を用意する
const loan: Loan = { title: "海の図鑑" };
// 記録に無い返却日を取り出す
console.log(loan.returnedOn);
// => undefined
```

`{ title: "海の図鑑", returnedOn: "12月5日" }` も `Loan` として扱えます。

<!-- ノート: returnedOn を省いた記録から値を取り出すと undefined になります。返却後なら returnedOn に文字列の日付を入れた記録も作れます。Loan の returnedOn を取り出した値の型は string または undefined です。 -->

---

# 文字列としてそのまま返すと

先ほどの `Loan` を受け取り、戻り値の型を `string` と書きます。

```ts
// 貸出の記録から返した日を文字列として返す関数
function returnDateText(loan: Loan): string {
  // 返した日が無い可能性を残したまま返す
  return loan.returnedOn;
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

`loan.returnedOn` の型は `string | undefined` なので、常に文字列とは限りません。

参考資料は[サバイバルTypeScript: オブジェクトの型のオプションプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーには、string または undefined の値を string としては返せないと書かれています。プロパティを省けるようにすると、読む側でも値が無い場合を考える必要があります。 -->

---

<!-- _class: summary -->
# まとめ

プロパティ名の後ろに ? を書くと、そのプロパティは無くてもよくなります。

<!-- ノート: プロパティ名の後ろに ? を書くと、そのプロパティは無くてもよくなります。 -->
