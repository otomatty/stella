---
sourceRefs: [SRC-typescriptbook-statements-switch-fallthrough, SRC-mdn-js-switch-20261130, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119]
id: 2-1-4
title: switch のあとへ進む
takeaway: "case で返却先を決めて break すると、switch のあとで共通の案内を作れます。"
introduces: [break]
requires: [switch, case]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-4 switch のあとへ進む

<!-- ノート: 町の図書室で、本と雑誌の返却先を分けます。どちらの返却先にも同じ言葉を付けて案内します。 -->

---

# 資料によって返却先が変わる

本は返却棚へ、雑誌は雑誌棚へ返します。
案内には、どちらの棚の名前にも「へ返却」を付けます。

<!-- ノート: 棚の名前は資料によって違います。「へ返却」を付ける仕事を一か所にまとめるには、どこに書けばよいでしょうか。 -->

---

# 覚えること

case で返却先を決めて break すると、switch のあとで共通の案内を作れます。

<!-- ノート: この switch の中で使う break は、switch の閉じ波かっこの直後に実行を移す文です。選んだ棚の名前は、その先で使います。 -->

---

# 棚を選んでから案内を返す

```ts
function dropGuide(item: "book" | "mag"): string {
  let shelf: string;
  switch (item) {
    case "book":
      shelf = "返却棚";
      break;
    case "mag":
      shelf = "雑誌棚";
      break;
  }
  return `${shelf}へ返却`; // どちらの棚にも同じ言葉を付ける
}
console.log(dropGuide("book")); // => 返却棚へ返却
console.log(dropGuide("mag")); // => 雑誌棚へ返却
```

<!-- ノート: book では shelf に返却棚を入れ、break で switch の外に出ます。mag でも棚の名前を入れて同じ行へ進みます。どちらも「へ返却」を付けた案内を返します。 -->

---

# case で return すると関数が終わる

```ts
function dropGuide(item: "book" | "mag"): string {
  let shelf: string;
  switch (item) {
    case "book":
      return "返却棚"; // ここで関数が終わる
    case "mag":
      shelf = "雑誌棚";
      break;
  }
  return `${shelf}へ返却`;
}
console.log(dropGuide("book")); // => 返却棚
console.log(dropGuide("mag")); // => 雑誌棚へ返却
```

参考資料は[サバイバルTypeScriptの「switchのフォールスルー問題」](https://typescriptbook.jp/reference/statements/switch-fallthrough)、[MDNの「switch」の中断と落下](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/switch#中断と落下)です。説明とコード例は教材用に作成しています。

<!-- ノート: 本の分岐を return に変えると、そこで関数が終わります。共通の行を通るのは、break で switch を出た雑誌の分岐だけです。 -->

---

<!-- _class: summary -->
# まとめ

case で返却先を決めて break すると、switch のあとで共通の案内を作れます。

<!-- ノート: case で返却先を決めて break すると、switch のあとで共通の案内を作れます。 -->
