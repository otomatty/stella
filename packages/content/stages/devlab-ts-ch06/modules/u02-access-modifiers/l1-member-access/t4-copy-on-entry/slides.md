---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-fields, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-array-array-as-a-object]
id: 2-1-4
title: 受け取った配列をコピーする
takeaway: "受け取った配列をコピーして保存すると、元の配列への追加が保存した配列に影響しません。"
introduces: []
requires: [クラス, フィールド, コンストラクタ, this]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-1-4 受け取った配列をコピーする

<!-- ノート: 町の図書室で、今月の休室曜日を保存します。 -->

---

# 確定した休室曜日を残す

準備中の配列には、あとから別の曜日が足されます。
確定した案内には、保存した時点の曜日を出します。

<!-- ノート: 最初に確定したのは月曜日です。あとで下書きに水曜日を足しても、公開する休室曜日は月曜日のままにしたい場面です。 -->

---

# 覚えること

受け取った配列をコピーして保存すると、元の配列への追加が保存した配列に影響しません。

<!-- ノート: 配列を保存する行で、角かっこの中に三つの点と配列名を書きます。元の要素を入れた別の配列ができます。 -->

---

# 休室曜日を別の配列に入れる

```ts
class Closures {
  readonly closedWeekdays: string[];

  constructor(weekdays: string[]) {
    this.closedWeekdays = [...weekdays]; // 受け取った曜日を別の配列に入れる
  }
}

const weekdays = ["月"];
const closures = new Closures(weekdays);
weekdays.push("水");
console.log(weekdays); // => ["月", "水"]
console.log(closures.closedWeekdays); // => ["月"]
```

<!-- ノート: 確定時には月だけがコピーされます。水を追加したのは元の配列なので、保存した配列には月だけが残ります。 -->

---

# 保存する行で決まる違い

| 保存する式 | 元の配列に水を足したあとの保存内容 |
| --- | --- |
| `this.closedWeekdays = weekdays` | `["月", "水"]` |
| `this.closedWeekdays = [...weekdays]` | `["月"]` |

`readonly` はフィールドへの再代入を防ぎます。配列への要素の追加は、フィールドへの再代入とは別の操作です。

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)、[サバイバルTypeScriptの「クラスのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/class/readonly-modifier-in-classes)

<!-- ノート: 直接代入した場合、変数とフィールドは同じ配列を指します。元の配列への追加から保存内容を守るには、保存時に配列を分けておきます。 -->

---

<!-- _class: summary -->
# まとめ

受け取った配列をコピーして保存すると、元の配列への追加が保存した配列に影響しません。

<!-- ノート: 受け取った配列をコピーして保存すると、元の配列への追加が保存した配列に影響しません。 -->
