---
sourceRefs: [SRC-mdn-js-array-shift-20261206, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-union]
id: 1-2-3
title: 配列の先頭を取り出す
takeaway: "shift() は配列から先頭の要素を除いて返し、空の配列では undefined を返します。"
introduces: [shift]
requires: [クラス, インスタンス, フィールド, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-3 配列の先頭を取り出す

<!-- ノート: 町の図書室では、返却かごの記録を受付順に処理します。 -->

---

# 先に受け付けた棚番号を使う

返却先の記録に、棚番号 B2 が一件残っています。
次の記録を受け取って処理し、そのあとでもう一度記録を取り出します。

<!-- ノート: 一度処理した記録は、かごの一覧から消します。取り出す記録がなくなった場合の結果も確かめます。 -->

---

# 覚えること

shift() は配列から先頭の要素を除いて返し、空の配列では undefined を返します。

`shift()` は引数なしで呼ぶ配列のメソッドです。

<!-- ノート: かごの配列に対して shift を呼びます。棚番号があれば文字列が返り、空なら undefined が返ります。 -->

---

# 取り出した値をそのまま返す

```ts
class ReturnBasket {
  shelfCodes: string[] = [];
  takeNext(): string | undefined {
    return this.shelfCodes.shift();
  }
}
```

<!-- ノート: 戻り値の型には文字列と undefined の両方を書きます。takeNext は shift に取り出しを任せ、その結果を返します。 -->

---

# 一件を取り出してからもう一度呼ぶ

前のスライドのコードに続けて実行します。

```ts
const basket = new ReturnBasket();
basket.shelfCodes.push("B2");
console.log(basket.takeNext()); // => B2
console.log(basket.takeNext()); // => undefined
```

<!-- ノート: 一回目は先頭の B2 が返り、同じ配列から B2 が消えます。二回目に見に行くと配列が空なので、undefined が返ります。 -->

---

<!-- _class: summary -->
# まとめ

shift() は配列から先頭の要素を除いて返し、空の配列では undefined を返します。

<!-- ノート: shift() は配列から先頭の要素を除いて返し、空の配列では undefined を返します。 -->
