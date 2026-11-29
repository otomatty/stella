---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-readonly-array]
id: 4-1-1
title: 書き換えない配列の型
takeaway: "受け取るだけの配列の引数には、readonly を付けた配列の型を書きます。"
introduces: ["読み取り専用の配列", "string[]"]
requires: ["readonly"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 書き換えない配列の型

<!-- ノート: 町の図書室で、新着の本の題名を並べた配列から案内文を作ります。 -->

---

# 新着の冊数を案内したい

新着の本は「海の図鑑」「山の図鑑」「星の図鑑」の 3 冊です。
案内文を作る関数には、題名を並べた配列を渡します。
冊数を読むだけの関数で、配列を書き換えてしまわないようにしたい場面です。

<!-- ノート: 新着は 3 冊です、という案内文を作ります。関数では配列の長さを読むだけなので、配列に値を足す必要はありません。 -->

---

# 覚えること

受け取るだけの配列の引数には、readonly を付けた配列の型を書きます。

<!-- ノート: 文字列を並べた配列の型は string[] です。01章の number[] と同じ形です。q02 でプロパティに付けた readonly を、今度は配列の型の前に書きます。これを読み取り専用の配列と呼びます。 -->

---

# 読み取り専用の配列を受け取る

```ts
// 題名の配列を受け取って、新着の案内文を返す関数
function arrivalText(titles: readonly string[]): string {
  // 配列の長さを案内文に埋め込んで返す
  return `新着は${titles.length}冊です`;
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 題名の配列を渡して、案内文を表示する
console.log(arrivalText(titles));
// => "新着は3冊です"
```

`titles` の型は `string[]` です。
ふつうの配列も、`readonly string[]` の引数に渡せます。

<!-- ノート: 関数の中の titles は、readonly string[] として扱われます。length は読み取れるので、3 冊という案内文を作れます。呼び出す側の titles の型は string[] のままです。 -->

---

# 関数の中で値を足そうとすると

先ほどの `arrivalText` の中に、値を足す行を入れてみます。

```ts
// 題名の配列を受け取って、新着の案内文を返す関数
function arrivalText(titles: readonly string[]): string {
  // 読み取り専用の配列に値を足そうとして、型のエラーを確かめる
  titles.push("月の図鑑");
  // エラー: Property 'push' does not exist on type 'readonly string[]'.
  // 配列の長さを案内文に埋め込んで返す
  return `新着は${titles.length}冊です`;
}
```

`push` は配列の最後に値を足すメソッドで、レッスン4-3 で使います。

参考資料は[サバイバルTypeScript: 配列の型注釈](https://typescriptbook.jp/reference/values-types-variables/array/type-annotation-of-array)と[サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーには、readonly string[] に push がないと書かれています。読み取り専用の配列を引数にすると、関数の中で値を足そうとする誤りを実行前に見つけられます。 -->

---

<!-- _class: summary -->
# まとめ

受け取るだけの配列の引数には、readonly を付けた配列の型を書きます。

<!-- ノート: 受け取るだけの配列の引数には、readonly を付けた配列の型を書きます。 -->
