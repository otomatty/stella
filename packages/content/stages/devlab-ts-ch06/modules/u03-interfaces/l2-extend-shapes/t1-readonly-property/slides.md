---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-readonly-modifier-in-interfaces, SRC-typescriptlang-handbook-interfaces-20261206]
id: 3-2-1
title: 読み取り専用の項目を書く
takeaway: "インターフェースの項目に readonly を付けると、その型を通した書き換えを防げます。"
introduces: []
requires: [インターフェース]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-1 読み取り専用の項目を書く

<!-- ノート: 町の図書室の案内端末に閲覧席の部屋コードを渡します。 -->

---

# 案内の処理から部屋コードを守る

受付が決めた部屋コードは `R2` です。案内端末の処理では、そのコードを表示するために読み取ります。

<!-- ノート: 案内端末の処理中に、誤って別の部屋コードを代入するのを防ぎます。 -->

---

# 覚えること

インターフェースの項目に readonly を付けると、その型を通した書き換えを防げます。

<!-- ノート: 項目名の前に readonly を書きます。インターフェースの型を使う側では、その項目を読み取れます。 -->

---

# 部屋コードを読む

```ts
interface SeatLocation {
  readonly roomCode: string;
}
const seatLocation: SeatLocation = { roomCode: "R2" };
console.log(seatLocation.roomCode); // => R2
// seatLocation.roomCode = "R3"; // 型エラー
```

<!-- ノート: R2 は値を作るときに入れています。最後の行のコメントを外して型を確かめると、roomCode への代入でエラーが出ます。 -->

---

# どの書き換えが止まるかを確認する

`seatLocation.roomCode` の読み取りはできます。

`seatLocation.roomCode = "R3"` は、読み取り専用の項目への代入なので型エラーになります。

参考資料は[サバイバルTypeScriptの「インターフェースのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/interface/readonly-modifier-in-interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 書き換えの制限は、SeatLocation 型を通した操作に適用されます。TypeScript が実行前に確かめる制限です。 -->

---

<!-- _class: summary -->
# まとめ

インターフェースの項目に readonly を付けると、その型を通した書き換えを防げます。

<!-- ノート: インターフェースの項目に readonly を付けると、その型を通した書き換えを防げます。 -->
