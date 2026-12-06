---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-interface-vs-type-alias, SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptbook-object-oriented-interface-implementing-interfaces]
id: 3-2-3
title: 型の宣言を選ぶ
takeaway: "オブジェクトの形には interface と type の両方が使え、必要な機能やチームの決まりで選べます。"
introduces: []
requires: [インターフェース, implements]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-3 型の宣言を選ぶ

<!-- ノート: 町の図書室の案内画面を担当する二人が、閲覧席の型をそろえます。 -->

---

# 同じ閲覧席に二つの書き方がある

二人が付けた型の名前はどちらも `SeatLocation` です。必要な項目も、文字列の部屋コード一つです。

<!-- ノート: 画面で使いたい値は同じ R2 です。型の宣言はどちらの書き方を選べるでしょうか。 -->

---

# 覚えること

オブジェクトの形には interface と type の両方が使え、必要な機能やチームの決まりで選べます。

<!-- ノート: どちらも文字列の roomCode を持つ形を表せます。その形だけが必要なら、チームで書き方をそろえられます。 -->

---

# どちらの宣言でも R2 を読む

**interface を使う例**

```ts
interface SeatLocation {
  roomCode: string;
}
const seatLocation: SeatLocation = { roomCode: "R2" };
console.log(seatLocation.roomCode); // => R2
```

**type を使う例**

```ts
type SeatLocation = {
  roomCode: string;
};
const seatLocation: SeatLocation = { roomCode: "R2" };
console.log(seatLocation.roomCode); // => R2
```

<!-- ノート: 二つは別々に実行する例です。どちらも同じ形を SeatLocation と呼ぶので、型注釈から部屋コードの読み取りまで同じように書けます。 -->

---

# 必要な機能で宣言を選ぶ

| 必要なこと | 選べる宣言 |
| --- | --- |
| 文字列の部屋コードを持つ形に名前を付ける | `interface` または `type` |
| 同じ名前の宣言で項目を追加する | `interface` |
| `"貸出" \| "返却"` のユニオンに名前を付ける | `type` |

参考資料は[サバイバルTypeScriptの「interfaceとtypeの違い」](https://typescriptbook.jp/reference/object-oriented/interface/interface-vs-type-alias)と[TypeScript Handbook の「Differences Between Type Aliases and Interfaces」](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 手続きの種類に ServiceKind と名前を付けるなら type を使います。オブジェクトの形を表す型エイリアスも、クラスの implements に指定できます。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトの形には interface と type の両方が使え、必要な機能やチームの決まりで選べます。

<!-- ノート: オブジェクトの形には interface と type の両方が使え、必要な機能やチームの決まりで選べます。 -->
