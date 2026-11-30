---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-type-alias]
---

# レッスン8-1 状態に合わせて次の値を作る

## このレッスンの目標

- [ ] 元の値を変えずに次の状態を作れる
- [ ] 次の状態に必要な値を計算し、共通の情報を引き継げる
- [ ] 状態を変えられたかを成功・失敗の戻り値で表せる

## 8-1-1 次の状態のオブジェクトを返す

> **状態を変えられるときは新しいオブジェクトを作り、変えられないときは元の値を返します。**

図書室の閲覧席を会員に割り当てます。空席なら使えますが、使用中の席を別の会員に渡してはいけません。

`phase` を比べて現在の状態を確かめます。空席なら、会員番号を持つ使用中の値を新しく作ります。すでに使用中なら、受け取った席をそのまま返します。これは、種類を見分けて値を作る 4-1-5 の書き方の組み合わせです。

```ts
// 空席と使用中では持つ情報が違う
type ReadingSeat = { phase: "free" } | { phase: "taken"; memberCode: string };
// 空席のときだけ会員を割り当てる
function occupySeat(seat: ReadingSeat, memberCode: string): ReadingSeat {
  // 空席なら次の状態を作り、使用中なら元の値を返す
  return seat.phase === "free" ? { phase: "taken", memberCode } : seat;
}
// 空席から使用中になることを確かめる
console.log(occupySeat({ phase: "free" }, "M-21").phase);
// => "taken"
```

次は型が合わない例です。

```ts
// 空席と使用中では持つ情報が違う
type ReadingSeat = { phase: "free" } | { phase: "taken"; memberCode: string };
// 使用中なのに会員番号を持たない状態を返そうとする
function invalidSeat(): ReadingSeat {
  return { phase: "taken" };
  // エラー: Type '{ phase: "taken"; }' is not assignable to type 'ReadingSeat'.
  // Property 'memberCode' is missing in type '{ phase: "taken"; }' but required in type '{ phase: "taken"; memberCode: string; }'.
}
```

`phase` と、その状態に必要な情報をそろえます。`phase` だけを元のオブジェクトに代入しても、必要な情報はそろいません。新しい値を作って返せば、呼び出し元が持つ元の席も変えずに済みます。

```ts
// 空席と使用中では持つ情報が違う
type ReadingSeat = { phase: "free" } | { phase: "taken"; memberCode: string };
// 空席だけを使用中にする
function occupySeat(seat: ReadingSeat, memberCode: string): ReadingSeat {
  // 使用中の値はそのまま返す
  return seat.phase === "free" ? { phase: "taken", memberCode } : seat;
}
// すでに使われている席を用意する
const occupiedSeat: ReadingSeat = { phase: "taken", memberCode: "M-21" };
// 別の会員を指定しても、同じオブジェクトが返る
console.log(occupySeat(occupiedSeat, "M-38") === occupiedSeat);
// => true
```

このあと、q08 の問1〜問7を解きます。

## 8-1-2 前の状態の値から次の状態を作る

> **状態を確かめたあとで元の値を読み、計算した値を持つ次の状態を作れます。**

貸出中の本について、残り5日に3日を足して延長します。返却済みの本には、延長する残り日数がありません。

返却済みの場合を先に返すと、その先では貸出中の型だけが残ります。そこで `remainingDays` を読み、延長日数を加えます。計算した値を新しいオブジェクトに入れるため、元の残り日数は変わりません。

```ts
// 貸出中のときだけ残り日数を持つ
type LibraryLoan = { phase: "returned" } | { phase: "lent"; remainingDays: number };
// 貸出中の本だけ日数を延ばす
function extendLibraryLoan(loan: LibraryLoan, extraDays: number): LibraryLoan {
  // 日数のない状態はそのまま返す
  if (loan.phase === "returned") {
    return loan;
  }
  // 元の残り日数から次の値を作る
  return { phase: "lent", remainingDays: loan.remainingDays + extraDays };
}
// 計算した値を持つ新しい状態を表示する
console.log(extendLibraryLoan({ phase: "lent", remainingDays: 5 }, 3));
// => { phase: "lent", remainingDays: 8 }
```

次は型が合わない例です。

```ts
// 貸出中のときだけ残り日数を持つ
type LibraryLoan = { phase: "returned" } | { phase: "lent"; remainingDays: number };
// 状態を確かめずに日数を読もうとする
function uncheckedDays(loan: LibraryLoan): number {
  return loan.remainingDays;
  // エラー: Property 'remainingDays' does not exist on type 'LibraryLoan'.
  // Property 'remainingDays' does not exist on type '{ phase: "returned"; }'.
}
```

返却済みの形には `remainingDays` がありません。計算する前に状態を確かめます。計算結果に応じて状態を分けたい場合も、まず値を求めてから条件で返す形を選べます。

```ts
// 貸出中のときだけ残り日数を持つ
type LibraryLoan = { phase: "returned" } | { phase: "lent"; remainingDays: number };
// 残り日数を短縮し、1日未満になる変更は受け付けない
function reduceLoanDays(loan: LibraryLoan, fewerDays: number): LibraryLoan {
  // 返却済みの記録は変えない
  if (loan.phase === "returned") {
    return loan;
  }
  // 貸出中なので残り日数を読める
  const remainingDays = loan.remainingDays - fewerDays;
  // 計算結果から返す形を選ぶ
  return remainingDays <= 0 ? loan : { phase: "lent", remainingDays };
}
// 5日から2日短くした場合を確認する
console.log(reduceLoanDays({ phase: "lent", remainingDays: 5 }, 2));
// => { phase: "lent", remainingDays: 3 }
```

