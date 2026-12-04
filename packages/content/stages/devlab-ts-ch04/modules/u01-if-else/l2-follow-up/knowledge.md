---
sourceRefs: [SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-logical-or-20261119, SRC-typescriptbook-statements-if-else, SRC-mdn-js-subtraction-assignment-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 20 時から翌朝 7 時の直前まで、返却口を使えるのはどの組ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-across-midnight -->

時刻は 0 から 23 までの整数です。

- A. 19 時と 6 時
- B. 20 時と 7 時
- C. 20 時と 6 時

<details>
<summary>解答</summary>

**C** — 20 時は夜の区間の開始で、6 時は朝の区間に入ります。19 時は開始前で、7 時には受付が終わっています。

</details>

### Q2. この図書室で、貸出中の冊数と比べるタイミングはいつですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-choose-then-use -->

一般会員の上限は 5 冊、臨時会員の上限は 2 冊です。どちらの会員でも、貸出中の冊数と上限を比べる処理は 1 か所に書きます。

- A. 会員区分に応じた上限を入れたあと
- B. 会員区分に応じた上限を入れる前
- C. 一般会員の上限を入れた分岐の中

<details>
<summary>解答</summary>

**A** — どちらの分岐でも上限を入れてから、外の共通の処理に進みます。分岐より前では上限が決まらず、一般会員の分岐の中では臨時会員が比較まで進めません。

</details>

### Q3. 貸出中の 5 冊から、返却された 2 冊を引いて同じ変数に保存する行はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-subtract-assignment -->

貸出中の冊数を `borrowedCopies`、返却済みの冊数を `returnedCopies` とします。

- A. `returnedCopies -= borrowedCopies;`
- B. `borrowedCopies -= returnedCopies;`
- C. `borrowedCopies - returnedCopies;`

<details>
<summary>解答</summary>

**B** — 左の borrowedCopies に 5 から 2 を引いた 3 が入ります。左に returnedCopies を置くと、更新先が返却の冊数になります。引き算だけでは貸出中の冊数は変わりません。

</details>
