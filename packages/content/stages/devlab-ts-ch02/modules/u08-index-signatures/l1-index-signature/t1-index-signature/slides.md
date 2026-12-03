---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-excess-property-checking, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-typescript-handbook-index-signatures-20261203, SRC-typescript-deep-dive-index-signature-name-20261203]
id: 8-1-1
title: キーを決めずに値を持つ型
takeaway: "インデックスシグネチャは、キーの名前を決めずに、キーと値の型だけを書きます。"
introduces: ["インデックスシグネチャ"]
requires: ["オブジェクトの型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-1 キーを決めずに値を持つ型

<!-- ノート: 町の図書室で、題名ごとの在庫数を一つのオブジェクトに記録します。 -->

---

# 本が増えると型も書き直すのか

```ts
// 二つの題名だけを型に書き、三つ目を足すとエラーになる
const fixed: { 海の図鑑: number; 星の地図: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 1 };
// エラー: Object literal may only specify known properties, and '森の手紙' does not exist in type '{ 海の図鑑: number; 星の地図: number; }'.
```

扱う本は増えたり減ったりするので、題名を型に書ききれません。

<!-- ノート: これまでの型では、プロパティ名を前もって全部書きます。森の手紙を足すと、型にその名前がないというエラーになります。題名が増えるたびに型も変えるのでしょうか。 -->

---

# 覚えること

インデックスシグネチャは、キーの名前を決めずに、キーと値の型だけを書きます。

<!-- ノート: プロパティ名をここではキーと呼びます。角かっこの中にキーの名前と型、その後ろに値の型を書く形がインデックスシグネチャです。title はキーが題名を表すと伝えるための名前で、好きに付けられます。 -->

---

# キーは文字列、値は数値にする

```ts
// 題名をキー、在庫の冊数を値に持つ
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 題名ごとの在庫数を表示する
console.log(stock);
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 }
```

<!-- ノート: string はキーの型、number は値の型です。特定の題名を型に並べていないので、キーがいくつあってもこの型で表せます。型の中の title という名前に、実際の題名を代入しているわけではありません。 -->

---

# 値の型はそろえる

```ts
// 冊数に文字列を入れて、型のエラーを確かめる
const wrongValue: { [title: string]: number } = { 海の図鑑: "2冊" };
// エラー: Type 'string' is not assignable to type 'number'.
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: キーの名前は自由でも、値には数値が必要です。文字列の 2冊 は number に入れられないので、TypeScript が知らせます。数値の 2 ならこの型に合います。 -->

---

<!-- _class: summary -->
# まとめ

インデックスシグネチャは、キーの名前を決めずに、キーと値の型だけを書きます。

<!-- ノート: インデックスシグネチャは、キーの名前を決めずに、キーと値の型だけを書きます。 -->
