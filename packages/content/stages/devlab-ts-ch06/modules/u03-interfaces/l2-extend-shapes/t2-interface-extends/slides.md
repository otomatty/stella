---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-interface-inheritance, SRC-typescriptlang-handbook-interfaces-20261206]
id: 3-2-2
title: 必要な項目を足す
takeaway: "インターフェースを extends で継承すると、元の項目を引き継いで必要な項目を足せます。"
introduces: []
requires: [インターフェース, extends]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-2 必要な項目を足す

<!-- ノート: 町の図書室の閲覧席には、予約済みの席もあります。 -->

---

# 予約席には期限も表示する

通常の席の案内には部屋コードを使います。予約席の画面では、部屋コードに加えて期限の時刻を表示します。

<!-- ノート: 部屋コードの約束はすでに SeatLocation にあります。予約席にもその約束を使います。 -->

---

# 覚えること

インターフェースを extends で継承すると、元の項目を引き継いで必要な項目を足せます。

<!-- ノート: 新しい型の名前のあとに extends と元の型の名前を書きます。波かっこの中には予約期限を足します。 -->

---

# 予約席の型に期限を足す

```ts
interface SeatLocation {
  roomCode: string;
}

interface ReservedLocation extends SeatLocation {
  reservedUntil: number;
}
const reservation: ReservedLocation = { roomCode: "R2", reservedUntil: 18 };
console.log(reservation.roomCode); // => R2
console.log(reservation.reservedUntil); // => 18
```

<!-- ノート: 予約席には、元の型にあった roomCode と、新しく宣言した reservedUntil が必要です。R2 の予約期限は 18 時と読み取れます。 -->

---

# 予約席に必要な二つの項目を確かめる

| 項目 | 宣言した型 | この例の値 |
| --- | --- | --- |
| `roomCode` | `SeatLocation` | `"R2"` |
| `reservedUntil` | `ReservedLocation` | `18` |

参考資料は[サバイバルTypeScriptの「インターフェースの継承」](https://typescriptbook.jp/reference/object-oriented/interface/interface-inheritance#プロパティを追加する)です。説明とコード例は教材用に作成しています。

<!-- ノート: 部屋コードの宣言は SeatLocation に一度書きます。ReservedLocation を使う場所では、二つとも読み取れます。 -->

---

<!-- _class: summary -->
# まとめ

インターフェースを extends で継承すると、元の項目を引き継いで必要な項目を足せます。

<!-- ノート: インターフェースを extends で継承すると、元の項目を引き継いで必要な項目を足せます。 -->
