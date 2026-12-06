---
sourceRefs: [SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptbook-object-oriented-class-fields, SRC-mdn-js-comparison-20261119]
id: 1-1-4
title: メソッドで値を読む
takeaway: "クラスの中のメソッドで this を使うと、呼び出したインスタンスのフィールドを読めます。"
introduces: []
requires: [クラス, インスタンス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-4 メソッドで値を読む

<!-- ノート: 町の図書室では、返却された本を戻す棚を端末に表示します。 -->

---

# 目印の番号で案内を作る

棚 B2 の前に置く端末には「棚 B2」と表示します。
目印が持つ棚の番号を使い、案内を同じ形で作りましょう。

<!-- ノート: たとえば A3 の目印であれば「棚 A3」と表示します。目印ごとの番号に合わせて案内を出せる形にします。 -->

---

# 覚えること

クラスの中のメソッドで this を使うと、呼び出したインスタンスのフィールドを読めます。

<!-- ノート: インスタンスの名前にドットを続けてメソッドを呼びます。この形の呼び出しでは、そのインスタンスが this になります。 -->

---

# 案内を返すメソッドを書く

```ts
class ShelfMarker {
  shelfCode: string;
  constructor(code: string) {
    this.shelfCode = code;
  }
  notice(): string {
    return `棚 ${this.shelfCode}`;
  }
}
```

<!-- ノート: notice は引数を取らず、案内を文字列で返します。テンプレートリテラルに入れる棚番号は、目印自身の shelfCode から読みます。 -->

---

# 違う目印から案内を取り出す

前のスライドのコードに続けて実行します。

```ts
console.log(new ShelfMarker("B2").notice()); // => 棚 B2
console.log(new ShelfMarker("A3").notice()); // => 棚 A3
```

<!-- ノート: B2 の目印で notice を呼ぶと、その目印の棚番号を読みます。A3 の目印でも同じ式が働き、A3 の案内が返ります。 -->

---

<!-- _class: summary -->
# まとめ

クラスの中のメソッドで this を使うと、呼び出したインスタンスのフィールドを読めます。

<!-- ノート: クラスの中のメソッドで this を使うと、呼び出したインスタンスのフィールドを読めます。 -->
