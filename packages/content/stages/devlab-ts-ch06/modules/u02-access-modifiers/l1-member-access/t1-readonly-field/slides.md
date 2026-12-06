---
sourceRefs: [SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-access-modifiers]
id: 2-1-1
title: フィールドの再代入を防ぐ
takeaway: "フィールドに readonly を付けると、作成時に入れた値を読み取れますが、あとから再代入すると型エラーになります。"
introduces: []
requires: [クラス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 フィールドの再代入を防ぐ

<!-- ノート: 町の図書室で、棚のラベルに通路番号を持たせます。 -->

---

# 通路番号を案内に使う

ラベルを作るときに通路番号を決めます。
案内画面では、その番号を読み取って表示します。

<!-- ノート: 表示する側のコードが、誤ってラベルの番号まで変えてしまうのを防ぎたい場面です。 -->

---

# 覚えること

フィールドに readonly を付けると、作成時に入れた値を読み取れますが、あとから再代入すると型エラーになります。

<!-- ノート: フィールドの名前の前に readonly を書きます。コンストラクタの中では、受け取った値をそのフィールドに入れられます。 -->

---

# 通路番号 3 のラベルを作る

```ts
class ShelfLabel {
  readonly aisle: number;

  constructor(aisle: number) {
    this.aisle = aisle; // 作成時に通路番号を入れる
  }
}

const label = new ShelfLabel(3);
console.log(label.aisle); // => 3
// label.aisle = 4; // 型エラー
```

<!-- ノート: new に渡した 3 が this.aisle に入り、作ったラベルから 3 を読めます。最後の行のコメントを外すと、再代入の箇所で型検査が止まります。 -->

---

# 代入する場所を確かめる

| 操作 | 型検査 |
| --- | --- |
| コンストラクタで `this.aisle = aisle` | 通る |
| 作成後に `label.aisle` を読む | 通る |
| 作成後に `label.aisle = 4` | 型エラー |

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「クラスのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/class/readonly-modifier-in-classes)

<!-- ノート: 番号を読むコードはそのまま使えます。作ったあとに番号を書き換える行は、実行前の型検査で見つかります。 -->

---

<!-- _class: summary -->
# まとめ

フィールドに readonly を付けると、作成時に入れた値を読み取れますが、あとから再代入すると型エラーになります。

<!-- ノート: フィールドに readonly を付けると、作成時に入れた値を読み取れますが、あとから再代入すると型エラーになります。 -->
