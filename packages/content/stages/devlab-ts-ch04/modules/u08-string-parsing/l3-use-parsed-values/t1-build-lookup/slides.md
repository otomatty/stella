---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-string-split-20261203, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 8-3-1
title: 分割した組から辞書を作る
takeaway: "分割した組の棚番号をキーにして、案内の表示名を辞書に書き足します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-1 分割した組から辞書を作る

<!-- ノート: 町の図書室で、棚番号から案内名を引けるようにします。 -->

---

# 案内板には棚番号と表示名が載る

館内の案内データ `A>絵本;B> 地図` には、二つの棚の案内があります。
検索では棚番号から表示名を取り出します。

<!-- ノート: この図書室のデータは、セミコロンで案内を並べ、山形の記号で棚番号と表示名を分けます。 -->

---

# 覚えること

分割した組の棚番号をキーにして、案内の表示名を辞書に書き足します。

`{ [shelf: string]: string }` は、文字列の棚番号をキーにして文字列を登録できる型です。

<!-- ノート: 空のオブジェクトを用意し、棚番号と表示名を一組ずつ読みます。 -->

---

# 読んだ組を棚番号で登録する

```ts
function shelfLabels(text: string): { [shelf: string]: string } {
  const labels: { [shelf: string]: string } = {};
  for (const pair of text.split(";")) {
    const [shelf, label] = pair.split(">");
    if (shelf !== undefined && shelf !== "" && label !== undefined) {
      // データから読んだ棚番号を [] の中で使う。
      labels[shelf] = label.trim();
    }
  }
  return labels;
}
const signs = "A>絵本;B> 地図";
const labels = shelfLabels(signs);
console.log(labels.B); // => 地図
```

<!-- ノート: 館内で用意した棚番号と表示名の組を登録します。表示名の前後に空白が付いていても、空白を除いて記録します。 -->

---

# キーと表示名の組を追う

| 読んだ組 | キー | 保存する値 |
| --- | --- | --- |
| `A>絵本` | `A` | 絵本 |
| `B> 地図` | `B` | 地図 |

この例では `>` のない組の表示名が `undefined` になるため、その組は登録しません。取り出す側でも、未登録の棚番号を調べるときは値の有無を確認します。

参考資料は[サバイバルTypeScript の インデックス型 (index-signature)](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)、[String.prototype.split()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)です。説明とコード例は教材用に作成しています。

<!-- ノート: A と B は別のキーなので、一つの辞書から両方の表示名を引けます。区切りがない行を扱う方法は、データの取り決めに合わせます。 -->

---

<!-- _class: summary -->
# まとめ

分割した組の棚番号をキーにして、案内の表示名を辞書に書き足します。

<!-- ノート: 分割した組の棚番号をキーにして、案内の表示名を辞書に書き足します。 -->
