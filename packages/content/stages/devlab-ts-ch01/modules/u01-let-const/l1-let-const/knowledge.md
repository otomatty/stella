---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-annotation, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-values-types-variables-let-and-const, SRC-typescriptbook-values-types-variables-string]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードで total に入る数はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t5-store-result -->

```ts
// 価格 price を作り、1200 を入れる
const price = 1200;
// 送料を足した合計 total を作る
const total = price + 500;
```

- A. `1200`
- B. `1700`
- C. `500`

<details>
<summary>解答</summary>

**B** — 右側の足し算が先に行われ、その結果の 1700 が total に入ります。

</details>

### Q2. `Math.floor(19.8)` は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t7-floor -->

- A. `19.8`
- B. `20`
- C. `19`

<details>
<summary>解答</summary>

**C** — 小数点以下を切り捨てます。四捨五入ではないので、20 にはなりません。

</details>

### Q3. `confirmedQuantity(3)` の戻り値はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t3-call-function -->

```ts
// 注文数を受け取り、その数を返す関数を作る
export function confirmedQuantity(quantity: number): number {
  // 受け取った数を返す
  return quantity;
  // 関数の中身はここまで
}
```

- A. `"3"` という文字列
- B. `3` という数値
- C. `number` という文字列

<details>
<summary>解答</summary>

**B** — 引数 quantity に数値の 3 が入り、return でその数を返します。型注釈は値の種類を示します。

</details>

### Q4. 計算結果について正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t14-order, t9-ceil -->

- A. `7 / 2` は `3.5` になる
- B. `Math.ceil(2.1)` は `2` になる
- C. `800 + 400 / 2` は `1000` になる
- D. `Math.ceil(3)` は `4` になる

<details>
<summary>解答</summary>

**A, C** — 割り算では小数も出ます。割り算は足し算より先です。Math.ceil(2.1) は 3、Math.ceil(3) は 3 です。

</details>

### Q5. 次のコードは「残りは2個です」と表示しますか？
<!-- kind: boolean; skills: devlab-ts-ch01; topic: t13-template-literal, t12-remainder -->

```ts
// 余り left を作り、14 を 4 で割った余りを入れる
const left = 14 % 4;
// 案内文 message を作り、余りを埋め込む
const message = `残りは${left}個です`;
// 案内文を表示する
console.log(message);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 14 を 4 で割った余りは 2 です。バッククォートで囲んだ文の ${left} に、その値が文字として入ります。

</details>

### Q6. 関数が受け取る値と、関数が返す値を、それぞれ何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t1-read-problem -->

- A. 受け取る値は戻り値、返す値は引数
- B. 受け取る値は引数、返す値は戻り値
- C. 受け取る値は型注釈、返す値は引数

<details>
<summary>解答</summary>

**B** — 引数は関数が受け取る値で、関数が返す値を戻り値と呼びます。型注釈は値の種類を書く書き方です。

</details>

### Q7. 変数と代入の説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t4-name-values -->

- A. 変数は、名前を付けた値の入れ物です。
- B. 変数は、値の種類をコロンの後ろに書く書き方です。
- C. 代入は、右の値を左の変数に入れる操作です。
- D. 代入は、関数が値を返すことです。

<details>
<summary>解答</summary>

**A, C** — 変数は「名前を付けた値の入れ物」で、代入は「右の値を左の変数に入れる」操作です。B は型注釈の説明で、D は return の働きです。

</details>

### Q8. 型注釈とテンプレートリテラルの説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t2-type-annotation, t13-template-literal -->

- A. 型注釈は、値を埋め込める文字列の書き方です。
- B. 型注釈は、値の種類をコロンの後ろに書く書き方です。
- C. テンプレートリテラルは、値の種類をコロンの後ろに書く書き方です。
- D. テンプレートリテラルは、値を埋め込める文字列の書き方です。

<details>
<summary>解答</summary>

**B, D** — 型注釈は「値の種類をコロンの後ろに書く書き方」で、テンプレートリテラルは「値を埋め込める文字列の書き方」です。A と C は、この二つの説明が逆です。

</details>

参考: サバイバルTypeScript [関数宣言](https://typescriptbook.jp/reference/functions/function-declaration)・[型注釈](https://typescriptbook.jp/reference/values-types-variables/type-annotation)・[letとconst](https://typescriptbook.jp/reference/values-types-variables/let-and-const)・[number型](https://typescriptbook.jp/reference/values-types-variables/number)・[string型](https://typescriptbook.jp/reference/values-types-variables/string)。問題と解説は教材用に独自作成しています。
