---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-mdn-js-class-constructor-20261206, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptlang-handbook-overriding-methods-20261206]
id: 4-1-2
title: 親の初期化を呼ぶ
takeaway: "子クラスのコンストラクタでは、this を使う前に super で親のコンストラクタを呼びます。"
introduces: [super]
requires: [子クラス, 親クラス, extends, コンストラクタ, this, パラメータープロパティ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 親の初期化を呼ぶ

<!-- ノート: 町の図書室に、4 人で使えるグループブースを登録します。 -->

---

# 部屋番号を引き継ぐ

```ts
class BoothUse {
  constructor(public readonly roomCode: string) {}
}
```

部屋番号はどのブースにも必要です。グループブースには定員も登録します。

<!-- ノート: BoothUse は、受け取った部屋番号を roomCode に保存します。GroupBooth を作るときにも、この初期化を使います。 -->

---

# 覚えること

子クラスのコンストラクタでは、`this` を使う前に `super` で親のコンストラクタを呼びます。

<!-- ノート: コンストラクタの中で super にかっこを付けて呼ぶと、親クラスのコンストラクタが動きます。親が引数を取らない場合も、子にコンストラクタを書くなら super() を呼びます。 -->

---

# 部屋番号を渡してから定員を設定する

```ts
class GroupBooth extends BoothUse {
  maxReaders: number;

  constructor() {
    // this.maxReaders = 4; // 型エラー: super より前には this を使えない
    super("R2");
    this.maxReaders = 4;
  }
}
```

<!-- ノート: super に R2 を渡すと、親のコンストラクタが roomCode に R2 を保存します。呼び出しが戻ったあとに、this.maxReaders へ 4 を入れます。 -->

---

# 二つの値を確認する

```ts
const booth = new GroupBooth();
console.log(booth.roomCode); // => R2
console.log(booth.maxReaders); // => 4
```

説明とコード例は教材用に作成しています。[サバイバルTypeScript「クラスの継承」](https://typescriptbook.jp/reference/object-oriented/class/class-inheritance)、[MDN「constructor」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Classes/constructor)

<!-- ノート: 部屋番号と定員がそろいました。定員を設定する行を super より前に移すと、型検査で止まります。 -->

---

<!-- _class: summary -->
# まとめ

子クラスのコンストラクタでは、`this` を使う前に `super` で親のコンストラクタを呼びます。

<!-- ノート: 子クラスのコンストラクタでは、this を使う前に super で親のコンストラクタを呼びます。 -->
