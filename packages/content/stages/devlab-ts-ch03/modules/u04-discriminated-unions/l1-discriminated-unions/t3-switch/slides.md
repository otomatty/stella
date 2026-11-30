---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-switch, SRC-mdn-js-return-20261119, SRC-typescriptbook-tsconfig-noimplicitreturns, SRC-mdn-js-switch-20261130, SRC-typescriptlang-tsconfig-noimplicitreturns-20261130]
id: 4-1-3
title: switch で種類ごとに分ける
takeaway: "switch の各 case で全候補を return すると、関数の末尾に戻り値を足す必要はありません。"
introduces: ["switch","case"]
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 switch で種類ごとに分ける

<!-- ノート: 本とDVDの案内を作る関数で、種類ごとの処理を並べます。同じプロパティの値を調べる switch の書き方を見ます。 -->

---

# 種類ごとの処理を並べたい

本とDVDの案内文を、種類ごとに並べて読みたい場面です。
どの種類を扱っているか、コードの見出しから分かる形にします。

<!-- ノート: 案内文を直すときは、本の処理とDVDの処理を見分ける必要があります。扱う種類とその処理が、ひと組ずつ並ぶ形にします。 -->

---

# 覚えること

switch の各 case で全候補を return すると、関数の末尾に戻り値を足す必要はありません。

<!-- ノート: switch のかっこに調べる値を書き、case ごとに候補を置きます。すべての候補で return すれば、値を返さずに関数が終わる道はありません。 -->

---

# 候補ごとに case を書く

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 種類をswitchで調べる案内関数
function itemCaption(item: LibraryItem): string {
  switch (item.kind) {
    // 本に一致したらページ数を返す
    case "book":
      return `${item.pages}ページ`;
    // DVDに一致したら再生時間を返す
    case "dvd":
      return `${item.minutes}分`;
  }
}
// DVDの分岐を確かめる
console.log(itemCaption({ kind: "dvd", minutes: 40 }));
// => "40分"
```

<!-- ノート: 今回は kind が dvd なので、DVDの case に進みます。minutes の40に分を付けて返すため、表示は40分です。return で関数が終わるので、後ろに戻り値を足す必要はありません。 -->

---

# 候補が足りないと返せない道が残る

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// DVDの場合に返す値が無い
function incompleteCaption(item: LibraryItem): string {
  // エラー: Function lacks ending return statement and return type does not include 'undefined'.
  // 本だけを扱っても全候補はそろわない
  switch (item.kind) {
    case "book":
      return `${item.pages}ページ`;
  }
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[サバイバルTypeScript: switch文](https://typescriptbook.jp/reference/statements/switch)です。説明とコード例は教材用に作成しています。

<!-- ノート: この関数には、DVDを受け取ったときに値を返す処理がありません。文字列を返すという型に合わず、エラーになります。DVDの case を足し、そこでも文字列を返すように直します。 -->

---

<!-- _class: summary -->
# まとめ

switch の各 case で全候補を return すると、関数の末尾に戻り値を足す必要はありません。

<!-- ノート: switch の各 case で全候補を return すると、関数の末尾に戻り値を足す必要はありません。 -->
