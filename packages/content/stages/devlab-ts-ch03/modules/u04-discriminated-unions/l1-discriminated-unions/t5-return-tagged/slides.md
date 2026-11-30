---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-object-excess-property-checking]
id: 4-1-5
title: 種類をそろえて新しいオブジェクトを返す
takeaway: "ユニオン型の値を返すときは、判別用の値とその種類のプロパティをそろえます。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-5 種類をそろえて新しいオブジェクトを返す

<!-- ノート: DVDを続けて上映する予定の記録を作ります。種類を確かめて、新しい記録を返す関数を書きます。 -->

---

# DVDを続けて上映する予定を作る

図書室のDVDを2回続けて上映する予定です。
元の記録を残しながら、再生時間を2倍にした記録を返したい場面です。

<!-- ノート: 上映用の時間で元のDVDの記録を書き換えると、1回分の時間が分からなくなります。本の記録も受け取るので、種類に合わせて返す値を選ぶ必要があります。 -->

---

# 覚えること

ユニオン型の値を返すときは、判別用の値とその種類のプロパティをそろえます。

<!-- ノート: 戻り値に LibraryItem と書くと、返す値が本かDVDの形に合うか検査されます。DVDを返すなら、kind の値と再生時間を組にします。 -->

---

# DVDの形をそろえて返す

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDの上映時間を変えた記録を返す
function planRepeat(item: LibraryItem): LibraryItem {
  // 本は変更しない
  if (item.kind === "book") {
    return item;
  }
  // DVDの種類と時間をそろえた新しい値を返す
  return { kind: "dvd", minutes: item.minutes * 2 };
}
// DVDの新しい記録を表示する
console.log(planRepeat({ kind: "dvd", minutes: 40 }));
// => { kind: "dvd", minutes: 80 }
```

<!-- ノート: 本なら最初の if で、その記録を返して関数を終えます。今回はDVDなので、その次で40分を2倍にした新しい記録を作ります。元の記録へ代入せず、minutes が80の記録を返しています。 -->

---

# 種類とプロパティを取り違えると

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDに、本のプロパティを付けてしまう
const wrongItem: LibraryItem = { kind: "dvd", pages: 80 };
// エラー: Object literal may only specify known properties, and 'pages' does not exist in type '{ kind: "dvd"; minutes: number; }'.
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: kind は dvd なのに、本だけが持つ pages を書いているためエラーになります。pages を minutes に直すと、DVDの種類と再生時間がそろいます。 -->

---

<!-- _class: summary -->
# まとめ

ユニオン型の値を返すときは、判別用の値とその種類のプロパティをそろえます。

<!-- ノート: ユニオン型の値を返すときは、判別用の値とその種類のプロパティをそろえます。 -->
