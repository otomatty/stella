---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-tuple]
id: 6-1-3
title: 引数の位置で配列を取り出す
takeaway: "引数の位置に角かっこと変数を書くと、受け取ったタプルの要素をそのまま使えます。"
introduces: []
requires: ["タプル", "分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-3 引数の位置で配列を取り出す

<!-- ノート: 町の図書室の案内文を作る関数では、受け取った組をすぐに題名と貸出回数に分けています。 -->

---

# 受け取った直後に分けている

```ts
// 題名と貸出回数の組から、案内文を返す関数
function describeEntry(entry: [string, number]): string {
  // 受け取った組をすぐに二つに分ける
  const [title, loans] = entry;
  // 題名と貸出回数を案内文にして返す
  return `${title}は${loans}回貸し出されました`;
}
// 組を渡して、案内文を表示する
console.log(describeEntry(["海の図鑑", 12]));
// => "海の図鑑は12回貸し出されました"
```

関数の中で使うのは、分けたあとの `title` と `loans` です。

<!-- ノート: entry は分割代入の行だけで使っています。オブジェクトを引数の位置で分けたときと同じように、受け取る場所で二つの値を取り出せないでしょうか。 -->

---

# 覚えること

引数の位置に角かっこと変数を書くと、受け取ったタプルの要素をそのまま使えます。

<!-- ノート: 引数の丸かっこの中に、角かっこで囲んだ title と loans を書きます。角かっこの後ろのコロンに続けて、受け取る組全体の型を書きます。 -->

---

# 引数の位置で二つに分ける

```ts
// 題名と貸出回数を、引数の位置で取り出す関数
function describeEntry([title, loans]: [string, number]): string {
  // 取り出した値をそのまま案内文にして返す
  return `${title}は${loans}回貸し出されました`;
}
// 呼び出す側は同じ組を渡す
console.log(describeEntry(["海の図鑑", 12]));
// => "海の図鑑は12回貸し出されました"
```

<!-- ノート: title は string、loans は number です。関数の中の分割代入の行は不要になります。呼び出す側は、変わらず一つのタプルを渡します。 -->

---

# 要素が足りない組は渡せない

先ほどの `describeEntry` に、題名だけの組を渡します。

```ts
// 貸出回数のない組を渡して、型のエラーを確かめる
describeEntry(["海の図鑑"]);
// エラー: Argument of type '[string]' is not assignable to parameter of type '[string, number]'.
// Source has 1 element(s) but target requires 2.
```

参考資料は[サバイバルTypeScript: 分割代入引数](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーの詳細には、要素が一つしかないのに二つ必要だと書かれています。引数の位置で分ける場合も、受け取るタプルの型に合う値が必要です。 -->

---

<!-- _class: summary -->
# まとめ

引数の位置に角かっこと変数を書くと、受け取ったタプルの要素をそのまま使えます。

<!-- ノート: 引数の位置に角かっこと変数を書くと、受け取ったタプルの要素をそのまま使えます。 -->
