---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-string]
id: 4-1-2
title: kind を比べてその形として使う
takeaway: "判別用のプロパティを比べると、その種類のプロパティを使えます。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 kind を比べてその形として使う

<!-- ノート: 本とDVDの記録から、種類に合う案内文を作ります。種類を確かめた後に、使えるプロパティを見ていきます。 -->

---

# 本ならページ数を案内したい

本の案内にはページ数、DVDの案内には再生時間を使います。
受け取った記録に応じて、読むプロパティを選びます。

<!-- ノート: 本を受け取ったときに再生時間を読んでも、その値はありません。ページ数と再生時間のどちらを使えるか、先に判断する必要があります。 -->

---

# 覚えること

判別用のプロパティを比べると、その種類のプロパティを使えます。

<!-- ノート: 判別用の値が一致する分岐では、その値に対応する形だけが残ります。本だと確かめた場所なら、ページ数を読めます。 -->

---

# 本の分岐で pages を読む

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 種類に合う案内文を返す
function itemCaption(item: LibraryItem): string {
  // 本ならページ数を使って返す
  if (item.kind === "book") {
    return `${item.pages}ページ`;
  }
  // 本の分岐は戻ったので、残るDVDの時間を使う
  return `${item.minutes}分`;
}
// 本の案内を表示する
console.log(itemCaption({ kind: "book", pages: 96 }));
// => "96ページ"
```

<!-- ノート: 渡した記録の kind は book なので、if の中で pages を読みます。96にページという単位を付けて返すため、表示は96ページです。そこで関数が終わり、DVDの時間を使う行には進みません。 -->

---

# 判別用の名前は自分で決める

`kind` は特別な予約語ではありません。
例えば予約の型では `phase` を共通のプロパティにし、`"waiting"` と `"ready"` を比べられます。
どの名前でも、全候補に同じ名前があり、値で形を区別できるようにします。

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: kind という綴りが絞り込みを起こすのではありません。型に書いた候補と、条件で比べた値との対応をTypeScriptが確かめます。 -->

---

<!-- _class: summary -->
# まとめ

判別用のプロパティを比べると、その種類のプロパティを使えます。

<!-- ノート: 判別用のプロパティを比べると、その種類のプロパティを使えます。 -->
