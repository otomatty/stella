---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptbook-object-oriented-class-constructor, SRC-mdn-js-class-constructor-20261206, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptbook-object-oriented-class-access-modifiers]
id: 2-2-1
title: 親クラスの値を引き継ぐ
takeaway: "extends で子クラスを作ると、子にコンストラクタを書かなくても、親クラスの初期化を使えます。"
introduces: [継承, 親クラス, 子クラス, extends]
requires: [クラス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-1 親クラスの値を引き継ぐ

<!-- ノート: 町の図書室で、書庫の棚にも棚番号を付けます。 -->

---

# 書庫の棚にも棚番号が要る

閲覧室の棚は、作るときに棚番号を受け取ります。
書庫の棚でも、同じ手順で棚番号を保存したい場面です。

<!-- ノート: 棚番号の受け取りと保存は、棚の種類が変わっても共通です。 -->

---

# 覚えること

extends で子クラスを作ると、子にコンストラクタを書かなくても、親クラスの初期化を使えます。

<!-- ノート: 既存のクラスの定義を引き継ぐことが継承です。引き継ぐ側を子クラス、元のクラスを親クラスと呼びます。子の名前のあとに extends と親の名前を書きます。 -->

---

# 親の初期化で書庫の棚番号を入れる

```ts
class CatalogShelf {
  shelfCode: string;

  constructor(code: string) {
    this.shelfCode = code;
  }
}

class ArchiveShelf extends CatalogShelf {}

console.log(new ArchiveShelf("C7").shelfCode); // => "C7"
```

<!-- ノート: ArchiveShelf にコンストラクタを書いていないので、渡した C7 は親のコンストラクタへ届きます。親の代入で、作った棚の shelfCode に C7 が入ります。 -->

---

# C7 が入る場所を追う

1. `new ArchiveShelf("C7")` で書庫の棚を作ります。
2. 親のコンストラクタで `this.shelfCode = code` が動きます。
3. 作成した棚の `shelfCode` から `"C7"` を読みます。

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「クラスの継承」](https://typescriptbook.jp/reference/object-oriented/class/class-inheritance)、[サバイバルTypeScriptの「コンストラクタ」](https://typescriptbook.jp/reference/object-oriented/class/constructor)、[MDN の「constructor」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Classes/constructor)

<!-- ノート: 作るのは ArchiveShelf のインスタンスです。共通する棚番号の初期化は CatalogShelf の定義を使います。 -->

---

<!-- _class: summary -->
# まとめ

extends で子クラスを作ると、子にコンストラクタを書かなくても、親クラスの初期化を使えます。

<!-- ノート: extends で子クラスを作ると、子にコンストラクタを書かなくても、親クラスの初期化を使えます。 -->
