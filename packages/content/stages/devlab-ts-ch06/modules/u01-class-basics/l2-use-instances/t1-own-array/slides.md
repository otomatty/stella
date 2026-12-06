---
sourceRefs: [SRC-typescriptbook-object-oriented-class-field-initializers, SRC-mdn-js-array-push, SRC-typescriptlang-handbook-overriding-methods-20261206]
id: 1-2-1
title: 作るたびに配列を用意する
takeaway: "フィールドに空配列を初期値として書くと、インスタンスごとに別の配列を持てます。"
introduces: []
requires: [クラス, インスタンス, フィールド]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-1 作るたびに配列を用意する

<!-- ノート: 町の図書室では、返却された本を二つのかごに分けます。 -->

---

# かごごとに返却先を控える

かごには、入れた本をどの棚に戻すか記録します。
片方のかごに本を入れたとき、もう片方の記録も確かめます。

<!-- ノート: 本は一冊ずつ入ります。棚番号の一覧は、それぞれのかごがいま預かっている本に合わせます。 -->

---

# 覚えること

フィールドに空配列を初期値として書くと、インスタンスごとに別の配列を持てます。

<!-- ノート: クラスの中に書いた空配列の式は、new でかごを作るたびに評価されます。作ったかごが、それぞれの配列を持ちます。 -->

---

# 同じクラスから二つのかごを作る

```ts
class ReturnBasket {
  shelfCodes: string[] = [];
}
const first = new ReturnBasket();
const second = new ReturnBasket();
```

<!-- ノート: shelfCodes は文字列の配列です。first と second を作ると、それぞれに空の一覧ができます。 -->

---

# 片方に足して両方の記録を読む

前のスライドのコードに続けて実行します。

```ts
first.shelfCodes.push("B2");
console.log(JSON.stringify(first.shelfCodes)); // => ["B2"]
console.log(JSON.stringify(second.shelfCodes)); // => []
```

<!-- ノート: push で B2 を足したのは一つ目のかごの配列です。二つ目のかごが持つ配列には何も足していないので、空のままです。 -->

---

<!-- _class: summary -->
# まとめ

フィールドに空配列を初期値として書くと、インスタンスごとに別の配列を持てます。

<!-- ノート: フィールドに空配列を初期値として書くと、インスタンスごとに別の配列を持てます。 -->
