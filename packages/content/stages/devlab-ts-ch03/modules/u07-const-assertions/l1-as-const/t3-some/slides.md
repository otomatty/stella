---
sourceRefs: [SRC-mdn-js-array-some, SRC-typescriptbook-values-types-variables-const-assertion, SRC-oida-typescript-array-includes, SRC-mdn-js-strict-equality]
id: 7-1-3
title: as const の配列に文字列があるかを調べる
takeaway: "some で各候補と入力を比べると、一つでも一致したときに true を返せます。"
introduces: ["some"]
requires: ["as const","リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-3 as const の配列に文字列があるかを調べる

<!-- ノート: 入力された棚の名前を、絵本と図鑑の候補と比べます。候補にある場合と、ない場合を真偽値で返します。 -->

---

# 入力された棚が候補にあるか確かめる

棚の入力欄には、候補以外の文字列も届きます。「絵本」「図鑑」のどちらかと一致しているかを調べたいところです。

<!-- ノート: 入力欄には、候補にない雑誌という文字列が届くこともあります。文字列を受け取るだけでは、使える棚の名前かどうかは分かりません。 -->

---

# 覚えること

some で各候補と入力を比べると、一つでも一致したときに true を返せます。

<!-- ノート: some は、渡した関数が一度でも true を返すと、結果も true になります。各候補と入力が等しいかを調べれば、一致する棚があるか分かります。 -->

---

# 入力した棚が一覧にあるか調べる

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 自由な文字列が棚の候補にあるか調べる
function isLibraryShelf(text: string): boolean {
  // 候補を一つずつ入力と比べる
  return SHELVES.some((shelf) => shelf === text);
}
// 一致する場合としない場合を表示する
console.log(isLibraryShelf("図鑑"), isLibraryShelf("雑誌"));
// => true false
```

<!-- ノート: isLibraryShelf は、some の中で shelf と text を比べます。図鑑は二つ目の候補と一致するので true です。雑誌はどちらにも一致せず、false になります。 -->

---

# 棚のincludesに自由入力を渡すと

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// includes に自由な文字列を渡そうとする
function includesLibraryShelf(text: string): boolean {
  return SHELVES.includes(text);
  // エラー: Argument of type 'string' is not assignable to parameter of type '"図鑑" | "絵本"'.
}
```

この配列の `includes` が受け取る型は `"絵本" | "図鑑"` です。

- [MDN: Array.prototype.some()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/some)
- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)

説明とコード例は教材用に作成しています。

<!-- ノート: この配列の includes は、絵本か図鑑の型の値だけを受け取ります。text は候補以外も含む string なので、そのまま渡すとエラーです。some に比較する関数を渡す形に直すと、自由な文字列も調べられます。 -->

---

<!-- _class: summary -->
# まとめ

some で各候補と入力を比べると、一つでも一致したときに true を返せます。

<!-- ノート: some で各候補と入力を比べると、一つでも一致したときに true を返せます。 -->
