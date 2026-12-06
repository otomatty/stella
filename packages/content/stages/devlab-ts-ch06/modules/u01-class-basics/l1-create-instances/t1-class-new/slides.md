---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-object-oriented-class-fields, SRC-mdn-js-class-constructor-20261206, SRC-mdn-js-strict-equality]
id: 1-1-1
title: クラスから値を作る
takeaway: "クラス名の前に new を書いて呼ぶと、呼ぶたびに別のインスタンスができます。"
introduces: [クラス, インスタンス]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 クラスから値を作る

<!-- ノート: 町の図書室に、貸出カウンターとは別に返却窓口を用意します。 -->

---

# 返却窓口を二つ用意する

図書室では、混む時間帯に返却窓口を二つ開けます。
同じ形の窓口を、プログラムで一つずつ用意しましょう。

<!-- ノート: 窓口の形は共通です。あとで窓口ごとの記録を扱えるよう、二つを区別できる形にします。 -->

---

# 覚えること

クラス名の前に new を書いて呼ぶと、呼ぶたびに別のインスタンスができます。

クラスは、値の形や動きを決める宣言です。そこから作った一つずつの値をインスタンスと呼びます。

<!-- ノート: class に続けてクラスの名前を書きます。この例では窓口を作ることだけを確かめるので、波かっこの中は空にします。 -->

---

# new を付けて返却窓口を作る

```ts
class ReturnDesk {}
const desk = new ReturnDesk();
console.log(new ReturnDesk() === new ReturnDesk()); // => false
```

<!-- ノート: ReturnDesk の前に new を付けると、窓口が一つできます。比較の式でも左右で一つずつ作るので、別々の窓口になります。 -->

---

# 何を比べているかを確かめる

前のスライドのコードに続けて実行します。

```ts
console.log(desk === desk); // => true
```

`===` は、二つのオブジェクトが同じ一つの値を指すときに `true` になります。

<!-- ノート: desk の左右で変数を読み直しても、指している窓口は同じです。new を二回書いた比較では、同じクラスから作っても別々の値になります。 -->

---

<!-- _class: summary -->
# まとめ

クラス名の前に new を書いて呼ぶと、呼ぶたびに別のインスタンスができます。

<!-- ノート: クラス名の前に new を書いて呼ぶと、呼ぶたびに別のインスタンスができます。 -->
