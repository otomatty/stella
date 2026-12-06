---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-readonly-modifier-in-interfaces, SRC-typescriptbook-object-oriented-interface-interface-inheritance, SRC-typescriptbook-object-oriented-interface-interface-vs-type-alias, SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptbook-object-oriented-interface-implementing-interfaces]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. SeatLocation 型の値に対してできる操作はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-readonly-property -->

`SeatLocation` の項目は `readonly roomCode: string` です。`seatLocation` はこの型で、`roomCode` の値は `"R2"` です。

- A. `roomCode` に `"R3"` を入れる
- B. `roomCode` の `"R2"` を読む
- C. `roomCode` に `"R2"` を入れ直す

<details>
<summary>解答</summary>

**B** — `readonly` の項目は読み取れます。この型を通して値を代入すると、同じ値を入れ直す場合も型エラーになります。

</details>

### Q2. ReservedLocation 型の値に必要な項目はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-interface-extends -->

`SeatLocation` には `roomCode` があります。`ReservedLocation extends SeatLocation` は `reservedUntil` を足します。

- A. `roomCode` だけが必要
- B. `reservedUntil` だけが必要
- C. `roomCode` と `reservedUntil` が必要

<details>
<summary>解答</summary>

**C** — 元の型の `roomCode` を引き継ぎ、宣言で足した `reservedUntil` も持ちます。

</details>

### Q3. ServiceKind に名前を付けるにはどの宣言を使いますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-interface-or-type -->

`ServiceKind` は `"貸出" | "返却"` というユニオン型です。手続きの種類を表します。

- A. `type` で宣言する
- B. `interface` で宣言する
- C. `class` で宣言する

<details>
<summary>解答</summary>

**A** — `type ServiceKind = "貸出" | "返却";` と書けます。`interface` はオブジェクトの形を表し、`class` ではインスタンスを作るための定義を書きます。

</details>
