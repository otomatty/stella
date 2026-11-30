---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-union, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-equality-20261119, SRC-mdn-js-logical-or-20261119]
id: 2-1-3
title: 文字列を候補に絞り込む
takeaway: "文字列を候補と比べると、一致した値を候補の型として返せます。"
introduces: []
requires: ["リテラル型","ユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-3 文字列を候補に絞り込む

<!-- ノート: 利用者が入力した棚の呼び名を読み取ります。候補に合う入力を受け取り、合わない入力とは分けて返します。 -->

---

# 自由入力の文字列が棚の候補か確かめる

棚を入力する欄には、利用者が自由に文字を入れられます。入力が棚の候補に合っているかを調べてから使います。

<!-- ノート: 入力欄には、図鑑も雑誌も書き込めます。受け取った文字列をそのまま返すと、登録されていない棚も案内に使ってしまいます。 -->

---

# 覚えること

文字列を候補と比べると、一致した値を候補の型として返せます。

<!-- ノート: 文字列を候補の値と比べると、一致した側では候補の型として扱えます。比較を、またはでつなげれば、複数の候補をまとめて確かめられます。 -->

---

# 棚にない入力には不在の値を返す

```ts
// 棚の候補を定義する
type Shelf = "絵本" | "図鑑" | "小説";
// 候補ならその値を、候補以外ならundefinedを返す
const readShelf = (text: string): Shelf | undefined =>
  text === "絵本" || text === "図鑑" || text === "小説" ? text : undefined;
// 候補にある入力と、ない入力を確かめる
console.log(readShelf("図鑑"), readShelf("雑誌"));
// => "図鑑" undefined
```

<!-- ノート: text を、絵本、図鑑、小説と順に比べています。図鑑は一致するので、その文字列を返します。雑誌はどれにも一致しないため、undefined を返します。 -->

---

# 入力を調べずに棚の候補として返すと

```ts
// 棚の候補を定義する
type Shelf = "絵本" | "図鑑" | "小説";
// 入力を調べずに候補の型として返そうとする
function readShelf(text: string): Shelf | undefined {
  // stringには棚以外の文字列も含まれる
  return text;
  // エラー: Type 'string' is not assignable to type 'Shelf | undefined'.
}
```

戻り値の型を書くだけでは、入力の内容は検査されません。`===` で実際の値を調べる処理が必要です。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: text は、まだ任意の文字列を含む string のままです。戻り値の型を書くだけでは、Shelf の候補には絞られません。候補と等しいかを調べ、一致した場合に text を返すように直します。 -->

---

<!-- _class: summary -->
# まとめ

文字列を候補と比べると、一致した値を候補の型として返せます。

<!-- ノート: 文字列を候補と比べると、一致した値を候補の型として返せます。 -->

