---
sourceRefs: [SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-json-parse-20261204, SRC-typescriptbook-statements-unknown, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-and-20261119]
id: 6-2-1
title: null と配列を除く
takeaway: "蔵書情報として扱う候補は、typeof が object で、null でも配列でもない値に絞ります。"
introduces: []
requires: [unknown, Array.isArray, JSON.parse, try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-1 null と配列を除く

<!-- ノート: 保存先から読んだ値のうち、蔵書情報の候補を見つけます。 -->

---

# 保存先からいろいろな形が届く

蔵書の保存先から、一冊の情報や、複数冊の一覧が届きます。何も記録されていないことを表す値も届きます。

<!-- ノート: 一冊分の情報を扱う入口で、どの形を次に渡せるかを考えます。 -->

---

# 覚えること

蔵書情報として扱う候補は、typeof が object で、null でも配列でもない値に絞ります。

<!-- ノート: typeof が object になる値には、null や配列も含まれます。残りを候補とするには、三つの条件を && でつなぎます。 -->

---

# 蔵書情報の候補を選ぶ

```ts
function isCatalogEntry(value: unknown): boolean {
  // 3 つとも成り立つ値を候補にする
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
const entry = { shelf: "M3" };
console.log(isCatalogEntry(entry)); // => true
console.log(isCatalogEntry([entry])); // => false
console.log(isCatalogEntry(null)); // => false
```

<!-- ノート: 棚の情報を持つオブジェクトは三つとも成り立ちます。一覧と null は別々の条件で候補から外れます。この段階では棚のプロパティまでは調べていません。 -->

---

# JSON を読む操作と形を確かめる操作を分ける

保存先の値が JSON 文字列なら、`JSON.parse(text)` の結果を `unknown` として受けます。

| JSON 文字列の内容 | 読み取った値 | 進む先 |
| --- | --- | --- |
| `{"shelf":"M3"}` | オブジェクト | 蔵書情報の候補 |
| `null` | `null` | 候補から外す |
| `{` | 例外 | `catch` |

参考資料は[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[MDN の「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[MDN の「JSON.parse()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[サバイバルTypeScriptの「unknown型」](https://typescriptbook.jp/reference/statements/unknown)です。説明とコード例は教材用に作成しています。

<!-- ノート: 読める JSON からも null は得られます。JSON の構文が崩れて読めないときは、第 5 単元と同じように catch へ進みます。 -->

---

<!-- _class: summary -->
# まとめ

蔵書情報として扱う候補は、typeof が object で、null でも配列でもない値に絞ります。

<!-- ノート: 蔵書情報として扱う候補は、typeof が object で、null でも配列でもない値に絞ります。 -->
