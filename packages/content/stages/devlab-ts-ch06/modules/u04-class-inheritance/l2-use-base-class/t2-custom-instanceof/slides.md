---
sourceRefs: [SRC-typescriptbook-object-oriented-class-instanceof-operator, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptlang-tsconfig-noimplicitoverride-20261206, SRC-typescriptlang-handbook-interfaces-20261206]
id: 4-2-2
title: 子クラスの値を見分ける
takeaway: "親の型で受け取った値を、instanceof と子クラス名で見分けられます。"
introduces: []
requires: [クラス, インスタンス, 親クラス, 子クラス, extends, override, super]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-2 子クラスの値を見分ける

<!-- ノート: 町の図書室の受付で、土日の開館時間にだけ「週末枠」と表示します。 -->

---

# 通常と土日の開館時間を受け取る

受付の処理には、通常の `DeskHours` と土日の `WeekendHours` が届きます。
どちらも引数には `DeskHours` 型で受け取れます。

```ts
class DeskHours {
  closingHour(): number {
    return 17;
  }
}
```

```ts
class WeekendHours extends DeskHours {
  override closingHour(): number {
    return super.closingHour() + 1;
  }
}
```

<!-- ノート: 土日の開館時間は DeskHours を継承しています。表示を決めるには、受け取った値が WeekendHours で作られたものかを調べます。 -->

---

# 覚えること

親の型で受け取った値を、`instanceof` と子クラス名で見分けられます。

<!-- ノート: 04章では instanceof Error と書きました。ここでは右側に、自分で定義した WeekendHours を置きます。 -->

---

# 土日の値に週末枠と付ける

```ts
function slotLabel(hours: DeskHours): string {
  return hours instanceof WeekendHours ? "週末枠" : "通常枠";
}
```

<!-- ノート: 左には調べる値、右には WeekendHours を書きます。判定が true のときは「週末枠」、false のときは「通常枠」を返します。 -->

---

# 二つの値で表示を確かめる

```ts
console.log(slotLabel(new DeskHours())); // => 通常枠
const weekend = new WeekendHours();
console.log(slotLabel(weekend)); // => 週末枠
console.log(weekend instanceof DeskHours); // => true
```

説明とコード例は教材用に作成しています。[サバイバルTypeScript「instanceof演算子」](https://typescriptbook.jp/reference/object-oriented/class/instanceof-operator)

<!-- ノート: WeekendHours の値は DeskHours も継承しているので、親クラスでの判定も true です。週末枠を付ける条件には WeekendHours を使います。 -->

---

<!-- _class: summary -->
# まとめ

親の型で受け取った値を、`instanceof` と子クラス名で見分けられます。

<!-- ノート: 親の型で受け取った値を、instanceof と子クラス名で見分けられます。 -->
