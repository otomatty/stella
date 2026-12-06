---
sourceRefs: [SRC-typescriptlang-handbook-interfaces-20261206, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-object-shorthand-property-names]
id: 3-1-1
title: 必要な項目に名前を付ける
takeaway: "インターフェースでは、オブジェクトに必要な項目の名前と型を決めます。"
introduces: [インターフェース, interface]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 必要な項目に名前を付ける

<!-- ノート: 町の図書室では、利用者に閲覧席のある部屋を案内します。 -->

---

# 案内に必要な情報をそろえる

受付の端末と館内の案内表示は、どちらも閲覧席の部屋コードを使います。

<!-- ノート: 部屋コードの項目名や値の型が画面ごとに違うと、同じ席の情報をそのまま渡せません。 -->

---

# 覚えること

インターフェースでは、オブジェクトに必要な項目の名前と型を決めます。

<!-- ノート: このように名前を付けた形をインターフェースと呼びます。宣言は interface で始めます。 -->

---

# 閲覧席の場所を表す型を書く

```ts
{
  interface SeatLocation {
    roomCode: string;
  }
  const location: SeatLocation = { roomCode: "R2" };
  console.log(location.roomCode); // => R2
}
```

<!-- ノート: SeatLocation は閲覧席の場所を表す型の名前です。location に入れた値から roomCode を読むと R2 が得られます。外側の波かっこで、この例の location をブロック内に限ります。 -->

---

# 項目の名前と型を読む

`roomCode: string` は、部屋コードを文字列で持つという条件です。

変数の型に `SeatLocation` を書くと、TypeScript がその条件を確かめます。

参考資料は[TypeScript Handbook の「Interfaces」](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 波かっこの中に項目の名前と型を書きます。R2 という値は、実際に作るオブジェクトに入れます。 -->

---

<!-- _class: summary -->
# まとめ

インターフェースでは、オブジェクトに必要な項目の名前と型を決めます。

<!-- ノート: インターフェースでは、オブジェクトに必要な項目の名前と型を決めます。 -->
