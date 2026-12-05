---
sourceRefs: [SRC-mdn-js-array-pop-20261205, SRC-mdn-js-closures-20261205, SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-nullish-coalescing-assignment-20261205]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 地図、詩集の順で入った配列に `pop()` を使うと、最初に何が起きますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-pop-last -->

返却箱の中身を `["地図", "詩集"]` で表します。

- A. 詩集が返り、地図が残る
- B. 地図が返り、詩集が残る
- C. 詩集が返り、両方が残る

<details>
<summary>解答</summary>

**A** — `pop()` は末尾の詩集を返して元の配列から消します。先頭の地図を選ぶことも、二つとも残しておくこともありません。

</details>

### Q2. 幅の記録が 0 のとき、同じ棚札が来たら何をしますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-cache-by-key -->

入力ごとに幅を保存し、未登録かどうかを `undefined` で判定します。

- A. 幅をもう一度計算する
- B. 未登録と判断して終了する
- C. 保存した 0 を返す

<details>
<summary>解答</summary>

**C** — 0 は保存済みの数値です。`undefined` とは異なるので、未登録の分岐を通らず、再計算もしません。

</details>

### Q3. 3 つの窓口を順に案内すると、4 回目の添字はいくつですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-cycle-index -->

`turn` は 0 から始まり、案内のたびに 1 ずつ増えます。添字は `turn % 3` です。

- A. 3
- B. 0
- C. 1

<details>
<summary>解答</summary>

**B** — 4 回目に使う `turn` は 3 です。3 を 3 で割った余りは 0 なので、添字は `turn` の 3 や、商の 1 ではありません。

</details>

### Q4. `east(3)` の中では、共通の表示処理をどう呼びますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-bind-first-argument -->

`const east = bindRoom(labelFor, "東");` で部屋を固定しています。

- A. `labelFor("東", 3)`
- B. `labelFor("東", 8)`
- C. `labelFor("西", 3)`

<details>
<summary>解答</summary>

**A** — 部屋は固定した「東」、棚番号は今回渡した 3 です。番号に 8 を使うのは 8 を渡したときで、部屋は「西」に入れ替わりません。

</details>

### Q5. 保存した案内が空文字列なら、`notice ??= readNotice()` は何をしますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-nullish-assignment -->

この式の左辺 `notice` に `""` が入っています。

- A. 右の関数を呼び、結果を入れる
- B. 右の関数を呼び、空文字列を残す
- C. 右の関数を呼ばず、空文字列を残す

<details>
<summary>解答</summary>

**C** — `??=` が右の式を実行するのは、左が `null` か `undefined` のときだけです。空文字列なら右を呼ばず、代入も行いません。

</details>
