---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-fields, SRC-mdn-js-class-constructor-20261206, SRC-mdn-js-comparison-20261119]
id: 1-1-3
title: 作るときに値を渡す
takeaway: "作るときに受け取った引数は、constructor の中で this を使ってフィールドに入れます。"
introduces: [コンストラクタ, this]
requires: [クラス, インスタンス, フィールド]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-3 作るときに値を渡す

<!-- ノート: 町の図書室では、棚ごとに番号の違う目印を使います。 -->

---

# 目印を作るときに棚を指定する

A3 用の目印に続いて、B2 用の目印も必要になりました。
使う棚の番号を、目印を作るたびに選べるようにしましょう。

<!-- ノート: 目印に棚番号を持たせる仕組みはどの棚でも同じです。目印の作り方をそろえておけば、棚が増えてもそのまま使えます。 -->

---

# 覚えること

作るときに受け取った引数は、constructor の中で this を使ってフィールドに入れます。

コンストラクタは、インスタンスを作るときに実行する処理です。ここでの `this` は作成中のインスタンスを指します。

<!-- ノート: new のかっこで渡した値が constructor の引数に入り、this に続けてフィールド名を書くと作成中の目印に値を保存できます。 -->

---

# 引数を作成中の目印に入れる

```ts
class ShelfMarker {
  shelfCode: string;
  constructor(code: string) {
    this.shelfCode = code;
  }
}
```

<!-- ノート: フィールドには決まった初期値を書かず、constructor の中で代入します。右辺の code が引数で、左辺の this.shelfCode が保存先です。 -->

---

# 渡した棚番号を読み出す

前のスライドのコードに続けて実行します。

```ts
console.log(new ShelfMarker("B2").shelfCode); // => B2
// new ShelfMarker(); // 型エラー。棚番号の引数が必要。
```

課題の型検査では、初期値を書いていないこのフィールドは、コンストラクタで代入する必要があります。

<!-- ノート: B2 を渡すと、code に B2 が入り、目印の shelfCode に保存されます。引数を省いた呼び出しは、ここでは型検査で止まります。 -->

---

<!-- _class: summary -->
# まとめ

作るときに受け取った引数は、constructor の中で this を使ってフィールドに入れます。

<!-- ノート: 作るときに受け取った引数は、constructor の中で this を使ってフィールドに入れます。 -->
