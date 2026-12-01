---
sourceRefs: [SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-type-alias]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `memberCode: string | number` という引数に渡せる値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-union-parameter -->

- A. `28` と `"R-8"`
- B. `28` と `true`
- C. `"R-8"` と `undefined`

<details>
<summary>解答</summary>

**A** — ユニオン型に挙げた文字列と数値を受け取れます。真偽値や undefined は含まれません。

</details>

### Q2. 数値の分岐で return したあと、残りの memberCode に toLowerCase() を使える理由はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-typeof-narrowing -->

- A. typeof が数値を文字列に変換したから
- B. 数値の呼び出しはそこで終わり、残りは文字列だから
- C. return がすべての引数を文字列にするから

<details>
<summary>解答</summary>

**B** — return の後ろに進む経路には数値が残らないため、文字列の操作を使えます。

</details>

### Q3. 戻り値の型が `"紙の会員証" | "電子の会員証"` の関数から返せる値はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-return-literal-union -->

- A. 任意の string
- B. `"会員カード"`
- C. `"電子の会員証"`

<details>
<summary>解答</summary>

**C** — リテラル型のユニオンに並べた値だけを返せます。

</details>

### Q4. `type MemberId = string | number;` の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-union-alias -->

- A. 文字列か数値という型に別名を付ける
- B. 数値を文字列に変える関数を作る
- C. 新しい会員番号の値を作る

<details>
<summary>解答</summary>

**A** — type は型に名前を付けます。値を生成したり変換したりはしません。

</details>

### Q5. `PageCount = number | "未調査"` の値について、未調査なら return した後に残る型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-literal-in-union -->

- A. string
- B. number
- C. `number | "未調査"`

<details>
<summary>解答</summary>

**B** — 未調査の分岐は return で終わるので、残りは number です。

</details>

### Q6. `pages === "未調査" || pages <= 100` の右側を調べるのはいつですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t6-or-narrowing -->

- A. pages が未調査のとき
- B. 常に両方を調べる
- C. pages が未調査ではなく数値のとき

<details>
<summary>解答</summary>

**C** — 左側が false のときだけ右側を調べます。この型では、そのときに残るのは数値です。

</details>

### Q7. 複数の型を | でつないだ型を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-union-parameter -->

- A. タプル
- B. ユニオン型
- C. インデックスシグネチャ

<details>
<summary>解答</summary>

**B** — 「複数の型を | でつないだ型」をユニオン型と呼びます。タプルは要素の個数と位置ごとの型を決め、インデックスシグネチャはキーと値の型を決めます。

</details>

### Q8. 型の絞り込みの説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-typeof-narrowing -->

- A. String() で数値を文字列に変えることです。
- B. type で型に名前を付けることです。
- C. 条件で候補を減らし、その場所で使える型を狭くすることです。

<details>
<summary>解答</summary>

**C** — 型の絞り込みは「条件で候補を減らし、その場所で使える型を狭くすること」です。A は値の変換、B は型に名前を付ける操作です。

</details>

