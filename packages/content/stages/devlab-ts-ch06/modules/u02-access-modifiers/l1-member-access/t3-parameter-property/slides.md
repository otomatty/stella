---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor-shorthand, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-access-modifiers]
id: 2-1-3
title: 引数からフィールドを作る
takeaway: "コンストラクタの引数に readonly を付けると、同じ名前のフィールドを作って値を入れられます。"
introduces: [パラメータープロパティ]
requires: [クラス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-3 引数からフィールドを作る

<!-- ノート: 町の図書室の棚ラベルを、短い定義で作ります。 -->

---

# 受け取った通路番号をそのまま残す

ラベルには、作るときに渡された通路番号を持たせます。
受け取る値と、保存する値は同じです。

<!-- ノート: このラベルでは、受け取った番号に計算を加えず、そのまま使います。 -->

---

# 覚えること

コンストラクタの引数に readonly を付けると、同じ名前のフィールドを作って値を入れられます。

<!-- ノート: 引数の位置でフィールドも宣言する書き方を、パラメータープロパティと呼びます。引数名の前に readonly を置きます。 -->

---

# 引数の位置で aisle を宣言する

```ts
class ShelfLabel {
  constructor(readonly aisle: number) {} // 受け取った番号を保存する
}

console.log(new ShelfLabel(3).aisle); // => 3
```

<!-- ノート: コンストラクタの本体が空でも、受け取った 3 が作成時に aisle に入ります。初期化の代入を別の行に書く必要がなくなります。 -->

---

# フィールドを別に書く形と対応させる

| 通常の宣言にあるもの | 引数の位置で宣言した場合 |
| --- | --- |
| `readonly aisle: number` | 同じ名前と型でフィールドを作る |
| `this.aisle = aisle` | 渡された値を作成時に入れる |

引数に `readonly` などの修飾子を付けるかどうかで、その引数からフィールドを作るかが変わります。

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「constructor shorthand」](https://typescriptbook.jp/reference/object-oriented/class/constructor-shorthand)、[サバイバルTypeScriptの「クラスのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/class/readonly-modifier-in-classes)、[TypeScript Handbook の「Parameter Properties」](https://www.typescriptlang.org/docs/handbook/2/classes.html#parameter-properties)

<!-- ノート: readonly は、作ったフィールドへのあとからの再代入も防ぎます。通常の引数だけを書くと、引数の値をフィールドに残すには宣言と代入が要ります。 -->

---

<!-- _class: summary -->
# まとめ

コンストラクタの引数に readonly を付けると、同じ名前のフィールドを作って値を入れられます。

<!-- ノート: コンストラクタの引数に readonly を付けると、同じ名前のフィールドを作って値を入れられます。 -->
