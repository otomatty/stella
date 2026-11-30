---
sourceRefs: [SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-union, SRC-mdn-js-string-indexof-20261130, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-mdn-js-string-charat-20261130]
id: 3-2-1
title: 見つからないときは null を返す
takeaway: "戻り値の型に | null を加えると、結果が無い場合を null で返せます。"
introduces: []
requires: ["ユニオン型","null"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-1 見つからないときは null を返す

<!-- ノート: 棚の案内文から、図鑑という語の位置を探します。見つからない場合も、呼び出した側に分かる戻り値を用意します。 -->

---

# 図鑑の紹介がない案内文では何を返すか

棚の案内文の中で、図鑑の紹介が始まる位置を探します。紹介がない案内文でも、見つからなかったことを返す必要があります。

<!-- ノート: 図鑑の棚なら、先頭の位置は0です。小説の棚には図鑑という語がないため、位置を返せません。見つかった位置と、見つからない場合を分けて表す必要があります。 -->

---

# 覚えること

戻り値の型に | null を加えると、結果が無い場合を null で返せます。

<!-- ノート: 数値の結果を返す関数でも、結果がない場合には null を返せます。戻り値の型を、number と null を縦棒でつないだ形にします。 -->

---

# 案内文から「図鑑」の位置を探す

```ts
// 案内文で図鑑の紹介が始まる位置を探す
function atlasMention(guide: string): number | null {
  // 図鑑という語の位置を調べる
  const index = guide.indexOf("図鑑");
  // 見つからなければnullにする
  return index === -1 ? null : index;
}
// 紹介がある場合とない場合を表示する
console.log(atlasMention("図鑑の棚"), atlasMention("小説の棚"));
// => 0 null
```

<!-- ノート: indexOf で図鑑の位置を調べ、結果がマイナス1のときだけ null にします。図鑑の棚では先頭に見つかるので、0をそのまま返します。小説の棚では見つからないため、null が返ります。 -->

---

# 数値だけを返す型で不在も返すと

```ts
// 不在も返すのに、戻り値を数値だけにしている
function atlasMention(guide: string): number {
  // 図鑑という語の位置を調べる
  const index = guide.indexOf("図鑑");
  // nullを含む結果はnumberだけの型に合わない
  return index === -1 ? null : index;
  // エラー: Type 'null' is not assignable to type 'number'.
}
```

結果の値に `null` を使うなら、型にも `null` が必要です。呼び出し元は、数値を使う前に不在の場合を扱います。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: この関数は null も返しますが、戻り値の型には number しか書いていません。返す値と型が合わないため、エラーになります。戻り値の型に、縦棒と null を加えます。 -->

---

<!-- _class: summary -->
# まとめ

戻り値の型に | null を加えると、結果が無い場合を null で返せます。

<!-- ノート: 戻り値の型に縦棒と null を加えると、結果が無い場合を null で返せます。 -->
