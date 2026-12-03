---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-property-accessors, SRC-mdn-js-comparison-20261119, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-nullish-coalescing-20261203]
id: 8-1-2
title: 変数のキーで値を取り出す
takeaway: "角かっこに変数を書くと、その変数の値をキーにして値を取り出せます。"
introduces: []
requires: ["インデックスシグネチャ", "??"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-2 変数のキーで値を取り出す

<!-- ノート: 町の図書室で、利用者が指定した題名の在庫を案内します。 -->

---

# 調べたい題名は変数の中にある

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 調べたい題名を用意する
const title = "海の図鑑";
// title という名前のキーを探してしまう
console.log(stock.title);
// => undefined
```

<!-- ノート: ドットの後ろに title と書いても、変数の中の海の図鑑にはなりません。title という名前のキーを探すので、この在庫からは取り出せません。 -->

---

# 覚えること

角かっこに変数を書くと、その変数の値をキーにして値を取り出せます。

<!-- ノート: stock の後ろに角かっこを置き、その中に title を書きます。課題では noUncheckedIndexedAccess が有効なので、取り出した値の型は number と undefined のユニオン型です。ない題名も指定できるため、数値として使う前に補います。 -->

---

# 題名を使って在庫の案内文を作る

```ts
// 指定された題名の在庫を案内する関数
function stockMessage(stock: { [title: string]: number }, title: string): string {
  // キーがなければ 0 冊として扱う
  const count = stock[title] ?? 0;
  // 題名と冊数を案内文にして返す
  return `${title}の在庫は${count}冊です`;
}
// 先ほどの在庫で、登録済みの本の案内を表示する
console.log(stockMessage(stock, "海の図鑑"));
// => "海の図鑑の在庫は2冊です"
// 未登録の本の案内を表示する
console.log(stockMessage(stock, "川の音"));
// => "川の音の在庫は0冊です"
```

<!-- ノート: title が海の図鑑なら 2 を取り出します。川の音ならキーがないので undefined になり、二つの疑問符の右にある 0 を使います。stockMessage に先ほどの stock と海の図鑑を渡すと「海の図鑑の在庫は2冊です」、川の音を渡すと「川の音の在庫は0冊です」と返します。 -->

---

# 取り出した値をそのまま数値にはできない

次は `stockMessage` で、`?? 0` を書かなかった例です。

```ts
// 指定された題名の在庫を案内する関数
function stockMessage(stock: { [title: string]: number }, title: string): string {
  // undefined の可能性を残したまま number に入れようとする
  const count: number = stock[title];
  // エラー: Type 'number | undefined' is not assignable to type 'number'.
  // Type 'undefined' is not assignable to type 'number'.
  // 案内文を返す
  return `${title}の在庫は${count}冊です`;
}
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: number の変数に undefined は入れられません。先ほどのように二つの疑問符で 0 を補えば、count は必ず数値になります。もともと 0 冊なら、その 0 をそのまま使います。 -->

---

<!-- _class: summary -->
# まとめ

角かっこに変数を書くと、その変数の値をキーにして値を取り出せます。

<!-- ノート: 角かっこに変数を書くと、その変数の値をキーにして値を取り出せます。 -->
