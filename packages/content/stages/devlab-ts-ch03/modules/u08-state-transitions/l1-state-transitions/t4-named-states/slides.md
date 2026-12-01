---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-literal-types]
id: 8-1-4
title: 状態ごとに名前を付けてつなぐ
takeaway: "状態ごとの型に名前を付け、| でつなぐと、状態全体を表す型になります。"
introduces: []
requires: ["判別可能なユニオン型","ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-4 状態ごとに名前を付けてつなぐ

<!-- ノート: 取り寄せ待ちと受け取り可能の予約を、別々の型で表します。その二つをつないで、予約全体の型を作ります。 -->

---

# 予約の状態ごとに必要な情報を分ける

予約には「取り寄せ待ち」と「受け取り可能」があります。それぞれで必要な情報が違うため、状態ごとの形を分けて読みたいところです。

<!-- ノート: 予約にはどちらも題名が必要ですが、受け取り用の棚は準備できた状態だけが持ちます。二つの形を区別しておくと、どの情報が必要なのか読み取りやすくなります。 -->

---

# 覚えること

状態ごとの型に名前を付け、| でつなぐと、状態全体を表す型になります。

<!-- ノート: 状態ごとに名前を付けた型も、縦棒でつなげます。Reservation は、待機中か受け取り可能のどちらかを表すユニオン型です。 -->

---

# 受け取り可能なら予約の棚を案内する

```ts
// 取り寄せを待っている予約の型
type WaitingReservation = { phase: "waiting"; bookTitle: string };
// 棚から受け取れる予約の型
type ReadyReservation = { phase: "ready"; bookTitle: string; shelf: string };
// 予約はどちらかの状態を取る
type Reservation = WaitingReservation | ReadyReservation;
// 状態全体の型で予約を受け取る
function reservationNotice(reservation: Reservation): string {
  // ready のときだけ棚を案内する
  return reservation.phase === "ready" ? reservation.shelf : "取り寄せ待ち";
}
// 棚を持つ状態を渡す
console.log(reservationNotice({ phase: "ready", bookTitle: "海の図鑑", shelf: "C-2" }));
// => "C-2"
```

<!-- ノート: reservationNotice は、どちらの状態の予約も受け取ります。phase が ready なら棚を読み、それ以外では取り寄せ待ちと返します。今回は ready の予約なので、棚の C-2 が表示されます。 -->

---

# 受け取り可能な予約に待機中を入れると

```ts
// 取り寄せを待っている予約の型
type WaitingReservation = { phase: "waiting"; bookTitle: string };
// 棚から受け取れる予約の型
type ReadyReservation = { phase: "ready"; bookTitle: string; shelf: string };
// 予約はどちらかの状態を取る
type Reservation = WaitingReservation | ReadyReservation;
// 受け取り可能な状態に、待機中の値を入れようとする
const readyReservation: ReadyReservation = { phase: "waiting", bookTitle: "海の図鑑", shelf: "C-2" };
// エラー: Type '"waiting"' is not assignable to type '"ready"'.
```

状態を表す `phase` には、それぞれ決まったリテラル型を使います。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

説明とコード例は教材用に作成しています。

<!-- ノート: ReadyReservation の phase は ready と決まっています。waiting を入れると、そのリテラル型に合わずエラーになります。受け取り可能な予約を作るなら、phase を ready に直します。 -->

---

<!-- _class: summary -->
# まとめ

状態ごとの型に名前を付け、| でつなぐと、状態全体を表す型になります。

<!-- ノート: 状態ごとの型に名前を付け、縦棒でつなぐと、状態全体を表す型になります。 -->
