---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-type-alias]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 使用中の席に別の会員を割り当てられないとき、occupySeat は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-transition -->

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

- A. 会員番号を書き換えた元の席
- B. 空席の新しいオブジェクト
- C. 受け取った席をそのまま

<details>
<summary>解答</summary>

**C** — 変えられない場合は受け取った値を返します。会員番号を上書きしません。

</details>

### Q2. 返却済みの LibraryLoan を先に return したあとは、何ができますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-carry-value -->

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

- A. 貸出中の remainingDays を読んで次の値を計算できる
- B. 返却済みの値に remainingDays が自動で追加される
- C. 元のオブジェクトを必ず書き換える必要がある

<details>
<summary>解答</summary>

**A** — 残った型は貸出中の形です。その状態の値を読んで、新しいオブジェクトを作れます。

</details>

### Q3. 貸出中の記録を返却済みにするとき、題名だけを引き継ぐのはなぜですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-keep-common -->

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

- A. 題名も残り日数も自動で消えるから
- B. 題名は共通で必要だが、返却済みには残り日数が不要だから
- C. スプレッドが常に型エラーになるから

<details>
<summary>解答</summary>

**B** — 残す情報を明示すると、次の状態で不要なプロパティを持ち越しません。型注釈が実行時の値を削るわけではありません。

</details>

### Q4. 取り寄せ待ちか受け取り可能のどちらかを表す型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-named-states -->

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

- A. WaitingReservation & ReadyReservation
- B. WaitingReservation | ReadyReservation
- C. ReadyReservation[]

<details>
<summary>解答</summary>

**B** — 状態の候補は | でつなぎます。& は両方の条件を同時に満たす型なので、この状態の選択には使いません。

</details>

### Q5. ReservationChange の結果から予約の題名を読む前に、何を確かめますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-transition-result -->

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

- A. result.ok が true かどうか
- B. result.message が空文字列かどうか
- C. 予約が必ずあると考えて、そのまま読む

<details>
<summary>解答</summary>

**A** — 失敗の形には reservation がありません。ok を確かめて成功の型に絞ってから読みます。

</details>
