---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptlang-tsconfig-noimplicitoverride-20261206, SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-map-20261203]
id: 4-2-3
title: 親の型でまとめて呼び出す
takeaway: "親の型の配列に親と子の値を入れ、共通のメソッドを各要素から呼べます。"
introduces: []
requires: [親クラス, 子クラス, extends, override, super]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-3 親の型でまとめて呼び出す

<!-- ノート: 町の図書室で、通常と週末の閉館時刻を一つの一覧にします。 -->

---

# 二つの開館時間の閉館時刻を集める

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

<!-- ノート: 通常も週末も closingHour を持っています。受付では、並べて受け取った値から閉館時刻だけを取り出します。 -->

---

# 覚えること

親の型の配列に親と子の値を入れ、共通のメソッドを各要素から呼べます。

<!-- ノート: DeskHours 型で読めるメソッドは、DeskHours を継承した WeekendHours の値からも呼び出せます。 -->

---

# 配列の各要素で閉館時刻を求める

```ts
const hours: readonly DeskHours[] = [
  new DeskHours(),
  new WeekendHours(),
];
const closingHours = hours.map((entry) => entry.closingHour());
```

<!-- ノート: readonly DeskHours[] は、DeskHours として読める値を並べた読み取り専用の配列型です。map では各要素に同じ呼び出しを書きます。 -->

---

# 呼び出しの結果が入力順に並ぶ

```ts
console.log(closingHours); // => [17, 18]
```

| 配列の要素 | 動く処理 | 結果 |
| --- | --- | --- |
| `new DeskHours()` | `DeskHours` の `closingHour()` | 17 |
| `new WeekendHours()` | `WeekendHours` の `closingHour()` | 18 |

説明とコード例は教材用に作成しています。[TypeScript Handbook「Overriding Methods」](https://www.typescriptlang.org/docs/handbook/2/classes.html#overriding-methods)

<!-- ノート: 配列では二つを同じ DeskHours 型として読みます。実行時には、二つ目の値で上書きした処理が動くので 18 になります。 -->

---

<!-- _class: summary -->
# まとめ

親の型の配列に親と子の値を入れ、共通のメソッドを各要素から呼べます。

<!-- ノート: 親の型の配列に親と子の値を入れ、共通のメソッドを各要素から呼べます。 -->
