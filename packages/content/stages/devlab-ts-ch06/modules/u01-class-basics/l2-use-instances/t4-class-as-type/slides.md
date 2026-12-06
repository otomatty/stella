---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-mdn-js-class-constructor-20261206]
id: 1-2-4
title: 新しいインスタンスを返す
takeaway: "二つのインスタンスの値を組み合わせて new に渡すと、元の値を保ったまま新しいインスタンスを返せます。"
introduces: []
requires: [クラス, インスタンス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-4 新しいインスタンスを返す

<!-- ノート: 町の図書室では、一日の案内に最初の開館時刻と最後の閉館時刻を表示します。 -->

---

# 二つの開館枠から案内用の時刻を選ぶ

午前の開館枠は 9〜12 時、午後の開館枠は 13〜18 時です。
受付の案内には、その日の最初と最後の時刻を載せます。

<!-- ノート: 案内用の値は 9 時と 18 時を持たせます。午前と午後それぞれの開館枠も、受付の記録としてそのまま使います。 -->

---

# 覚えること

二つのインスタンスの値を組み合わせて new に渡すと、元の値を保ったまま新しいインスタンスを返せます。

<!-- ノート: 午前の枠で endWith を呼び、午後の枠を渡します。引数と戻り値の型には、クラス名の OpeningHours を書きます。 -->

---

# 二つの時刻を新しい枠に渡す

```ts
class OpeningHours {
  opens: number;
  closes: number;
  constructor(opens: number, closes: number) {
    this.opens = opens;
    this.closes = closes;
  }
  endWith(later: OpeningHours): OpeningHours {
    return new OpeningHours(this.opens, later.closes);
  }
}
```

<!-- ノート: 一つ目の引数には呼び出した枠の開館時刻を、二つ目には渡された枠の閉館時刻を置きます。作った枠をそのまま返します。 -->

---

# 新しい枠と元の枠を読む

前のスライドのコードに続けて実行します。

```ts
const morning = new OpeningHours(9, 12);
const afternoon = new OpeningHours(13, 18);
const notice = morning.endWith(afternoon);
console.log(notice.opens, notice.closes); // => 9 18
console.log(morning.closes, afternoon.opens); // => 12 13
```

<!-- ノート: morning.endWith(afternoon) は 9 時と 18 時を持つ新しい枠を返します。午前の閉館は 12 時、午後の開館は 13 時のままです。 -->

---

<!-- _class: summary -->
# まとめ

二つのインスタンスの値を組み合わせて new に渡すと、元の値を保ったまま新しいインスタンスを返せます。

<!-- ノート: 二つのインスタンスの値を組み合わせて new に渡すと、元の値を保ったまま新しいインスタンスを返せます。 -->
