---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-statements-if-else, SRC-typescriptlang-handbook-everyday-types-20261130]
id: 2-1-2
title: 候補の中から返す
takeaway: "戻り値に候補の型を書くと、各分岐で返す値もその候補に限られます。"
introduces: []
requires: ["リテラル型","ユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 候補の中から返す

<!-- ノート: 受付で受け取った本の案内先を決めます。図鑑かどうかに応じて、図鑑か小説の棚を返します。 -->

---

# 案内先も登録された棚にそろえる

受付で受け取った本を、図鑑か小説の棚へ案内します。案内先を返す関数にも、登録済みの棚だけを返してほしい場面です。

<!-- ノート: 案内先を返す関数が資料と返しても、その名前の棚は登録されていません。戻り値にも、登録済みの呼び名を使う決まりが必要です。 -->

---

# 覚えること

戻り値に候補の型を書くと、各分岐で返す値もその候補に限られます。

<!-- ノート: 引数に使った候補の型は、戻り値にも書けます。どの分岐でも、その型に含まれる値を返します。候補が三つあっても、一つの関数ですべてを使う必要はありません。 -->

---

# 図鑑か小説の棚へ振り分ける

```ts
// 案内先として使える棚の型
type Shelf = "絵本" | "図鑑" | "小説";
// 条件に応じて候補の棚を返す
const destinationShelf = (illustrated: boolean): Shelf => illustrated ? "図鑑" : "小説";
// 図鑑の案内先を表示する
console.log(destinationShelf(true));
// => "図鑑"
```

<!-- ノート: 戻り値に Shelf を指定し、条件演算子で図鑑か小説を選びます。どちらの文字列も Shelf の候補なので返せます。今回は true を渡しているため、図鑑と表示されます。 -->

---

# 案内先に「資料」は返せない

```ts
// 案内先を候補に限る
type Shelf = "絵本" | "図鑑" | "小説";
// 戻り値もShelfとして検査される
function destinationShelf(): Shelf {
  // 候補にない棚は返せない
  return "資料";
  // エラー: Type '"資料"' is not assignable to type 'Shelf'.
}
```

返す文字列を `Shelf` の候補にそろえます。呼び出す側は、戻り値も決まった候補だと分かった上で使えます。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

<!-- ノート: return の後ろに書いた資料は、Shelf の候補にありません。戻り値の型に合わないため、ここで型のエラーになります。案内先を図鑑や小説など、候補にある棚に直します。 -->

---

<!-- _class: summary -->
# まとめ

戻り値に候補の型を書くと、各分岐で返す値もその候補に限られます。

<!-- ノート: 戻り値に候補の型を書くと、各分岐で返す値もその候補に限られます。 -->

