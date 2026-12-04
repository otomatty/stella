---
sourceRefs: [SRC-typescriptbook-statements-switch, SRC-typescriptbook-statements-switch-fallthrough, SRC-mdn-js-switch-20261130]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 閲覧室コードに 99 を渡すと、どこから実行されますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-default -->

閲覧室コードは `number` 型で受け取り、`case 21:` と `case 34:`、`default:` を用意しています。

- A. 最初に書いた `case 21:` の直後
- B. 最後の候補の `case 34:` の直後
- C. 候補にない値を扱う `default:` の直後

<details>
<summary>解答</summary>

**C** — 99 は 21 とも 34 とも一致しないので、`default:` の直後から実行します。最初と最後の `case` は、それぞれ 21 と 34 に一致したときの開始位置です。

</details>

### Q2. 紙の申込書を選ぶと、どの案内が返りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-shared-cases -->

`applyGuide("paper")` では、処理が空の `case "paper":` に一致します。次の `case "desk":` には `return "受付へ";` があります。ウェブ申請は「送信ページ」を返します。

- A. 窓口申請と同じ「受付へ」
- B. ウェブ申請と同じ「送信ページ」
- C. 空の case なので戻り値なし

<details>
<summary>解答</summary>

**A** — 空の `case` に一致すると、すぐ下の処理まで進みます。「受付へ」を返した時点で関数が終わるので、ウェブ申請の案内には進みません。空の `case` に関数を終える働きはありません。

</details>

### Q3. 延長の残り日数を入れた変数は、どこで使えますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-case-block -->

`remainingDays` は `case "extend":` の波かっこの内側で `const` を使って宣言しています。

- A. 同じ switch 内のすべての case
- B. 宣言した case の波かっこの内側
- C. switch の閉じ波かっこよりあと

<details>
<summary>解答</summary>

**B** — `const` で宣言した変数を使える範囲は、その宣言を囲むブロックの内側です。別の `case` や `switch` のあとの行は、そのブロックの外です。

</details>

### Q4. 本の返却先に「へ返却」を付ける行まで進むのはどの場合ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-switch-break -->

返却先は `switch` の中で選び、「へ返却」を付ける共通の行は `switch` のあとにあります。

- A. 本の case から return で棚の名前を返す
- B. 本の case で先に break し、そのあとに棚の名前を入れる
- C. 本の case で棚の名前を入れて break する

<details>
<summary>解答</summary>

**C** — 棚の名前を入れてから `break` すると、続く共通の行でその名前を使えます。棚の名前を `return` すると、その場で関数が終わります。代入より先に `break` すると、棚の名前が決まらないまま共通の行に移ります。

</details>
