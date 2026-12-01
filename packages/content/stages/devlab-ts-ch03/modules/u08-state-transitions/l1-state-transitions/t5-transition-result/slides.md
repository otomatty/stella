---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-type-alias]
id: 8-1-5
title: 移れないときは失敗を返す
takeaway: "状態を変えられなければ失敗の案内を、変えられれば次の状態を、結果の型で返せます。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み","Result 型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-5 移れないときは失敗を返す

<!-- ノート: 取り寄せ待ちの予約を、受け取り可能に変えます。変更できなかった場合には、その理由も結果として返します。 -->

---

# 予約を変更できない理由も返したい

取り寄せ待ちの予約を、棚で受け取れる状態に進めます。すでに準備済みの場合は、変更できない理由を呼び出し元に知らせたいところです。

<!-- ノート: すでに準備済みの予約を渡されたとき、元の値を返すだけでは理由を伝えられません。呼び出し元が案内を出せるように、失敗の情報を持たせます。 -->

---

# 覚えること

状態を変えられなければ失敗の案内を、変えられれば次の状態を、結果の型で返せます。

<!-- ノート: 成功と失敗を表す型に、予約の状態を組み合わせます。ok が true なら予約を、false なら案内文を持つ結果を返します。 -->

---

# 待機中の予約に受け取り棚を割り当てる

```ts
// 取り寄せを待っている予約の型
type WaitingReservation = { phase: "waiting"; bookTitle: string };
// 棚から受け取れる予約の型
type ReadyReservation = { phase: "ready"; bookTitle: string; shelf: string };
// 予約はどちらかの状態を取る
type Reservation = WaitingReservation | ReadyReservation;
// 成功は予約、失敗は案内文を持つ
type ReservationChange = { ok: true; reservation: Reservation } | { ok: false; message: string };
// 待機中の予約だけを準備済みにする
function prepareReservation(reservation: Reservation, shelf: string): ReservationChange {
  // 対象外の状態なら理由を返す
  if (reservation.phase !== "waiting") {
    return { ok: false, message: "すでに受け取り可能です" };
  }
  // 待機中の情報を写して次の状態を作る
  return {
    ok: true,
    reservation: { ...reservation, phase: "ready", shelf },
  };
}
// 変更できたかを表示する
console.log(prepareReservation({ phase: "waiting", bookTitle: "海の図鑑" }, "C-2").ok);
// => true
```

<!-- ノート: 最初の if は、待機中ではない予約に失敗の案内を返します。待機中なら題名を写し、phase を ready にして棚を足します。今回は待機中の予約を渡しているので、結果の ok は true です。 -->

---

# 変更の成功を確かめず予約の題名を読むと

```ts
// 取り寄せを待っている予約の型
type WaitingReservation = { phase: "waiting"; bookTitle: string };
// 棚から受け取れる予約の型
type ReadyReservation = { phase: "ready"; bookTitle: string; shelf: string };
// 予約はどちらかの状態を取る
type Reservation = WaitingReservation | ReadyReservation;
// 成功と失敗を表す型
type ReservationChange = { ok: true; reservation: Reservation } | { ok: false; message: string };
// 成功かどうかを確認せずに予約を読もうとする
function changedTitle(result: ReservationChange): string {
  return result.reservation.bookTitle;
  // エラー: Property 'reservation' does not exist on type 'ReservationChange'.
  // Property 'reservation' does not exist on type '{ ok: false; message: string; }'.
}
```

結果を使う側も `ok` を確かめます。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

説明とコード例は教材用に作成しています。

<!-- ノート: 失敗の結果には reservation がないので、いきなり題名を読むとエラーになります。先に ok を確かめ、成功した場合だけ予約を読みます。失敗した場合は message の案内文を使います。 -->

---

<!-- _class: summary -->
# まとめ

状態を変えられなければ失敗の案内を、変えられれば次の状態を、結果の型で返せます。

<!-- ノート: 状態を変えられなければ失敗の案内を、変えられれば次の状態を、結果の型で返せます。 -->
