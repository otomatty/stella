---
sourceRefs: [SRC-typescriptbook-statements-if-else, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-return-20261119, SRC-mdn-js-logical-and-20261119, SRC-typescriptbook-statements-ternary-operator]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 延滞が 30 日のとき、窓口への連絡を案内するにはどう並べますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-first-match -->

延滞が 7 日以上なら返却をお願いし、30 日以上なら窓口への連絡を案内します。どちらの分岐も案内を返した時点で関数を終えます。

- A. 7 日以上を先に、30 日以上を後で調べる
- B. 30 日以上を先に、7 日以上を後で調べる
- C. 7 日ちょうどと 30 日ちょうどだけを調べる

<details>
<summary>解答</summary>

**B** — 30 日以上は先に窓口の案内を返します。7 日以上を先に調べると、30 日もそこで返却のお願いを返します。ちょうどの日数だけを調べると、31 日などが抜けます。

</details>

### Q2. 閲覧席の終了時刻が 17 時のとき、どの組が利用可能ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-bounded-range -->

閲覧席は 9 時から利用でき、17 時ちょうどに利用が終わります。

- A. 8 時と 9 時
- B. 16 時と 17 時
- C. 9 時と 16 時

<details>
<summary>解答</summary>

**C** — 開始する 9 時は含まれ、16 時は終了時刻より前です。8 時は開始前で、17 時には利用が終わっています。

</details>

### Q3. 閉室中に予約の条件を調べないのはなぜですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-dependent-choice -->

```ts
// 開室しているかと予約があるかで案内を選ぶ
function pickupNotice(isRoomOpen: boolean, hasHold: boolean): string {
  // 閉室中は閉室の案内を返す
  if (!isRoomOpen) {
    return "閉室中です";
  }
  // 開室中は予約に合う案内を返す
  return hasHold ? "予約本を受け取れます" : "予約はありません";
}
// 閉室中に予約ありで来た場合を確かめる
console.log(pickupNotice(false, true));
// => 閉室中です
```

- A. 閉室の案内を返した時点で関数が終わるから
- B. 閉室中は予約の値を自動で false に変えるから
- C. 予約ありのときは後ろの return を飛ばすから

<details>
<summary>解答</summary>

**A** — 閉室中は最初の return で関数が終わります。予約の値はそのままで、後ろの行に進むかどうかは開室しているかで決まります。

</details>
