---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-comparison-20261119]
id: 4-1-3
title: 番号で要素を取り出す
takeaway: "番号で取り出した値は、その位置に要素が無いと undefined になります。"
introduces: []
requires: ["要素", "??"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 番号で要素を取り出す

<!-- ノート: 町の図書室で、新着の本の先頭の 1 冊を案内します。 -->

---

# 先頭の本だけを案内したい

新着の本の配列から、先頭の 1 冊の題名を取り出したい場面です。
新着の本がなく、空の配列が渡される日もあります。

<!-- ノート: 3 冊ある日は、海の図鑑を案内します。新着の本がない日には、題名の代わりになる案内文が必要です。 -->

---

# 覚えること

番号で取り出した値は、その位置に要素が無いと undefined になります。

<!-- ノート: titles[0] のように角かっこに番号を書くと、要素を取り出せます。番号は 0 から始まり、3 冊なら最後の番号は 2 です。titles[0]、titles[1]、titles[2] に題名があり、titles[3] は undefined です。番号の位置に要素が無いこともあるので、取り出した値の型は string と undefined のユニオン型になります。 -->

---

# 先頭が無いときの案内も決める

```ts
// 先頭の題名か、新着がないときの案内文を返す関数
function firstTitle(titles: readonly string[]): string {
  // 先頭の要素が無いときは、代わりの案内文を返す
  return titles[0] ?? "新着はありません";
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 3 冊の配列を渡して、先頭の題名を表示する
console.log(firstTitle(titles));
// => "海の図鑑"
// 空の配列を渡して、代わりの案内文を表示する
console.log(firstTitle([]));
// => "新着はありません"
```

<!-- ノート: titles[0] の型は string | undefined です。空の配列には先頭の要素がないので、取り出した値は undefined になります。q02 で使った ?? の右に代わりの値を書くと、どちらの場合も文字列を返せます。 -->

---

# 代わりの値を書かずに返すと

先ほどの `firstTitle` から、`??` と代わりの値を外してみます。

```ts
// 先頭の題名を文字列として返そうとする関数
function firstTitle(titles: readonly string[]): string {
  // undefined の可能性がある値を返して、型のエラーを確かめる
  return titles[0];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

参考資料は[サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーには、string | undefined の値を string として返せないと書かれています。戻り値の型を string と決めたので、要素が無い場合にも文字列を返す必要があります。 -->

---

<!-- _class: summary -->
# まとめ

番号で取り出した値は、その位置に要素が無いと undefined になります。

<!-- ノート: 番号で取り出した値は、その位置に要素が無いと undefined になります。 -->