このあと、q08 の問8〜問13を解きます。

## 8-1-3 どの状態にもある値を引き継ぐ

> **状態を変えるときは、共通の値と次の状態で必要な値だけを新しいオブジェクトへ写します。**

本を返却しても、どの本の記録かは残す必要があります。一方、貸出中の残り日数は返却済みの記録には要りません。

どちらの状態にも `bookTitle` があるので、題名は引き継げます。返却時には `phase: "returned"` と `bookTitle: loan.bookTitle` を書いて新しい値を作ります。不要になった `remainingDays` は写しません。

```ts
// 本の題名はどちらの状態にも残す
type TitledLoan =
  | { phase: "returned"; bookTitle: string }
  | { phase: "lent"; bookTitle: string; remainingDays: number };
// 題名を残して返却済みにする
function returnLibraryBook(loan: TitledLoan): TitledLoan {
  // 返却済みなら元の値を使う
  if (loan.phase === "returned") {
    return loan;
  }
  // 次の状態に必要なプロパティだけを写す
  return { phase: "returned", bookTitle: loan.bookTitle };
}
// 返却後に残る情報を表示する
console.log(returnLibraryBook({ phase: "lent", bookTitle: "海の図鑑", remainingDays: 5 }));
// => { phase: "returned", bookTitle: "海の図鑑" }
```

次は型が合わない例です。

```ts
// 本の題名はどちらの状態にも残す
type TitledLoan =
  | { phase: "returned"; bookTitle: string }
  | { phase: "lent"; bookTitle: string; remainingDays: number };
// 題名を写し忘れた返却済みの値を返そうとする
function missingLoanTitle(): TitledLoan {
  return { phase: "returned" };
  // エラー: Type '{ phase: "returned"; }' is not assignable to type 'TitledLoan'.
  // Property 'bookTitle' is missing in type '{ phase: "returned"; }' but required in type '{ phase: "returned"; bookTitle: string; }'.
}
```

どの状態にも必要な題名を忘れると型エラーになります。反対に、`{ ...loan, phase: "returned" }` とすべて写すと、実行時には不要な日数も残ります。型が受け入れた場合でも余分な情報を消してはくれません。次の状態で必要な情報だけを書きます。

このあと、q08 の問14〜問20を解きます。

## 8-1-4 状態ごとに名前を付けてつなぐ

> **状態ごとの型に名前を付け、| でつなぐと、状態全体を表す型になります。**

予約には「取り寄せ待ち」と「受け取り可能」があります。それぞれで必要な情報が違うため、状態ごとの形を分けて読みたいところです。

`WaitingReservation` は待っている予約、`ReadyReservation` は棚を持つ予約です。それぞれの型を `|` でつなぎ、全体に `Reservation` という名前を付けます。既習の型エイリアスとユニオン型を組み合わせた書き方です。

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

次は型が合わない例です。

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

状態を表す `phase` には、それぞれ決まったリテラル型を使います。全体の `Reservation` を受け取る関数でも、`phase` を確かめれば対応する状態の情報を読めます。

ここでは型の組み立てを確認します。総合問題は、状態を変えた結果まで返せるようになってから解きます。

## 8-1-5 移れないときは失敗を返す

> **状態を変えられなければ失敗の案内を、変えられれば次の状態を、結果の型で返せます。**

取り寄せ待ちの予約を、棚で受け取れる状態に進めます。すでに準備済みの場合は、変更できない理由を呼び出し元に知らせたいところです。

5-1 で使った成功・失敗の形に、状態の型を組み合わせます。失敗は `ok: false` と `message`、成功は `ok: true` と `reservation` を持ちます。変更できない場合を先に返すと、その先で待機中の情報を使えます。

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

次は型が合わない例です。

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

結果を使う側も `ok` を確かめます。成功時には予約を、失敗時には案内文を読めます。元の値を返す 8-1-1 の形では変更できなかった理由を持てませんが、この形なら呼び出し元に理由を渡せます。スプレッドで写してよいのは、次の状態にも必要な情報です。不要な情報を落とす場合は 8-1-3 と同じく、残すものだけ明示します。

```ts
// 取り寄せを待っている予約の型
type WaitingReservation = { phase: "waiting"; bookTitle: string };
// 棚から受け取れる予約の型
type ReadyReservation = { phase: "ready"; bookTitle: string; shelf: string };
// 予約はどちらかの状態を取る
type Reservation = WaitingReservation | ReadyReservation;
// 成功と失敗を表す型
type ReservationChange = { ok: true; reservation: Reservation } | { ok: false; message: string };
// 結果を確認して案内文にする
function reservationFeedback(result: ReservationChange): string {
  // 失敗のときは案内文をそのまま返す
  if (!result.ok) {
    return result.message;
  }
  // 成功のときだけ予約を読める
  return result.reservation.bookTitle + "の準備ができました";
}
// 失敗の理由を表示する
console.log(reservationFeedback({ ok: false, message: "すでに受け取り可能です" }));
// => "すでに受け取り可能です"
```

このあと、q08 の総合問題を解きます。日時は 3-2-4、定数から表示名を読む書き方は 7-2 を振り返ってください。

## もっと知りたい人へ

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

説明とコード例は教材用に作成しています。

[知識問題で確かめる](knowledge.md)
