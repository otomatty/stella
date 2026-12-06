---
sourceRefs: [SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-function-expression, SRC-typescriptbook-functions-arrow-functions]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 関数宣言で戻り値の型を書く位置はどこですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-declaration -->

`function minutesLeft(used: number): number` は、使った分数から残り時間を求めます。

- A. 引数の名前 `used` の直後
- B. 引数の閉じかっこ `)` の直後
- C. 関数の名前 `minutesLeft` の直後

<details>
<summary>解答</summary>

**B** — 引数の名前の直後は、受け取る値の型を書く位置です。閉じかっこの直後に、返す値の型を書きます。関数の名前の直後には、引数を囲む開きかっこを書きます。

</details>

### Q2. 変数に入れた関数式で、残り時間を求める呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-expression -->

利用済みの 35 分を渡します。関数式は `const minutesLeft = function (used: number): number { ... };` の形で定義されています。

- A. `function(35)`
- B. `used(35)`
- C. `minutesLeft(35)`

<details>
<summary>解答</summary>

**C** — `function` は関数を作るキーワードです。`used` は呼び出したときに値を受け取る引数の名前です。関数を入れた変数 `minutesLeft` の名前で呼ぶと、35 が `used` に渡ります。

</details>

### Q3. このアロー関数に戻り値の型を書く位置はどこですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-arrow-expression -->

`const minutesLeft = (used: number) => 60 - used;` に、残り時間を表す `number` を明記します。

- A. 引数の閉じかっこと `=>` の間
- B. `=>` と引き算の式の間
- C. 引き算の式とセミコロンの間

<details>
<summary>解答</summary>

**A** — `(used: number): number =>` と書きます。`=>` の直後からは本体の式なので、その先に戻り値の型は書きません。引き算の式の値がそのまま返ります。

</details>

### Q4. 枠をちょうど使い切ったとき、どの行で関数が終わりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-arrow-block -->

`minutesLeft(60)` を呼び出します。ブロック本体には `if (used >= 60)` があり、その中で `return 0;`、最後に `return 60 - used;` と書いています。

- A. `if (used >= 60)` の条件を調べる行
- B. `if` の中の `return 0;` の行
- C. 最後の `return 60 - used;` の行

<details>
<summary>解答</summary>

**B** — 条件を調べると、60 は 60 以上なので `if` の中へ進みます。`return 0;` で値を返して関数が終わるので、最後の引き算には進みません。

</details>

### Q5. 1.5 時間の予約で、枠の計算に渡す値はどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-common-unit -->

`seatQuarters(1.5, "hour")` を呼び出します。枠の数を求める `toQuarterHours` は、利用時間を分で受け取ります。

- A. 入力の時間数である 1.5
- B. 計算後の枠の数である 6
- C. 分に換算した値である 90

<details>
<summary>解答</summary>

**C** — 1.5 は時間単位の入力です。6 は最後に求める枠の数です。先に 1.5 時間を 90 分に換算し、その 90 を `toQuarterHours` に渡すと 6 が返ります。

</details>
