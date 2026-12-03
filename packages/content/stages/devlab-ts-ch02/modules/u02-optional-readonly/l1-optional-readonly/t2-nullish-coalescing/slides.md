---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-mdn-js-comparison-20261119]
id: 2-1-2
title: 値が無いときの代わりを決める
takeaway: "?? の右には、左の値が無いときに使う値を書きます。"
introduces: ["??"]
requires: ["オプションプロパティ"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 値が無いときの代わりを決める

<!-- ノート: 町の図書室で、貸出の記録をもとに返却の状況を表示します。 -->

---

# 日付が無い記録も表示したい

本を返していれば、返した日を表示します。
まだ返していなければ、「貸出中」と表示したい場面です。
どちらの記録からも文字列を作るには、どう書くでしょうか。

<!-- ノート: 返した日がある記録では 12月5日、無い記録では貸出中と表示します。returnedOn をそのまま返すだけでは、文字列にならない場合がありました。 -->

---

# 覚えること

?? の右には、左の値が無いときに使う値を書きます。

<!-- ノート: 疑問符を二つ続けた記号の右に、代わりの値を書きます。この記録では、returnedOn が undefined のときだけ、右の貸出中という文字列を使います。返した日があれば、その値を使います。 -->

---

# 返した日か「貸出中」を返す

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 貸出の状況を文字列で返す関数
function returnDateText(loan: Loan): string {
  // 日付が無いときだけ、代わりの文字列を返す
  return loan.returnedOn ?? "貸出中";
}
```

`loan.returnedOn ?? "貸出中"` の型は `string` です。

<!-- ノート: 日付がある場合も無い場合も、式の値は文字列になります。戻り値の型が string の関数から、そのまま返せます。returnedOn だけを返したときの型のエラーは出ません。 -->

---

# 日付の有無で結果を確かめる

```ts
// 日付のある記録を渡して、返した日を表示する
console.log(returnDateText({ title: "海の図鑑", returnedOn: "12月5日" }));
// => "12月5日"
// 日付のない記録を渡して、代わりの文字列を表示する
console.log(returnDateText({ title: "海の図鑑" }));
// => "貸出中"
```

参考資料は[サバイバルTypeScript: オブジェクトの型のオプションプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)、[サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の呼び出しでは returnedOn が文字列なので、そのまま使います。二つ目では undefined なので、右の貸出中を使います。どちらの記録にも同じ関数を使えます。 -->

---

<!-- _class: summary -->
# まとめ

?? の右には、左の値が無いときに使う値を書きます。

<!-- ノート: ?? の右には、左の値が無いときに使う値を書きます。 -->
