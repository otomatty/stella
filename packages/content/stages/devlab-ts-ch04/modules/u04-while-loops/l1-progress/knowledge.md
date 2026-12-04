---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-mdn-js-division-assignment-20261204, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-statements-for-of]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 冊数が 0 のときと 9 のとき、どの値を返しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-no-progress, t2-divide-assignment -->

箱が空ならループの前に 0 を返します。それ以外は、3 で割り切れる間、`copiesPerCart /= 3` で冊数を更新します。

- A. 0 冊なら 0、9 冊なら 1
- B. 0 冊なら 0、9 冊なら 3
- C. 0 冊なら 0、9 冊なら 9

<details>
<summary>解答</summary>

**A** — 0 はループに入ると割っても変わらないので、先に返します。9 は最初の除算代入で 3 に変わり、3 も割り切れるので 1 に変わります。1 で条件が成り立たなくなります。

</details>

### Q2. あと 1 冊載せられるかを調べる条件はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-next-value-limit -->

今の重さを `totalKg`、耐荷重を `limitKg` とします。1 冊は 2 kg で、耐荷重ちょうどまで載せられます。

- A. `totalKg < limitKg`
- B. `totalKg + 2 <= limitKg`
- C. `totalKg + 2 < limitKg`

<details>
<summary>解答</summary>

**B** — 2 kg を足した合計を比較し、上限と同じ値も許します。今の重さだけを比べると載せたあとで上限を超えることがあり、`<` では上限ちょうどの冊数まで載せられません。

</details>

### Q3. 整理番号の値が 25 のとき、右端に 6 を足す式はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-append-digit -->

今の値は `label` に、次の 1 桁は `digit` に入っています。

- A. `label + digit`
- B. `digit * 10 + label`
- C. `label * 10 + digit`

<details>
<summary>解答</summary>

**C** — 25 を 10 倍して右端に空きを作り、6 を足して 256 にします。そのまま足すと 31 です。6 を 10 倍して足すと 85 になります。

</details>

### Q4. 最初に番号 41 が使用中だと分かったら、次に何をしますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t5-predicate-loop -->

空き番号を探すループの条件は `isHoldUsed(candidate)` です。今の候補は 41 で、関数は `true` を返しました。

- A. 41 のまま同じ番号を返す
- B. 42 に進めて使用中か調べる
- C. 42 に進めてその番号を返す

<details>
<summary>解答</summary>

**B** — 41 は使用中なので候補を 42 に進め、次の条件で 42 を調べます。41 は割り当てられず、42 が空いているかは調べるまで分かりません。

</details>
