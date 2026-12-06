---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-tsconfig-noimplicitoverride-20261206]
id: 4-2-1
title: 親の計算を再利用する
takeaway: "子クラスのメソッドから super.メソッド名() で親の処理を呼べます。"
introduces: []
requires: [親クラス, 子クラス, extends, override, super]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-1 親の計算を再利用する

<!-- ノート: 町の図書室は、土日だけ平日より 1 時間長く開館します。 -->

---

# 平日の閉館は 17 時

```ts
class DeskHours {
  closingHour(): number {
    return 17;
  }
}
```

土日の閉館時刻は、平日の閉館時刻に 1 時間足して決めます。

<!-- ノート: 平日の閉館時刻を後で変更したときにも、土日はその 1 時間後になるようにします。 -->

---

# 覚えること

子クラスのメソッドから `super.メソッド名()` で親の処理を呼べます。

<!-- ノート: super にドットとメソッド名を続けると、親クラスにあるメソッドを選べます。 -->

---

# 親の閉館時刻に 1 を足す

```ts
class WeekendHours extends DeskHours {
  override closingHour(): number {
    return super.closingHour() + 1;
  }
}
```

<!-- ノート: super.closingHour() は DeskHours にある処理を呼びます。そこで返った 17 に 1 を足し、18 を返します。 -->

---

# 通常と週末の閉館時刻を確かめる

```ts
console.log(new DeskHours().closingHour()); // => 17
console.log(new WeekendHours().closingHour()); // => 18
```

説明とコード例は教材用に作成しています。[TypeScript Handbook「Overriding Methods」](https://www.typescriptlang.org/docs/handbook/2/classes.html#overriding-methods)

<!-- ノート: 子の処理には延長する 1 時間だけを書きます。平日の閉館時刻を変えると、同じ計算で週末の閉館時刻も変わります。 -->

---

<!-- _class: summary -->
# まとめ

子クラスのメソッドから `super.メソッド名()` で親の処理を呼べます。

<!-- ノート: 子クラスのメソッドから super、ドット、メソッド名の順に書くと、親の処理を呼べます。 -->
